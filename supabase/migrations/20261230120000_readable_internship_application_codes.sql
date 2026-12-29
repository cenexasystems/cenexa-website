-- Generate compact, human-readable application references atomically.
-- The UUID primary key remains the idempotency and database identity.
CREATE SEQUENCE IF NOT EXISTS public.app_code_seq START WITH 1 INCREMENT BY 1;

DO $$
DECLARE
  current_year INTEGER := EXTRACT(YEAR FROM timezone('Asia/Kolkata', clock_timestamp()))::INTEGER;
  highest_saved_code BIGINT := 0;
  sequence_value BIGINT;
  sequence_called BOOLEAN;
BEGIN
  SELECT COALESCE(MAX(substring(application_code FROM ('^APP-' || current_year::TEXT || '-([0-9]+)$'))::BIGINT), 0)
    INTO highest_saved_code
    FROM public.internship_applications;

  SELECT last_value, is_called INTO sequence_value, sequence_called FROM public.app_code_seq;
  IF highest_saved_code > sequence_value OR (highest_saved_code = sequence_value AND highest_saved_code > 0 AND NOT sequence_called) THEN
    PERFORM setval('public.app_code_seq', highest_saved_code, TRUE);
  END IF;
END $$;

CREATE OR REPLACE FUNCTION public.generate_internship_application_code()
RETURNS TEXT
LANGUAGE SQL
VOLATILE
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
  SELECT 'APP-' || to_char(timezone('Asia/Kolkata', clock_timestamp()), 'YYYY') || '-' ||
         lpad(code_number::TEXT, greatest(4, length(code_number::TEXT)), '0')
    FROM (SELECT nextval('public.app_code_seq') AS code_number) AS next_code;
$$;

REVOKE ALL ON FUNCTION public.generate_internship_application_code() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.generate_internship_application_code() TO authenticated, service_role;
