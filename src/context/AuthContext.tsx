import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';
import {
  FIELD_LIMITS,
  RawSnippetInput,
  makeSafeSnippetId,
  mergeCompletedSteps,
  sanitizeLanguageId,
  sanitizeString,
  sanitizeStringList,
  validateSnippetInput,
} from '../utils/validation';

export interface SavedSnippet extends RawSnippetInput {
  id: string;
  ownerId: string;
}

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  clearAuthError: () => void;
  loginModalOpen: boolean;
  loginModalReason: string | null;
  openLoginModal: (reason?: string) => void;
  closeLoginModal: () => void;
  signInWithGoogle: () => Promise<boolean>;
  logOut: () => Promise<void>;
  savedSnippets: SavedSnippet[];
  snippetsLoading: boolean;
  saveSnippet: (input: RawSnippetInput) => Promise<{ ok: boolean; error?: string; snippet?: SavedSnippet }>;
  removeSnippet: (snippetId: string) => Promise<{ ok: boolean; error?: string }>;
  syncProgressToCloud: (
    completedStepIds: string[],
    activeLanguageId: string,
    bookmarkedLanguages: string[]
  ) => Promise<void>;
  loadCloudProfile: (
    localCompleted: string[],
    localActiveLang: string,
    localBookmarks: string[]
  ) => Promise<{
    completedStepIds: string[];
    activeLanguageId: string;
    bookmarkedLanguages: string[];
  } | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginModalReason, setLoginModalReason] = useState<string | null>(null);
  const [savedSnippets, setSavedSnippets] = useState<SavedSnippet[]>([]);
  const [snippetsLoading, setSnippetsLoading] = useState(false);

  const loadUserSnippets = useCallback(async (uid: string) => {
    setSnippetsLoading(true);
    const path = `users/${uid}/snippets`;
    try {
      const q = query(
        collection(db, path),
        where('ownerId', '==', uid),
        limit(30)
      );
      const snap = await getDocs(q);
      const items: SavedSnippet[] = snap.docs
        .map((d) => {
          const data = d.data();
          const updatedAtMs =
            data.updatedAt && typeof data.updatedAt.toMillis === 'function'
              ? (data.updatedAt.toMillis() as number)
              : 0;
          return {
            updatedAtMs,
            snippet: {
              id: d.id,
              ownerId: String(data.ownerId || uid),
              title: String(data.title || 'Untitled'),
              mode: data.mode === 'sandbox' ? 'sandbox' : 'web',
              languageId: sanitizeLanguageId(data.languageId, 'html'),
              html: String(data.html || ''),
              css: String(data.css || ''),
              js: String(data.js || ''),
              sandboxCode: String(data.sandboxCode || ''),
            } as SavedSnippet,
          };
        })
        .sort((a, b) => b.updatedAtMs - a.updatedAtMs)
        .map((entry) => entry.snippet);
      setSavedSnippets(items);
    } catch (error) {
      // Surface error silently in UI without crashing auth flow if index isn't ready yet
      console.error('Failed to load saved snippets:', error);
      setSavedSnippets([]);
    } finally {
      setSnippetsLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void loadUserSnippets(nextUser.uid);
      } else {
        setSavedSnippets([]);
      }
    });
    return unsubscribe;
  }, [loadUserSnippets]);

  const openLoginModal = useCallback((reason?: string) => {
    setAuthError(null);
    setLoginModalReason(reason ?? null);
    setLoginModalOpen(true);
  }, []);

  const closeLoginModal = useCallback(() => {
    setLoginModalOpen(false);
    setAuthError(null);
    setLoginModalReason(null);
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      setUser(cred.user);
      setLoginModalOpen(false);
      setLoginModalReason(null);
      return true;
    } catch (error: unknown) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError('Sign-in popup was closed before completing.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Your browser blocked the sign-in popup. Please allow popups for this site and try again.');
      } else {
        setAuthError('Could not sign in with Google right now. Please try again.');
      }
      return false;
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const logOut = useCallback(async () => {
    setAuthBusy(true);
    try {
      await signOut(auth);
      setSavedSnippets([]);
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const loadCloudProfile = useCallback(
    async (
      localCompleted: string[],
      localActiveLang: string,
      localBookmarks: string[]
    ) => {
      const current = auth.currentUser;
      if (!current) return null;

      const userPath = `users/${current.uid}`;
      const userRef = doc(db, 'users', current.uid);

      try {
        const snap = await getDoc(userRef);
        const safeDisplayName = sanitizeString(current.displayName || 'Learner', FIELD_LIMITS.DISPLAY_NAME_MAX);
        const safeEmail = sanitizeString(current.email || '', FIELD_LIMITS.EMAIL_MAX);
        const safePhotoURL = sanitizeString(current.photoURL || '', FIELD_LIMITS.PHOTO_URL_MAX);

        if (!snap.exists()) {
          const initialCompleted = sanitizeStringList(localCompleted, FIELD_LIMITS.COMPLETED_STEPS_MAX, 64);
          const initialBookmarks = sanitizeStringList(localBookmarks, FIELD_LIMITS.BOOKMARKS_MAX, 32);
          const initialLang = sanitizeLanguageId(localActiveLang, 'html');

          await setDoc(userRef, {
            uid: current.uid,
            displayName: safeDisplayName,
            email: safeEmail,
            photoURL: safePhotoURL,
            completedStepIds: initialCompleted,
            activeLanguageId: initialLang,
            bookmarkedLanguages: initialBookmarks,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          return {
            completedStepIds: initialCompleted,
            activeLanguageId: initialLang,
            bookmarkedLanguages: initialBookmarks,
          };
        }

        const data = snap.data();
        const cloudCompleted = sanitizeStringList(data.completedStepIds, FIELD_LIMITS.COMPLETED_STEPS_MAX, 64);
        const cloudBookmarks = sanitizeStringList(data.bookmarkedLanguages, FIELD_LIMITS.BOOKMARKS_MAX, 32);
        const mergedCompleted = mergeCompletedSteps(localCompleted, cloudCompleted);
        const mergedBookmarks = sanitizeStringList(
          [...cloudBookmarks, ...localBookmarks],
          FIELD_LIMITS.BOOKMARKS_MAX,
          32
        );
        const mergedLang = sanitizeLanguageId(data.activeLanguageId || localActiveLang, 'html');

        const needsSync =
          mergedCompleted.length !== cloudCompleted.length ||
          mergedBookmarks.length !== cloudBookmarks.length ||
          safeDisplayName !== String(data.displayName || '') ||
          safeEmail !== String(data.email || '') ||
          safePhotoURL !== String(data.photoURL || '');

        if (needsSync) {
          await updateDoc(userRef, {
            displayName: safeDisplayName,
            email: safeEmail,
            photoURL: safePhotoURL,
            completedStepIds: mergedCompleted,
            activeLanguageId: mergedLang,
            bookmarkedLanguages: mergedBookmarks,
            updatedAt: serverTimestamp(),
          });
        }

        return {
          completedStepIds: mergedCompleted,
          activeLanguageId: mergedLang,
          bookmarkedLanguages: mergedBookmarks,
        };
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, userPath);
      }
    },
    []
  );

  const syncProgressToCloud = useCallback(
    async (
      completedStepIds: string[],
      activeLanguageId: string,
      bookmarkedLanguages: string[]
    ) => {
      const current = auth.currentUser;
      if (!current) return;

      const userPath = `users/${current.uid}`;
      const userRef = doc(db, 'users', current.uid);
      const safeCompleted = sanitizeStringList(completedStepIds, FIELD_LIMITS.COMPLETED_STEPS_MAX, 64);
      const safeBookmarks = sanitizeStringList(bookmarkedLanguages, FIELD_LIMITS.BOOKMARKS_MAX, 32);
      const safeLang = sanitizeLanguageId(activeLanguageId, 'html');

      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          await setDoc(userRef, {
            uid: current.uid,
            displayName: sanitizeString(current.displayName || 'Learner', FIELD_LIMITS.DISPLAY_NAME_MAX),
            email: sanitizeString(current.email || '', FIELD_LIMITS.EMAIL_MAX),
            photoURL: sanitizeString(current.photoURL || '', FIELD_LIMITS.PHOTO_URL_MAX),
            completedStepIds: safeCompleted,
            activeLanguageId: safeLang,
            bookmarkedLanguages: safeBookmarks,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          return;
        }

        await updateDoc(userRef, {
          completedStepIds: safeCompleted,
          activeLanguageId: safeLang,
          bookmarkedLanguages: safeBookmarks,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    },
    []
  );

  const saveSnippet = useCallback(
    async (input: RawSnippetInput) => {
      const current = auth.currentUser;
      if (!current) {
        return { ok: false, error: 'Please log in to save snippets to your account.' };
      }

      const validated = validateSnippetInput(input);
      if (!validated.ok || !validated.data) {
        return { ok: false, error: validated.error || 'Invalid snippet data.' };
      }

      const uniqueSuffix = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      const snippetId = makeSafeSnippetId(`${validated.data.title}-${uniqueSuffix}`);
      const userRef = doc(db, 'users', current.uid);
      const snippetPath = `users/${current.uid}/snippets/${snippetId}`;
      const snippetRef = doc(db, 'users', current.uid, 'snippets', snippetId);

      try {
        // Ensure parent profile document exists before writing subcollection (Master Gate invariant)
        const parentSnap = await getDoc(userRef);
        if (!parentSnap.exists()) {
          await setDoc(userRef, {
            uid: current.uid,
            displayName: sanitizeString(current.displayName || 'Learner', FIELD_LIMITS.DISPLAY_NAME_MAX),
            email: sanitizeString(current.email || '', FIELD_LIMITS.EMAIL_MAX),
            photoURL: sanitizeString(current.photoURL || '', FIELD_LIMITS.PHOTO_URL_MAX),
            completedStepIds: [],
            activeLanguageId: validated.data.languageId,
            bookmarkedLanguages: [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        await setDoc(snippetRef, {
          ownerId: current.uid,
          ...validated.data,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const newSnippet: SavedSnippet = {
          id: snippetId,
          ownerId: current.uid,
          ...validated.data,
        };
        setSavedSnippets((prev) => [newSnippet, ...prev.filter((s) => s.id !== snippetId)].slice(0, 30));
        return { ok: true, snippet: newSnippet };
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, snippetPath);
      }
    },
    []
  );

  const removeSnippet = useCallback(async (snippetId: string) => {
    const current = auth.currentUser;
    if (!current) {
      return { ok: false, error: 'Please log in first.' };
    }
    const snippetPath = `users/${current.uid}/snippets/${snippetId}`;
    try {
      await deleteDoc(doc(db, 'users', current.uid, 'snippets', snippetId));
      setSavedSnippets((prev) => prev.filter((s) => s.id !== snippetId));
      return { ok: true };
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, snippetPath);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        authBusy,
        authError,
        clearAuthError,
        loginModalOpen,
        loginModalReason,
        openLoginModal,
        closeLoginModal,
        signInWithGoogle,
        logOut,
        savedSnippets,
        snippetsLoading,
        saveSnippet,
        removeSnippet,
        syncProgressToCloud,
        loadCloudProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
