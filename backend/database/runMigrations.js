const db = require('../src/config/db');

const initSQL = `
-- 1. Create ENUM types for Roles and Access Levels
CREATE TYPE user_role AS ENUM ('Admin', 'Staff', 'Student');
CREATE TYPE collab_access_level AS ENUM ('Owner', 'Editor', 'Reviewer');

-- 2. Create Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role DEFAULT 'Student',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Create Notes Table (Includes tsvector for Full-Text Search)
CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    search_vector tsvector,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Create Junction Table for Collaboration
CREATE TABLE note_collaborators (
    note_id INTEGER REFERENCES notes(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    access_level collab_access_level NOT NULL,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (note_id, user_id)
);

-- 5. Create Audit Log Table (Uses JSONB for precise changes)
CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    table_name VARCHAR(50) NOT NULL,
    record_id INTEGER NOT NULL,
    action VARCHAR(10) NOT NULL,
    old_data JSONB,
    new_data JSONB,
    changed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Create Index for Full-Text Search performance
CREATE INDEX notes_search_idx ON notes USING GIN (search_vector);
`;

async function runMigrations() {
  try {
    console.log('Connecting to tharundb and running migrations...');
    await db.query(initSQL);
    console.log('Migration completed successfully! All tables and ENUMs created.');
  } catch (error) {
    console.error('Error during migration:', error);
  } finally {
    process.exit();
  }
}

runMigrations();