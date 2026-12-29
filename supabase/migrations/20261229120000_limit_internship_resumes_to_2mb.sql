-- Limit newly uploaded internship resumes to 2 MiB at the storage layer.
-- Existing objects remain available and are not modified by this migration.
UPDATE storage.buckets
SET file_size_limit = 2097152
WHERE id = 'internship-resumes';
