CREATE TABLE IF NOT EXISTS requests (
 id uuid PRIMARY KEY,
 kind text NOT NULL CHECK (kind IN ('audit','demo','list')),
 payload jsonb NOT NULL,
 permission jsonb,
 receipt text NOT NULL UNIQUE,
 received_at timestamptz NOT NULL DEFAULT now(),
 withdrawn_at timestamptz,
 CHECK ((kind='demo')=(permission IS NOT NULL))
);
CREATE TABLE IF NOT EXISTS notifications (
 id uuid PRIMARY KEY,
 request_id uuid NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
 event text NOT NULL CHECK(event IN ('received','withdrawn')),
 attempts integer NOT NULL DEFAULT 0,
 available_at timestamptz NOT NULL DEFAULT now(),
 delivered_at timestamptz,
 UNIQUE(request_id,event)
);
CREATE TABLE IF NOT EXISTS intake_limits (
 key text PRIMARY KEY,
 hits integer NOT NULL,
 expires timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS notification_due ON notifications (available_at) WHERE delivered_at IS NULL;
