-- Better Auth tables (default schema)
CREATE TABLE IF NOT EXISTS "user" (
  id text PRIMARY KEY, name text NOT NULL, email text NOT NULL UNIQUE,
  "emailVerified" boolean NOT NULL DEFAULT false, image text,
  "createdAt" timestamptz NOT NULL DEFAULT now(), "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS session (
  id text PRIMARY KEY, "expiresAt" timestamptz NOT NULL, token text NOT NULL UNIQUE,
  "createdAt" timestamptz NOT NULL DEFAULT now(), "updatedAt" timestamptz NOT NULL DEFAULT now(),
  "ipAddress" text, "userAgent" text, "userId" text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS session_user_idx ON session ("userId");
CREATE TABLE IF NOT EXISTS account (
  id text PRIMARY KEY, "accountId" text NOT NULL, "providerId" text NOT NULL,
  "userId" text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  "accessToken" text, "refreshToken" text, "idToken" text,
  "accessTokenExpiresAt" timestamptz, "refreshTokenExpiresAt" timestamptz, scope text, password text,
  "createdAt" timestamptz NOT NULL DEFAULT now(), "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS account_user_idx ON account ("userId");
CREATE TABLE IF NOT EXISTS verification (
  id text PRIMARY KEY, identifier text NOT NULL, value text NOT NULL, "expiresAt" timestamptz NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(), "updatedAt" timestamptz NOT NULL DEFAULT now()
);

-- Blog: written and published from /admin/blog
CREATE TABLE IF NOT EXISTS blog_posts (
  id bigserial PRIMARY KEY, slug text NOT NULL UNIQUE, title text NOT NULL, excerpt text NOT NULL DEFAULT '',
  cover_url text, body_md text NOT NULL DEFAULT '', tags text[] NOT NULL DEFAULT '{}',
  author_name text NOT NULL, author_role text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT false, published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS blog_pub_idx ON blog_posts (published, published_at DESC);

-- Courses: uploaded from /admin/courses
CREATE TABLE IF NOT EXISTS courses (
  id bigserial PRIMARY KEY, slug text NOT NULL UNIQUE, title text NOT NULL, subtitle text NOT NULL DEFAULT '',
  description_md text NOT NULL DEFAULT '', level text NOT NULL DEFAULT 'Beginner', category text NOT NULL DEFAULT 'General',
  price_inr integer NOT NULL DEFAULT 19 CHECK (price_inr >= 0), hours numeric(4,1) NOT NULL DEFAULT 1,
  thumbnail_url text, outcomes text[] NOT NULL DEFAULT '{}', requirements text[] NOT NULL DEFAULT '{}',
  instructor_name text NOT NULL DEFAULT 'Dyota Infotech', instructor_role text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS lessons (
  id bigserial PRIMARY KEY, course_id bigint NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  position integer NOT NULL DEFAULT 0, title text NOT NULL, kind text NOT NULL DEFAULT 'video' CHECK (kind IN ('video','text')),
  video_url text, body_md text NOT NULL DEFAULT '', duration_min integer NOT NULL DEFAULT 0, is_preview boolean NOT NULL DEFAULT false
);
CREATE INDEX IF NOT EXISTS lessons_course_idx ON lessons (course_id, position);

-- Money + access
CREATE TABLE IF NOT EXISTS course_orders (
  id text PRIMARY KEY, user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  course_id bigint NOT NULL REFERENCES courses(id) ON DELETE CASCADE, amount_inr integer NOT NULL,
  status text NOT NULL DEFAULT 'created' CHECK (status IN ('created','paid','failed')),
  provider text NOT NULL, provider_order_id text, provider_payment_id text,
  created_at timestamptz NOT NULL DEFAULT now(), paid_at timestamptz
);
CREATE INDEX IF NOT EXISTS orders_user_idx ON course_orders (user_id, created_at DESC);
CREATE TABLE IF NOT EXISTS enrollments (
  user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE, course_id bigint NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  order_id text REFERENCES course_orders(id), created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (user_id, course_id)
);
CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE, lesson_id bigint NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (user_id, lesson_id)
);

-- Contact / support / partner / training / estimator leads
CREATE TABLE IF NOT EXISTS leads (
  id bigserial PRIMARY KEY, type text NOT NULL, name text NOT NULL, email text NOT NULL, phone text,
  company text, message text, data jsonb NOT NULL DEFAULT '{}', created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS leads_created_idx ON leads (created_at DESC);
