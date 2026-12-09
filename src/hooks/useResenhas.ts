import { MovieResult } from "@/types/movies";
import { Resenha } from "@/types/resenhas";
import { useSQLiteContext } from "expo-sqlite";
import { useFilmesLocal } from "./useFilmesLocal";


export function useResenhas(){
    const db = useSQLiteContext();
    const { salvarFilmeLocal } = useFilmesLocal()

    const buscarTodas = async () => {
        return await db.getAllAsync<Resenha>("SELECT * FROM resenha_filme;")
    }

    const criarNova = async (filme: MovieResult, resenha: Omit<Resenha, "id">) => {
        
        await salvarFilmeLocal(filme)

        return db.runAsync(
            "INSERT INTO resenha_filme(filme_id, assistido_em, nota, resenha) VALUES (?,?,?,?)",
            [filme.id, resenha.assistido_em, resenha.nota, resenha.resenha]
        )
    }

    return {
        buscarTodas,
        criarNova
    }
}