import { SQLiteDatabase } from "expo-sqlite";


export const initDb = `
    CREATE TABLE IF NOT EXISTS filme_local(
        id INTEGER PRIMARY KEY NOT NULL,
        title VARCHAR(120) NOT NULL,
        overview VARCHAR(300) NOT NULL,
        poster_path VARCHAR(120) NOT NULL,
        release_date DATE NOT NULL,
        vote_average REAL NOT NULL,
        vote_count INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS resenha_filme(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filme_id INTEGER NOT NULL,
        assistido_em DATE NOT NULL,
        nota REAL NOT NULL,
        resenha TEXT NOT NULL,
        FOREIGN KEY(filme_id) REFERENCES filme_local(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS filme_favoritos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filme_id INTEGER NOT NULL UNIQUE,
        FOREIGN KEY(filme_id) REFERENCES filme_local(id) ON DELETE CASCADE
    )
`

export async function inicializarDatabase(db: SQLiteDatabase) {
    await db.execAsync('PRAGMA foreign_keys = ON;')
    await db.execAsync(initDb)
}