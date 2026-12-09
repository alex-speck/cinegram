import { useFilmesLocal } from "@/hooks/useFilmesLocal";
import { Resenha } from "@/types/resenhas";
import { useQuery } from "@tanstack/react-query";
import { Image, Text, View } from "react-native";
import Rating from "./Rating";

interface ResenhaCardProps {
    item: Resenha
}

export default function ResenhaCard({ item }: ResenhaCardProps) {
    const { buscarPorId } = useFilmesLocal()
    const { data } = useQuery({
        queryKey: ["filmes", "local"],
        queryFn: () => buscarPorId(item.filme_id)
    })


    return (
        <View style={{
            flexDirection: 'row',
            padding: 12,
            gap: 14,
            backgroundColor: '#1C1C1E',
            borderRadius: 18,
            borderWidth: 1,
            borderColor: '#333336',
        }}>
            <Image
                source={{
                    uri: `https://image.tmdb.org/t/p/w500${data?.poster_path}`
                }}
                style={{
                    width: 115,
                    height: 170,
                    borderRadius: 12,
                    alignSelf: 'center',
                    backgroundColor: '#333336',
                }}
                resizeMode="cover"
            />

            <View style={{
                flex: 1,
                justifyContent: 'flex-start',
                gap: 7,
            }}>
                <Text
                    numberOfLines={2}
                    style={{
                        color: '#FFFFFF',
                        fontSize: 17,
                        fontWeight: 'bold',
                    }}>
                    {data?.title}
                </Text>

                <Text style={{
                    color: '#9CA3AF',
                    fontSize: 12,
                }}>
                    {new Date(data?.release_date as string).toLocaleDateString()}
                </Text>

                <Rating
                    rating={item.nota}
                />

                <Text
                    numberOfLines={3}
                    ellipsizeMode="tail"
                    style={{
                        color: '#D1D5DB',
                        fontSize: 12,
                        lineHeight: 18,
                    }}
                >
                    {data?.overview || 'Sinopse indisponível.'}
                </Text>
            </View>
        </View>
    )
}