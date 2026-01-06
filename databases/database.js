import * as SQLite from 'expo-sqlite';

let db = null;

export const openDB = async () => {
  db = await SQLite.openDatabaseAsync('notes.db');
};

export const initDB = async () => {
  if (!db) await openDB();
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT
    );
  `);
};

export const addNote = async (text) => {
  if (!db) await openDB();
  await db.runAsync('INSERT INTO notes (text) VALUES (?);', [text]);
};

export const getNotes = async () => {
  if (!db) await openDB();
  const result = await db.getAllAsync('SELECT * FROM notes;');
  return result;
};

export const updateNote = async (id, newText) => {
  if (!db) await openDB();
  await db.runAsync('UPDATE notes SET text = ? WHERE id = ?;', [newText, id]);
};

export const deleteNote = async (id) => {
  if (!db) await openDB();
  await db.runAsync('DELETE FROM notes WHERE id = ?;', [id]);
};
