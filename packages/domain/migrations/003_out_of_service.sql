-- Additive: the previous release keeps working against this schema.
ALTER TABLE compartments ADD COLUMN out_of_service INTEGER NOT NULL DEFAULT 0;
