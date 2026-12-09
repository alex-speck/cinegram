import { MovieResult } from "@/types/movies";
import { router } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { Image, Pressable, Text, useWindowDimensions, View } from "react-native";
import Rating from "./Rating";

interface MovieCardProps {
    item: MovieResult,
    onClick?: (item: MovieResult) => void
}

export default function MovieCard({ item, onClick }: MovieCardProps) {
    const { width } = useWindowDimensions()

    const releaseYear = item.release_date
        ? item.release_date.substring(0, 4)
        : 'Data desconhecida';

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
                    uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`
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
                    {item.title}
                </Text>

                <Text style={{
                    color: '#9CA3AF',
                    fontSize: 12,
                }}>
                    {releaseYear}
                </Text>

                <Rating
                    rating={item.vote_average}
                    voteCount={item.vote_count}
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
                    {item.overview || 'Sinopse indisponível.'}
                </Text>
                {
                    onClick ? (
                        <Pressable
                            onPress={() => onClick(item)}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                alignSelf: 'flex-start',
                                gap: 5,
                                marginTop: 'auto',
                                paddingVertical: 5,
                            }}
                        >
                            <Text style={{
                                color: '#FBBF24',
                                fontSize: 13,
                                fontWeight: '600',
                            }}>
                                Selecionar
                            </Text>
                        </Pressable>
                    ) : (
                        <Pressable
                            onPress={
                                () => router.push({
                                    pathname: '/filme/[id]',
                                    params: { id: item.id.toString() }
                                })}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                alignSelf: 'flex-start',
                                gap: 5,
                                marginTop: 'auto',
                                paddingVertical: 5,
                            }}
                        >
                            <Text style={{
                                color: '#FBBF24',
                                fontSize: 13,
                                fontWeight: '600',
                            }}>
                                Ver detalhes
                            </Text>

                            <ChevronRight size={17} color="#FBBF24" />
                        </Pressable>
                    )
                }

            </View>
        </View >
    )
}