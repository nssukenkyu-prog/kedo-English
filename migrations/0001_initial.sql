CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT,
  display_name TEXT,
  target_level TEXT DEFAULT 'TOEFL_iBT_80',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  japanese_text TEXT NOT NULL,
  category TEXT NOT NULL,
  level TEXT NOT NULL,
  model_answer TEXT NOT NULL,
  key_expressions TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS answers (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  question_id TEXT,
  user_answer TEXT NOT NULL,
  score INTEGER,
  feedback_json TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS vocabulary_reviews (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  expression TEXT NOT NULL,
  meaning TEXT,
  example TEXT,
  correct_count INTEGER DEFAULT 0,
  incorrect_count INTEGER DEFAULT 0,
  next_review_at TEXT,
  created_at TEXT NOT NULL
);
