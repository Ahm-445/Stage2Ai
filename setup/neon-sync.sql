-- Stage 2 study: device sync. Run once in the Neon SQL Editor, then press "Refresh schema cache" on the Data API page.
-- It is safe to run again: it keeps saved progress.
--
-- The site never reads this table directly. It can only call the three functions below, and each one
-- needs the secret sync code. The table stores a hash of the code, not the code itself.

CREATE SCHEMA IF NOT EXISTS sync_private;
REVOKE ALL ON SCHEMA sync_private FROM PUBLIC;

CREATE TABLE IF NOT EXISTS sync_private.progress (
  code_hash  text PRIMARY KEY,
  data       jsonb NOT NULL,
  rev        bigint NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE sync_private.progress ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON sync_private.progress FROM PUBLIC;

-- Checks the shape of a code and returns its hash.
CREATE OR REPLACE FUNCTION sync_private.hash_code(p_code text) RETURNS text
LANGUAGE plpgsql IMMUTABLE SET search_path = '' AS $$
BEGIN
  IF p_code IS NULL OR p_code !~ '^[A-Za-z0-9_-]{22}$' THEN
    RAISE EXCEPTION 'invalid code';
  END IF;
  RETURN pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_code, 'UTF8')), 'hex');
END $$;

-- Returns the saved progress. Leaves the data out when the device already has this version.
CREATE OR REPLACE FUNCTION public.sync_load(p_code text, p_rev bigint DEFAULT 0) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE r sync_private.progress;
BEGIN
  SELECT * INTO r FROM sync_private.progress WHERE code_hash = sync_private.hash_code(p_code);
  IF NOT FOUND THEN RETURN pg_catalog.jsonb_build_object('found', false); END IF;
  IF r.rev = p_rev THEN RETURN pg_catalog.jsonb_build_object('found', true, 'rev', r.rev); END IF;
  RETURN pg_catalog.jsonb_build_object('found', true, 'rev', r.rev, 'data', r.data);
END $$;

-- Saves only if no other device saved in between. Otherwise returns the newer version to merge.
-- p_rev = 0 creates a new code.
CREATE OR REPLACE FUNCTION public.sync_save(p_code text, p_rev bigint, p_data jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE h text := sync_private.hash_code(p_code); r sync_private.progress;
BEGIN
  IF p_data IS NULL OR pg_catalog.jsonb_typeof(p_data) <> 'object' OR pg_catalog.octet_length(p_data::text) > 400000 THEN
    RAISE EXCEPTION 'invalid data';
  END IF;
  IF p_rev = 0 THEN
    IF pg_catalog.pg_total_relation_size('sync_private.progress'::pg_catalog.regclass) > 700000000 THEN
      RAISE EXCEPTION 'storage is full';
    END IF;
    INSERT INTO sync_private.progress (code_hash, data) VALUES (h, p_data) ON CONFLICT DO NOTHING RETURNING * INTO r;
  ELSE
    UPDATE sync_private.progress SET data = p_data, rev = rev + 1, updated_at = pg_catalog.now()
      WHERE code_hash = h AND rev = p_rev RETURNING * INTO r;
  END IF;
  IF FOUND THEN RETURN pg_catalog.jsonb_build_object('ok', true, 'rev', r.rev); END IF;
  SELECT * INTO r FROM sync_private.progress WHERE code_hash = h;
  IF NOT FOUND THEN RETURN pg_catalog.jsonb_build_object('ok', false, 'found', false); END IF;
  RETURN pg_catalog.jsonb_build_object('ok', false, 'found', true, 'rev', r.rev, 'data', r.data);
END $$;

-- Deletes the online copy.
CREATE OR REPLACE FUNCTION public.sync_delete(p_code text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  DELETE FROM sync_private.progress WHERE code_hash = sync_private.hash_code(p_code);
  RETURN pg_catalog.jsonb_build_object('ok', true);
END $$;

REVOKE ALL ON FUNCTION sync_private.hash_code(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.sync_load(text, bigint), public.sync_save(text, bigint, jsonb), public.sync_delete(text) FROM PUBLIC;
GRANT USAGE ON SCHEMA public TO anonymous;
GRANT EXECUTE ON FUNCTION public.sync_load(text, bigint), public.sync_save(text, bigint, jsonb), public.sync_delete(text) TO anonymous;

-- Should show one row with the number 3.
SELECT count(*) AS functions_ready FROM information_schema.routines WHERE routine_schema = 'public' AND routine_name IN ('sync_load', 'sync_save', 'sync_delete');
