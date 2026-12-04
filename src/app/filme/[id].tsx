import CustomFlatList from '@/components/functional/CustomFlatList';
import Rating from '@/components/ui/Rating';
import RecommendationCard from '@/components/ui/RecommendationCard';
import { useFilmes } from '@/hooks/useFilmes';
import { useQuery } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import {
    ActivityIndicator,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const STATUS_FILME: Record<string, string> = {
    'Rumored': 'Rumor',
    'Planned': 'Planejado',
    'In Production': 'Em produção',
    'Post Production': 'Pós-produção',
    'Released': 'Lançado',
    'Canceled': 'Cancelado',
};

const formatarStatus = (status?: string) =>
    status ? (STATUS_FILME[status] ?? status) : 'N/A';

const formatarDinheiro = (valor?: number) =>
    valor
        ? valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
        })
        : 'N/A';

const formatarData = (data?: string) =>
    data ? data.split('-').reverse().join('/') : 'N/A';

const FilmeDetalhes = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { buscarDetalhesFilme } = useFilmes();

    const { data, isLoading, isError } = useQuery({
        queryKey: ['filmes', 'detalhes', id],
        queryFn: () => buscarDetalhesFilme(Number(id))
    });

    if (isLoading) return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center' }}>
            <ActivityIndicator color="#FBBF24" size="large" />
        </SafeAreaView>
    );

    if (isError || !data) return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: '#FFF' }}>Ocorreu um erro ao carregar o filme.</Text>
        </SafeAreaView>
    );

    return (
        <View style={{ flex: 1, backgroundColor: '#000' }}>
            <View style={{ height: 420 }}>
                <Image
                    source={{
                        uri: `https://image.tmdb.org/t/p/original${data.backdrop_path}`
                    }}
                    resizeMode="cover"
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                    }}
                />

                <View style={{
                    ...StyleSheet.absoluteFill,
                    backgroundColor: 'rgba(0,0,0,0.45)',
                }} />

                <SafeAreaView edges={['top']}>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingHorizontal: 18,
                        paddingVertical: 12,
                        gap: 14,
                    }}>
                        <Pressable
                            onPress={() => router.back()}
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 20,
                                backgroundColor: 'rgba(0,0,0,0.55)',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <ArrowLeft color="#FFF" size={22} />
                        </Pressable>

                        <Text numberOfLines={1} style={{
                            flex: 1,
                            color: '#FFF',
                            fontSize: 17,
                            fontWeight: '700',
                        }}>
                            {data.title}
                        </Text>
                    </View>
                </SafeAreaView>

                <View style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 180,
                    backgroundColor: 'rgba(0,0,0,0.65)',
                    flexDirection: 'row',
                    alignItems: 'flex-end',
                    padding: 20,
                    gap: 16,
                }}>
                    <Image
                        source={{
                            uri: `https://image.tmdb.org/t/p/w500${data.poster_path}`
                        }}
                        style={{
                            width: 110,
                            height: 160,
                            borderRadius: 12,
                        }}
                        resizeMode="cover"
                    />

                    <View style={{ flex: 1, gap: 8 }}>
                        <Text style={{
                            color: '#FFF',
                            fontSize: 24,
                            fontWeight: 'bold',
                        }}>
                            {data.title}
                        </Text>

                        <View style={{ gap: 8 }}>
                            <Text style={{ color: '#D1D5DB', fontSize: 13 }}>
                                {data.release_date?.slice(0, 4)} • {data.runtime} min
                            </Text>
                            <Rating rating={data.vote_average} voteCount={data.vote_count} />
                        </View>

                    </View>
                </View>


            </View>
            <ScrollView
                key={data.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    padding: 20,
                    paddingBottom: 40,
                    gap: 26,
                }}
            >
                <View style={{ gap: 8 }}>
                    {!!data.tagline && (
                        <Text style={{
                            color: '#FBBF24',
                            fontSize: 14,
                            fontStyle: 'italic',
                            fontWeight: '600',
                        }}>
                            "{data.tagline}"
                        </Text>
                    )}

                    <Text style={{
                        color: '#FFF',
                        fontSize: 20,
                        fontWeight: 'bold',
                    }}>
                        Sinopse
                    </Text>

                    <Text style={{
                        color: '#D1D5DB',
                        fontSize: 14,
                        lineHeight: 22,
                    }}>
                        {data.overview || 'Sinopse indisponível.'}
                    </Text>
                </View>

                <View style={{ gap: 12 }}>
                    <Text style={{
                        color: '#FFF',
                        fontSize: 20,
                        fontWeight: 'bold',
                    }}>
                        Gêneros
                    </Text>

                    <View style={{
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        gap: 8,
                    }}>
                        {data.genres.map(genre => (
                            <View
                                key={genre.id}
                                style={{
                                    backgroundColor: '#262626',
                                    borderRadius: 20,
                                    paddingHorizontal: 14,
                                    paddingVertical: 8,
                                    borderWidth: 1,
                                    borderColor: '#404040',
                                }}
                            >
                                <Text style={{
                                    color: '#FBBF24',
                                    fontSize: 13,
                                    fontWeight: '600',
                                }}>
                                    {genre.name}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={{ gap: 14 }}>
                    <Text style={{
                        color: '#FFF',
                        fontSize: 20,
                        fontWeight: 'bold',
                    }}>
                        Informações
                    </Text>

                    <View style={{
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        gap: 20,
                    }}>
                        {[
                            { label: 'Status', value: formatarStatus(data.status) },
                            { label: 'Lançamento', value: formatarData(data.release_date) },
                            { label: 'Duração', value: data.runtime ? `${Math.floor(data.runtime / 60)}h ${data.runtime % 60}min` : 'N/A' },
                            { label: 'Orçamento', value: formatarDinheiro(data.budget) },
                            { label: 'Bilheteria', value: formatarDinheiro(data.revenue) },
                        ].map(info => (
                            <View key={info.label} style={{ width: '45%', gap: 5 }}>
                                <Text style={{
                                    color: '#737373',
                                    fontSize: 12,
                                }}>
                                    {info.label}
                                </Text>

                                <Text style={{
                                    color: '#FFF',
                                    fontSize: 14,
                                    fontWeight: '600',
                                }}>
                                    {info.value}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                {!!data.belongs_to_collection && (
                    <View style={{ gap: 14 }}>
                        <Text style={{
                            color: '#FFF',
                            fontSize: 20,
                            fontWeight: 'bold',
                        }}>
                            Coleção
                        </Text>

                        <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 14,
                            backgroundColor: '#1C1C1E',
                            borderRadius: 14,
                            padding: 12,
                        }}>
                            <Image
                                source={{
                                    uri: `https://image.tmdb.org/t/p/w500${data.belongs_to_collection.poster_path}`
                                }}
                                style={{
                                    width: 75,
                                    height: 105,
                                    borderRadius: 8,
                                    backgroundColor: '#333336',
                                }}
                            />

                            <View style={{ flex: 1, gap: 6 }}>
                                <Text style={{
                                    color: '#FFF',
                                    fontSize: 16,
                                    fontWeight: 'bold',
                                }}>
                                    {data.belongs_to_collection.name}
                                </Text>

                                <Text style={{
                                    color: '#9CA3AF',
                                    fontSize: 12,
                                }}>
                                    Parte de uma coleção de filmes
                                </Text>
                            </View>
                        </View>
                    </View>
                )}

                {!!data.recommendations?.results?.length && (
                    <View style={{ gap: 14 }}>
                        <Text style={{
                            color: '#FFF',
                            fontSize: 20,
                            fontWeight: 'bold',
                        }}>
                            Você também pode gostar
                        </Text>

                        <CustomFlatList
                            data={data.recommendations.results}
                            horizontal={true}
                            keyExtractor={(item) => item.id.toString()}
                            renderComponent={RecommendationCard}
                        />
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

export default FilmeDetalhes;