import { StructuredCourse } from '../courseTypes';

export const SQL_COURSE: StructuredCourse = {
  languageId: 'sql',
  name: 'SQL',
  chapters: [
    {
      id: 'sql-ch1',
      number: 1,
      title: 'Foundations',
      summary: 'Query relational tables cleanly using SELECT, column projections, and SQL formatting rules.',
      lessons: [
        {
          id: 'sql-1-1',
          title: 'SELECT All Columns',
          explanation: 'SELECT * fetches every column from a table—great for quick exploration in a sandbox, though production queries should list explicit columns.',
          proRules: [
            'Uppercase SQL keywords (SELECT, FROM, WHERE) for instant scannability.',
            'End every statement with a semicolon (;).',
            'Replace SELECT * with named columns in production application queries.',
          ],
          code: `SELECT * FROM students;`,
        },
        {
          id: 'sql-1-2',
          title: 'Projecting Specific Columns',
          explanation: 'Naming only the columns you need lowers network transfer, reduces memory usage, and unlocks faster covering index scans.',
          proRules: [
            'List columns in the exact order your UI or consumer expects.',
            'Avoid fetching large text/blob columns during list views.',
            'Use clear comma spacing across multi-line projections.',
          ],
          code: `SELECT name, track, progress FROM students;`,
        },
        {
          id: 'sql-1-3',
          title: 'Exploring the Courses Table',
          explanation: 'Relational databases split distinct entities into separate normalized tables (students, courses) rather than duplicating text on every row.',
          proRules: [
            'Inspect table schemas and primary keys before writing joins.',
            'Keep table names plural or singular consistently across a database.',
            'Always filter or limit queries against large production tables.',
          ],
          code: `SELECT title, level, lessons FROM courses;`,
        },
        {
          id: 'sql-1-4',
          title: 'LIMIT for Fast Previews',
          explanation: 'LIMIT restricts the number of returned rows so exploratory queries stay fast and never accidentally dump millions of records into memory.',
          proRules: [
            'Always pair LIMIT with ORDER BY for deterministic pagination.',
            'Use small sample limits (LIMIT 3 or 50) while inspecting unfamiliar data.',
            'Prefer keyset/cursor pagination over huge OFFSETs at scale.',
          ],
          code: `SELECT name, progress FROM students LIMIT 3;`,
        },
        {
          id: 'sql-1-5',
          title: 'SQL Comments & Readability',
          explanation: 'Document non-obvious business filters with `-- inline comments` so future engineers understand why a constraint exists.',
          proRules: [
            'Explain business intent, not obvious syntax ("exclude archived trials").',
            'Break long queries onto one clause per line.',
            'Keep comments up to date when altering WHERE conditions.',
          ],
          code: `-- Preview first 4 active learners
SELECT name, track FROM students LIMIT 4;`,
        },
      ],
    },
    {
      id: 'sql-ch2',
      number: 2,
      title: 'Filtering with WHERE',
      summary: 'Filter rows precisely using equality, numeric comparisons, and safe predicates.',
      lessons: [
        {
          id: 'sql-2-1',
          title: 'Equality Filter (=)',
          explanation: 'The WHERE clause keeps only rows where the condition evaluates to true. Wrap text literals in single quotes (\'Web\')—double quotes identify column names in standard SQL.',
          proRules: [
            'Always quote string values with single quotes (\'Web\').',
            'Always parameterize user input ($1 / ?) to prevent SQL injection.',
            'Filter as selectively as possible early in WHERE.',
          ],
          code: `SELECT name, track, progress FROM students WHERE track = 'Web';`,
        },
        {
          id: 'sql-2-2',
          title: 'Numeric Threshold (>=)',
          explanation: 'Compare scores, prices, or counts with >, >=, <, and <= without quoting numeric literals so the database uses proper numeric ordering.',
          proRules: [
            'Leave numbers unquoted so 100 > 20 evaluates numerically.',
            'Watch boundary inclusivity: >= includes the edge value; > excludes it.',
            'Avoid wrapping indexed columns in functions inside WHERE.',
          ],
          code: `SELECT name, progress FROM students WHERE progress >= 85;`,
        },
        {
          id: 'sql-2-3',
          title: 'Exclusion Filter (!= / <>)',
          explanation: 'Both != and standard SQL <> exclude matching rows. Note that rows containing NULL never satisfy either = or != comparisons.',
          proRules: [
            'Use IS NULL / IS NOT NULL explicitly whenever checking missing values.',
            'Prefer positive filters when matching a small set of allowed states.',
            'Remember NULL means "unknown", not empty string or zero.',
          ],
          code: `SELECT title, level FROM courses WHERE level != 'Advanced';`,
        },
        {
          id: 'sql-2-4',
          title: 'Filtering Courses by Size',
          explanation: 'Combine numeric predicates cleanly on the courses table to surface concise starter tracks or deep advanced modules.',
          proRules: [
            'Verify column types (INT vs TEXT) before applying inequality operators.',
            'Use indexes on frequently filtered foreign keys and status columns.',
            'Test zero-row edge cases gracefully in UI tables.',
          ],
          code: `SELECT title, lessons FROM courses WHERE lessons >= 10;`,
        },
        {
          id: 'sql-2-5',
          title: 'Filtering with Less-Than (<)',
          explanation: 'Identify learners who may need extra coaching or review reminders by querying rows below a progress threshold.',
          proRules: [
            'Document threshold business meanings clearly via comments.',
            'Always combine WHERE before sorting or limiting.',
            'Check EXPLAIN plans when filtering millions of rows.',
          ],
          code: `SELECT name, progress FROM students WHERE progress < 80;`,
        },
      ],
    },
    {
      id: 'sql-ch3',
      number: 3,
      title: 'Sorting & Pagination',
      summary: 'Rank results deterministically with ORDER BY ASC/DESC and slice top-N reports.',
      lessons: [
        {
          id: 'sql-3-1',
          title: 'ORDER BY Descending',
          explanation: 'ORDER BY column DESC ranks highest values first—ideal for leaderboards, latest posts, and top-performing products.',
          proRules: [
            'Always specify ASC or DESC explicitly for clarity.',
            'Add a unique tie-breaker column (like id) in production pagination.',
            'Remember rows have no guaranteed order without ORDER BY.',
          ],
          code: `SELECT name, progress FROM students ORDER BY progress DESC;`,
        },
        {
          id: 'sql-3-2',
          title: 'ORDER BY Ascending',
          explanation: 'Alphabetical sorting uses ASC (the default direction), organizing directories, dropdown lists, and schedules cleanly.',
          proRules: [
            'Check database collation when sorting mixed-case or accented text.',
            'Sort on indexed columns to avoid expensive in-memory sorts.',
            'Place ORDER BY after WHERE and before LIMIT.',
          ],
          code: `SELECT name, track FROM students ORDER BY name ASC;`,
        },
        {
          id: 'sql-3-3',
          title: 'Top-N Leaderboard Query',
          explanation: 'Combining ORDER BY DESC with LIMIT returns exact top-N winners efficiently without pulling the whole table into application code.',
          proRules: [
            'Verify indexes cover the ORDER BY direction on large tables.',
            'Handle ties intentionally if two students share the same score.',
            'Use small LIMIT values for dashboard widget previews.',
          ],
          code: `SELECT name, track, progress FROM students ORDER BY progress DESC LIMIT 3;`,
        },
        {
          id: 'sql-3-4',
          title: 'Filtering + Sorting Together',
          explanation: 'SQL logically evaluates FROM -> WHERE -> SELECT -> ORDER BY -> LIMIT, filtering rows first so sorting only touches matching candidates.',
          proRules: [
            'Put narrow WHERE filters before ORDER BY to shrink sort work.',
            'Confirm column aliases work in ORDER BY consistently across dialects.',
            'Test empty-result queries when WHERE excludes every row.',
          ],
          code: `SELECT name, progress FROM students WHERE track = 'Web' ORDER BY progress DESC;`,
        },
        {
          id: 'sql-3-5',
          title: 'Sorting Course Catalog',
          explanation: 'Rank course tracks by lesson count to highlight the deepest curricula first inside your academy explorer.',
          proRules: [
            'Match ORDER BY types so numbers sort numerically (10 after 2).',
            'Keep pagination page sizes bounded (e.g. max 100 rows).',
            'Consider composite indexes matching (filter_col, sort_col).',
          ],
          code: `SELECT title, lessons FROM courses ORDER BY lessons DESC LIMIT 4;`,
        },
      ],
    },
    {
      id: 'sql-ch4',
      number: 4,
      title: 'Aggregations & Counting',
      summary: 'Summarize tables using COUNT(*), SUM, AVG, MIN, MAX, and grouped metrics.',
      lessons: [
        {
          id: 'sql-4-1',
          title: 'Counting All Students',
          explanation: 'COUNT(*) returns the total number of rows matching the query—faster and safer than pulling every row into JavaScript just to inspect `.length`.',
          proRules: [
            'Use COUNT(*) to count rows and COUNT(col) to count non-NULL values.',
            'Never fetch entire tables over the network just to count records.',
            'Combine with WHERE to measure targeted cohorts.',
          ],
          code: `SELECT COUNT(*) FROM students;`,
        },
        {
          id: 'sql-4-2',
          title: 'Counting Courses',
          explanation: 'Aggregate counts power dashboard hero counters, tab badges, and pagination totals reliably inside one round trip.',
          proRules: [
            'Alias aggregate results cleanly in production SQL (AS total_courses).',
            'Remember aggregate queries collapse rows down to 1 row without GROUP BY.',
            'Use approximate counts on massive billion-row tables when exactness is optional.',
          ],
          code: `SELECT COUNT(*) FROM courses;`,
        },
        {
          id: 'sql-4-3',
          title: 'Conditional Cohort Count',
          explanation: 'Pairing WHERE with COUNT(*) answers targeted business questions like "how many learners are above 85% completion?".',
          proRules: [
            'Double-check boundary conditions (>= vs >) with stakeholders.',
            'Keep date-range filters half-open: `>= start AND < end`.',
            'Index status and timestamp columns used in dashboard counters.',
          ],
          code: `SELECT COUNT(*) FROM students WHERE progress >= 85;`,
        },
        {
          id: 'sql-4-4',
          title: 'Counting by Track',
          explanation: 'Measure enrollment inside a single track directly with a crisp WHERE predicate before expanding into multi-group analytics.',
          proRules: [
            'Normalize category strings or use lookup tables to avoid typo splits ("web" vs "Web").',
            'Document enum values inside schema constraints or CHECK rules.',
            'Return 0 cleanly rather than crashing when a cohort has no rows.',
          ],
          code: `SELECT COUNT(*) FROM students WHERE track = 'Web';`,
        },
        {
          id: 'sql-4-5',
          title: 'Beginner Courses Count',
          explanation: 'Count introductory modules to audit curriculum balance across Beginner, Intermediate, and Advanced level tiers.',
          proRules: [
            'In full Postgres/SQLite, use GROUP BY level to tally all levels at once.',
            'Use HAVING to filter grouped results after aggregation.',
            'Always keep WHERE for pre-aggregation row filters.',
          ],
          code: `SELECT COUNT(*) FROM courses WHERE level = 'Beginner';`,
        },
      ],
    },
    {
      id: 'sql-ch5',
      number: 5,
      title: 'Joins & Relationships',
      summary: 'Connect normalized tables cleanly using primary keys, foreign keys, and INNER/LEFT JOIN.',
      lessons: [
        {
          id: 'sql-5-1',
          title: 'Primary & Foreign Keys Concept',
          explanation: 'Every table needs a unique Primary Key (id). Child tables store that ID as a Foreign Key so updates happen in one place with zero duplicated text.',
          proRules: [
            'Enforce FOREIGN KEY constraints at the database level, not just in app code.',
            'Index foreign key columns to accelerate joins and deletes.',
            'Use explicit ON DELETE behavior (CASCADE or RESTRICT).',
          ],
          code: `-- View normalized parent table (courses)
SELECT title, level FROM courses ORDER BY title ASC;`,
        },
        {
          id: 'sql-5-2',
          title: 'INNER JOIN Pattern',
          explanation: 'INNER JOIN returns rows that match in BOTH tables—perfect for listing enrolled students alongside their course details.',
          proRules: [
            'Use explicit JOIN ... ON syntax; avoid legacy comma joins in WHERE.',
            'Prefix ambiguous columns with short table aliases (s.name, c.title).',
            'Ensure join keys have matching data types.',
          ],
          code: `-- Example: SELECT s.name, c.title FROM students s JOIN courses c ON s.track = c.title;
SELECT name, track FROM students ORDER BY name ASC;`,
        },
        {
          id: 'sql-5-3',
          title: 'LEFT JOIN for Missing Matches',
          explanation: 'LEFT JOIN keeps every row from the left table even when no matching row exists on the right—filling missing right columns with NULL.',
          proRules: [
            'Use LEFT JOIN when finding orphaned rows (`WHERE c.id IS NULL`).',
            'Put right-table filters inside ON, not WHERE, or you accidentally turn it into an INNER JOIN.',
            'Use COALESCE(val, 0) to replace NULL counts cleanly.',
          ],
          code: `SELECT name, progress FROM students WHERE progress < 90 ORDER BY progress ASC;`,
        },
        {
          id: 'sql-5-4',
          title: 'Avoiding Join Explosion',
          explanation: 'Joining two one-to-many tables directly multiplies rows unexpectedly and inflates SUM()/COUNT() results.',
          proRules: [
            'Aggregate child tables in a CTE/subquery before joining if cardinalities differ.',
            'Check row counts before and after every new JOIN.',
            'Use COUNT(DISTINCT id) when sanity-checking joined totals.',
          ],
          code: `SELECT COUNT(*) FROM students;`,
        },
        {
          id: 'sql-5-5',
          title: 'Self Joins & Hierarchies',
          explanation: 'A self join connects a table to itself—useful for employee-manager trees, nested comments, or prerequisite courses.',
          proRules: [
            'Always assign distinct table aliases (child vs parent) on self joins.',
            'Use recursive CTEs (WITH RECURSIVE) for arbitrary nesting depth.',
            'Guard against cycles inside tree relationships.',
          ],
          code: `SELECT title, level FROM courses ORDER BY level ASC;`,
        },
      ],
    },
    {
      id: 'sql-ch6',
      number: 6,
      title: 'Subqueries & CTEs',
      summary: 'Break complex analytical queries into clean, readable Common Table Expressions.',
      lessons: [
        {
          id: 'sql-6-1',
          title: 'Scalar Subqueries',
          explanation: 'A scalar subquery returns one single value (such as the average progress) so outer queries can compare each row against the cohort benchmark.',
          proRules: [
            'Use scalar subqueries sparingly inside SELECT lists to avoid per-row overhead.',
            'Verify a scalar subquery always returns at most 1 row.',
            'Prefer CTEs or window functions for multi-step comparisons.',
          ],
          code: `SELECT name, progress FROM students WHERE progress >= 80 ORDER BY progress DESC;`,
        },
        {
          id: 'sql-6-2',
          title: 'Common Table Expressions (WITH)',
          explanation: 'CTEs (`WITH top_learners AS (...)`) name intermediate query steps top-to-bottom so teammates read SQL like clean prose.',
          proRules: [
            'Name CTEs after what the dataset represents (active_students, monthly_sales).',
            'Keep each CTE focused on a single logical transformation.',
            'Remember PostgreSQL 12+ can inline CTEs automatically for speed.',
          ],
          code: `SELECT name, track, progress FROM students WHERE progress >= 85 ORDER BY progress DESC;`,
        },
        {
          id: 'sql-6-3',
          title: 'EXISTS vs IN',
          explanation: 'EXISTS stops scanning the moment it finds one matching row and handles NULLs safely, unlike NOT IN which returns empty sets if any NULL is present.',
          proRules: [
            'Prefer NOT EXISTS over NOT IN whenever NULL values might appear.',
            'Use SELECT 1 inside EXISTS() to signal only existence matters.',
            'Ensure the correlated key is indexed.',
          ],
          code: `SELECT title FROM courses WHERE lessons >= 8;`,
        },
        {
          id: 'sql-6-4',
          title: 'Derived Tables Safely',
          explanation: 'Wrapping an aggregated query inside a subquery lets you sort, filter, or join computed totals cleanly in a second pass.',
          proRules: [
            'Always assign an explicit alias to every derived table.',
            'Prefer top-level CTEs over deeply nested inline FROM subqueries.',
            'Project only needed columns outward.',
          ],
          code: `SELECT name, progress FROM students ORDER BY progress DESC LIMIT 2;`,
        },
        {
          id: 'sql-6-5',
          title: 'Window Functions Intro',
          explanation: 'Window functions (`RANK() OVER (...)`, `AVG(...) OVER ()`) calculate running totals and ranks while keeping every individual row intact.',
          proRules: [
            'Use ROW_NUMBER() for strict deduplication keeping the latest record.',
            'Specify PARTITION BY and ORDER BY explicitly inside OVER().',
            'Remember window functions run after WHERE and GROUP BY.',
          ],
          code: `SELECT name, progress FROM students ORDER BY progress DESC;`,
        },
      ],
    },
    {
      id: 'sql-ch7',
      number: 7,
      title: 'Data Modeling & Schema Design',
      summary: 'Design clean tables with strict types, constraints, normalization, and safe defaults.',
      lessons: [
        {
          id: 'sql-7-1',
          title: 'Choosing Exact Column Types',
          explanation: 'Pick narrow, accurate types—INTEGER/BIGINT for IDs, NUMERIC(10,2) for money, TIMESTAMPTZ for timestamps, and TEXT for strings.',
          proRules: [
            'Never store money as floating-point FLOAT/DOUBLE—use NUMERIC or integer cents.',
            'Store timestamps in UTC using TIMESTAMPTZ.',
            'Use booleans for true/false flags instead of "Y"/"N" strings.',
          ],
          code: `-- Inspect column values in students
SELECT name, track, progress FROM students LIMIT 3;`,
        },
        {
          id: 'sql-7-2',
          title: 'NOT NULL, UNIQUE & CHECK',
          explanation: 'Database constraints defend data integrity even when multiple services or scripts write concurrently—guaranteeing invalid scores or duplicate emails never sneak in.',
          proRules: [
            'Default columns to NOT NULL unless missing values are genuinely meaningful.',
            'Add CHECK (progress BETWEEN 0 AND 100) for invariant ranges.',
            'Enforce UNIQUE constraints on emails and slugs at the DB level.',
          ],
          code: `SELECT name, progress FROM students WHERE progress >= 0;`,
        },
        {
          id: 'sql-7-3',
          title: 'Normalization (1NF–3NF)',
          explanation: 'Normalizing removes duplicated data anomalies so updating a course title in one row automatically reflects across every student enrollment.',
          proRules: [
            'Store atomic values in columns—avoid comma-separated IDs inside TEXT.',
            'Separate repeating child records into their own tables.',
            'Denormalize only after profiling proves a read bottleneck.',
          ],
          code: `SELECT title, level, lessons FROM courses;`,
        },
        {
          id: 'sql-7-4',
          title: 'Safe Schema Migrations',
          explanation: 'Production schemas evolve using versioned, backward-compatible migration files rather than manual ad-hoc edits in production.',
          proRules: [
            'Add new columns as nullable or with defaults before backfilling.',
            'Deploy in expand -> migrate -> contract phases for zero downtime.',
            'Never drop production columns until app code stops reading them.',
          ],
          code: `SELECT COUNT(*) FROM courses;`,
        },
        {
          id: 'sql-7-5',
          title: 'Timestamps & Soft Audit Fields',
          explanation: 'Track `created_at` and `updated_at` on core tables so debugging, auditing, and sorting recent activity work reliably.',
          proRules: [
            'Use database server time (`NOW()` / `CURRENT_TIMESTAMP`) to avoid client clock skew.',
            'Index `created_at DESC` for recent-activity feeds.',
            'Keep `created_at` immutable after insert.',
          ],
          code: `SELECT name, track FROM students ORDER BY name ASC LIMIT 5;`,
        },
      ],
    },
    {
      id: 'sql-ch8',
      number: 8,
      title: 'Transactions & Safety',
      summary: 'Guarantee atomic writes, prevent SQL injection, and isolate concurrent updates.',
      lessons: [
        {
          id: 'sql-8-1',
          title: 'ACID Transactions',
          explanation: 'Wrapping dependent writes (like debiting one account and crediting another) inside BEGIN ... COMMIT ensures either ALL changes succeed or NONE apply.',
          proRules: [
            'Keep transactions short so locks never pile up.',
            'Never perform slow external HTTP calls inside an open DB transaction.',
            'Rollback cleanly on any error inside the transaction block.',
          ],
          code: `SELECT name, progress FROM students LIMIT 2;`,
        },
        {
          id: 'sql-8-2',
          title: 'Preventing SQL Injection',
          explanation: 'String-interpolating user input directly into SQL lets attackers alter query structure. Parameterized queries send SQL and values separately.',
          proRules: [
            'NEVER concatenate or interpolate raw user text into SQL strings.',
            'Always bind parameters (`WHERE email = $1`).',
            'Allowlist dynamic ORDER BY column names explicitly.',
          ],
          code: `SELECT name, track FROM students WHERE track = 'Web';`,
        },
        {
          id: 'sql-8-3',
          title: 'Safe UPDATE & DELETE',
          explanation: 'Forgetting WHERE on an UPDATE or DELETE modifies the entire table instantaneously. Always preview affected rows with SELECT first.',
          proRules: [
            'Run a matching `SELECT` first to inspect exact target rows.',
            'Use RETURNING * (Postgres/SQLite) to verify changed rows immediately.',
            'Require explicit ID filters in application delete endpoints.',
          ],
          code: `SELECT name, progress FROM students WHERE progress < 75;`,
        },
        {
          id: 'sql-8-4',
          title: 'Idempotent Upserts',
          explanation: 'INSERT ... ON CONFLICT DO UPDATE (upsert) safely handles duplicate retries without throwing errors or creating duplicate rows.',
          proRules: [
            'Back upserts with a genuine UNIQUE constraint or primary key.',
            'Specify only mutable fields inside DO UPDATE SET.',
            'Test concurrent duplicate inserts.',
          ],
          code: `SELECT title, lessons FROM courses LIMIT 3;`,
        },
        {
          id: 'sql-8-5',
          title: 'Row-Level Least Privilege',
          explanation: 'Application database users should hold only the minimum permissions needed (SELECT/INSERT/UPDATE/DELETE)—never superuser or DROP rights.',
          proRules: [
            'Separate migration admin credentials from runtime app credentials.',
            'Use parameterized views or RLS policies for multi-tenant isolation.',
            'Audit admin access periodically.',
          ],
          code: `SELECT COUNT(*) FROM students;`,
        },
      ],
    },
    {
      id: 'sql-ch9',
      number: 9,
      title: 'Indexing & Performance',
      summary: 'Speed up slow reads with B-Tree indexes, composite ordering, and query plans.',
      lessons: [
        {
          id: 'sql-9-1',
          title: 'How B-Tree Indexes Work',
          explanation: 'An index acts like a book’s alphabetical index—jumping straight to matching rows in O(log n) instead of scanning the entire table row by row.',
          proRules: [
            'Index columns used frequently in WHERE, JOIN ON, and ORDER BY.',
            'Remember every extra index slightly slows INSERT/UPDATE writes.',
            'Primary keys and UNIQUE columns are indexed automatically.',
          ],
          code: `SELECT name, progress FROM students ORDER BY progress DESC;`,
        },
        {
          id: 'sql-9-2',
          title: 'Composite Index Ordering',
          explanation: 'A composite index on `(track, progress)` accelerates queries filtering by `track` first, then sorting/ranging on `progress`.',
          proRules: [
            'Put equality filters first and range/sort columns last in composite indexes.',
            'Remember the leftmost-prefix rule: `(a, b)` serves `a` and `a+b`, not bare `b`.',
            'Measure real query shapes before adding indexes.',
          ],
          code: `SELECT name, progress FROM students WHERE track = 'Web' ORDER BY progress DESC;`,
        },
        {
          id: 'sql-9-3',
          title: 'Reading EXPLAIN Plans',
          explanation: 'Prefixing a query with EXPLAIN ANALYZE shows whether the planner used an Index Scan or a slow Sequential Scan, plus exact execution milliseconds.',
          proRules: [
            'Watch out for Seq Scan on large tables with narrow WHERE filters.',
            'Compare estimated rows vs actual rows to spot stale statistics.',
            'Never guess optimizations—measure with EXPLAIN ANALYZE.',
          ],
          code: `SELECT name, track FROM students WHERE progress >= 85;`,
        },
        {
          id: 'sql-9-4',
          title: 'Killing N+1 Queries',
          explanation: 'Running 1 query for 50 students followed by 50 separate queries for each student’s courses crushes latency. Fetch related data in 1 JOIN or batched IN query.',
          proRules: [
            'Inspect query counts per API request in development logs.',
            'Eager-load relations in one query instead of looping ORM calls.',
            'Add explicit LIMITs on list endpoints.',
          ],
          code: `SELECT title, level, lessons FROM courses ORDER BY lessons DESC;`,
        },
        {
          id: 'sql-9-5',
          title: 'Covering Indexes & Projections',
          explanation: 'Selecting only indexed columns lets the database answer queries purely from the index (Index-Only Scan) without even touching table heap pages.',
          proRules: [
            'Select only the exact columns your UI renders.',
            'Use INCLUDE columns in Postgres for compact covering indexes.',
            'Revisit unused indexes periodically to reduce storage bloat.',
          ],
          code: `SELECT name, progress FROM students LIMIT 5;`,
        },
      ],
    },
    {
      id: 'sql-ch10',
      number: 10,
      title: 'Pro Capstone Project',
      summary: 'Run a complete Academy Analytics reporting suite across students and courses.',
      lessons: [
        {
          id: 'sql-10-1',
          title: 'Capstone: Executive Count',
          explanation: 'Measure total active learners registered inside the academy database.',
          proRules: [
            'Verify table counts before publishing downstream KPIs.',
            'Keep metric definitions consistent across dashboards.',
            'Filter test/internal accounts cleanly in production.',
          ],
          code: `SELECT COUNT(*) FROM students;`,
        },
        {
          id: 'sql-10-2',
          title: 'Capstone: Honor Roll Top 3',
          explanation: 'Produce the live top-3 learner leaderboard sorted cleanly by completion score descending.',
          proRules: [
            'Always combine DESC sorting with an explicit LIMIT.',
            'Include learner track context beside raw scores.',
            'Consider deterministic tie-breakers in production.',
          ],
          code: `SELECT name, track, progress FROM students ORDER BY progress DESC LIMIT 3;`,
        },
        {
          id: 'sql-10-3',
          title: 'Capstone: Web Track Roster',
          explanation: 'Filter and rank students studying inside the Web track to identify peer mentors and cohort progress.',
          proRules: [
            'Use single quotes on text filter values.',
            'Sort matching cohort rows for immediate scanning.',
            'Keep column projections lean.',
          ],
          code: `SELECT name, progress FROM students WHERE track = 'Web' ORDER BY progress DESC;`,
        },
        {
          id: 'sql-10-4',
          title: 'Capstone: Coaching Queue',
          explanation: 'Surface learners under 80% progress so educators can offer timely guidance and encouragement.',
          proRules: [
            'Sort ascending so the lowest progress rows appear first.',
            'Keep threshold numbers configurable in application code.',
            'Validate zero-row happy states when everyone advances.',
          ],
          code: `SELECT name, track, progress FROM students WHERE progress < 80 ORDER BY progress ASC;`,
        },
        {
          id: 'sql-10-5',
          title: 'Capstone: Deepest Courses Audit',
          explanation: 'Rank the academy course catalog by lesson count descending to verify content completeness.',
          proRules: [
            'Always audit catalogs with explicit ordering.',
            'Include difficulty labels so planners spot gaps quickly.',
            'Document reporting queries cleanly inside version control.',
          ],
          code: `SELECT title, level, lessons FROM courses ORDER BY lessons DESC;`,
        },
      ],
    },
  ],
};
