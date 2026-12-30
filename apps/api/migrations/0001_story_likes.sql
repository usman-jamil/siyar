-- How many people like each story. Urdu and English share one row.
-- Nothing about a visitor is stored: no name, no address, no identifier.
CREATE TABLE story_likes (
  slug  TEXT PRIMARY KEY NOT NULL,                      -- the story's web address: al-khansa
  likes INTEGER NOT NULL DEFAULT 0 CHECK (likes >= 0)   -- a like can be taken back, but never below 0
) STRICT;
