-- ============================================================
-- Migration 001 — Add SEO / AEO / GEO data column to `blogs`
-- ============================================================
-- Adds ONE new nullable column to the existing `blogs` table.
-- Nothing existing is renamed, dropped, or made NOT NULL, so every
-- current row and every existing query against `blogs` keeps working
-- unchanged. New posts get seoData = NULL until the admin fills in
-- the SEO Optimization panel; the API and the public blog page both
-- treat NULL as "no extra SEO data yet" and fall back to the
-- existing title/metaDescription/keywords columns.
--
-- Why one JSON blob instead of ~40 new columns: the SEO/AEO/GEO
-- fields (focus keywords, FAQs, key facts, internal/external links,
-- author info, etc.) are structured and nested, not flat scalars.
-- A single LONGTEXT column storing JSON keeps this migration to one
-- additive statement, matches the table's existing style (keywords
-- is already a flat TEXT column, not a join table), and is safe on
-- shared MySQL/MariaDB hosting that may not have the native JSON
-- type enabled. The exact shape is documented in backend/server.js
-- next to where it is read and written (see `DEFAULT_SEO_DATA`).
--
-- This migration has NOT been run against any database yet. Run it
-- yourself (via `node migrate.js` in this folder, or by hand) once
-- backend/.env points at the correct Sri Alakananda Townships
-- database. It is idempotent either way — see migrate.js.
-- ============================================================

ALTER TABLE blogs
  ADD COLUMN seoData LONGTEXT NULL DEFAULT NULL
  COMMENT 'JSON blob: SEO/AEO/GEO/author/links/social data for this post. NULL = not set.'
  AFTER keywords;
