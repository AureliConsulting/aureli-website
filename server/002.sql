CREATE TABLE IF NOT EXISTS cms_users (
 id uuid PRIMARY KEY,
 email text NOT NULL UNIQUE,
 name text NOT NULL,
 role text NOT NULL CHECK(role IN ('owner','reviewer','editor')),
 password text,
 invite text UNIQUE,
 expires timestamptz,
 disabled boolean NOT NULL DEFAULT false
);
CREATE UNIQUE INDEX IF NOT EXISTS cms_owner ON cms_users(role) WHERE role='owner';
CREATE TABLE IF NOT EXISTS cms_sessions (
 digest text PRIMARY KEY, user_id uuid NOT NULL REFERENCES cms_users(id), expires timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS cms_limits (
 id text PRIMARY KEY, hits integer NOT NULL, expires timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS cms_posts (
 id uuid PRIMARY KEY, slug text NOT NULL UNIQUE, revision integer NOT NULL DEFAULT 1,
 stage text NOT NULL CHECK(stage IN ('draft','review','approved','released','archived')),
 content jsonb NOT NULL, released jsonb, updated timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS cms_history (
 post_id uuid NOT NULL REFERENCES cms_posts(id), revision integer NOT NULL,
 actor text NOT NULL, action text NOT NULL, note text NOT NULL, content jsonb NOT NULL,
 created timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(post_id,revision)
);
CREATE TABLE IF NOT EXISTS cms_proposals (
 id uuid PRIMARY KEY, post_id uuid NOT NULL REFERENCES cms_posts(id), revision integer NOT NULL,
 suggestion jsonb NOT NULL, created timestamptz NOT NULL DEFAULT now(), resolved boolean NOT NULL DEFAULT false
);
CREATE OR REPLACE VIEW cms_public AS SELECT released AS article FROM cms_posts WHERE released IS NOT NULL;
