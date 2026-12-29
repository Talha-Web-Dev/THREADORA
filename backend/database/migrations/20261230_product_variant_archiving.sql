-- Apply once to existing THREADORA databases before deploying product admin APIs.
ALTER TABLE product_variants
ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;
