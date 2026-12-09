import { MovieResult } from "@/types/movies";
import { useSQLiteContext } from "expo-sqlite";


export function useFilmesLocal() {
    const db = useSQLiteContext();

    const buscarPorId = async (id: number) => {
        return await db.getFirstAsync<MovieResult>("SELECT * FROM filme_local WHERE id = ?;", [id]);
    }

    const salvarFilmeLocal = async (data: MovieResult) => {
        return await db.runAsync(
            "INSERT OR IGNORE INTO filme_local(id, title, overview, poster_path, release_date, vote_average, vote_count) VALUES (?,?,?,?,?,?,?);",
            [data.id, data.title, data.overview, data.poster_path, data.release_date, data.vote_average, data.vote_count]
        )
    }

    return {
        buscarPorId,
        salvarFilmeLocal
    }
}