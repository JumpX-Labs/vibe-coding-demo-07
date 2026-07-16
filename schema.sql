CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  stage INTEGER DEFAULT 1,
  cafes TEXT DEFAULT '[]',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS progress (
  session_id TEXT,
  task_id TEXT,
  completed INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (session_id, task_id)
);
