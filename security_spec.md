# Security Specification — DEMOX TURBAN

## Data Invariants
1. **Owner-Only PII Isolation**: `users/{userId}` stores private `email` and `displayName`. Only the verified authenticated owner (`request.auth.uid == userId && request.auth.token.email_verified == true`) may read, create, update, or delete their document. Blanket list queries over `/users` are forbidden.
2. **Master Gate on Subcollections**: `users/{userId}/snippets/{snippetId}` requires both ownership (`request.auth.uid == userId`) and that the parent profile document exists (`exists(/databases/$(database)/documents/users/$(userId))`).
3. **Immutable Identity & Temporal Integrity**: `uid`, `ownerId`, and `createdAt` cannot be modified after creation. `createdAt` and `updatedAt` must equal `request.time`.
4. **Strict Boundaries & No Shadow Fields**: Every string, ID, and array has explicit min/max bounds (`completedStepIds.size() <= 120`, `bookmarkedLanguages.size() <= 20`, code buffers `<= 20000` chars). `keys().hasOnly(...)` and `affectedKeys().hasOnly(...)` reject unknown/ghost fields.
5. **Query Enforcer**: `allow list` on `users/{userId}/snippets` explicitly checks `resource.data.ownerId == request.auth.uid && request.auth.uid == userId`.

## The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Cross-user profile read**: User B attempts `get /users/userA`.
2. **Global user listing**: Authenticated user attempts `list /users`.
3. **Spoofed UID on create**: User A creates `/users/userA` with `{ uid: "userB", ... }`.
4. **Shadow/ghost field on create**: User A creates `/users/userA` with `{ ..., isAdmin: true }`.
5. **Unverified email write**: Unverified token (`email_verified: false`) writes `/users/userA`.
6. **Client-forged timestamp**: User A creates `/users/userA` with `createdAt: "2020-01-01T00:00:00Z"`.
7. **Immutable field mutation**: User A updates `/users/userA` attempting to change `uid` or `createdAt`.
8. **Unbounded array injection**: User A updates `completedStepIds` with 150 items (> 120).
9. **Wrong element type in array**: User A updates `bookmarkedLanguages` with `[123]` instead of strings.
10. **ID poisoning**: User A creates snippet at `/users/userA/snippets/invalid id with spaces and $$$`.
11. **Oversized buffer / Denial of Wallet**: User A creates snippet with `html` string of 25,000 chars (> 20,000).
12. **Orphaned snippet / cross-user snippet list**: User B attempts `list /users/userA/snippets`, or User A creates snippet with `ownerId: "userB"`.
