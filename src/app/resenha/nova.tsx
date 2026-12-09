import MovieCard from '@/components/ui/MovieCard'
import Rating from '@/components/ui/Rating'
import { useDebounce } from '@/hooks/useDebounde'
import { useFilmes } from '@/hooks/useFilmes'
import { useResenhas } from '@/hooks/useResenhas'
import { MovieResult } from '@/types/movies'
import { Resenha } from '@/types/resenhas'
import DateTimePicker from '@react-native-community/datetimepicker'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { router } from 'expo-router'
import { CalendarDays, Search, Star, X } from 'lucide-react-native'
import { useState } from 'react'
import { ActivityIndicator, FlatList, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const toISODate = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const fromISODate = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number)
    return new Date(y, m - 1, d)
}

const formatarData = (iso: string) => iso.split('-').reverse().join('/')

const NovaResenha = () => {
    const [filme, setFilme] = useState<MovieResult | null>(null);
    const [query, setQuery] = useState('')
    const [mostrarData, setMostrarData] = useState(false)
    const [notaTexto, setNotaTexto] = useState('')
    const [resenha, setResenha] = useState<Resenha>({
        assistido_em: '',
        filme_id: 0,
        resenha: '',
        id: 0,
        nota: 0
    })

    const queryDebounce = useDebounce(query, 500)

    const buscando = query.trim().length >= 2;

    const { buscarPorNome } = useFilmes()
    const { data, isLoading, isFetching, isError } = useQuery({
        queryKey: ['filmes', 'busca', query],
        queryFn: () => buscarPorNome(queryDebounce),
        enabled: queryDebounce.trim().length >= 2
    })

    const { criarNova } = useResenhas();
    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: () => criarNova(filme as MovieResult, resenha),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['resenhas'] })
            router.back()
        },
        onError: (error) => {
            console.error('Erro ao salvar resenha:', error)
        },
    })

    const handleChange = (campo: string, value: string | number) => {
        setResenha((prev) => ({
            ...prev,
            [campo]: value
        }))
    }

    const escolherFilme = (filme: MovieResult) => {
        setQuery('')
        setFilme(filme)
        handleChange('filme_id', filme.id)
    }

    const handleNota = (texto: string) => {
        const t = texto.replace(',', '.')
        // até 2 dígitos inteiros e 1 casa decimal (ex: 8.5)
        if (!/^\d{0,2}(\.\d?)?$/.test(t)) return
        const n = parseFloat(t)
        if (!isNaN(n) && n > 10) return
        setNotaTexto(t)
        handleChange('nota', isNaN(n) ? 0 : n)
    }

    const handleData = (date?: Date) => {
        if (Platform.OS === 'android') setMostrarData(false)
        handleChange('assistido_em', toISODate(date as Date))
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#000', paddingHorizontal: 18 }}>
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#1C1C1E',
                borderRadius: 14,
                paddingHorizontal: 14,
                height: 52,
                marginTop: 12,
                marginBottom: 18,
                borderWidth: 1,
                borderColor: '#333336',
            }}>
                <Search color="#9CA3AF" size={20} />

                <TextInput
                    value={query}
                    onChangeText={setQuery}
                    placeholder="Procure por um filme..."
                    placeholderTextColor="#737373"
                    style={{
                        flex: 1,
                        color: '#fff',
                        fontSize: 15,
                        marginLeft: 10,
                    }}
                />

                {buscando && (
                    <Pressable onPress={() => setQuery('')} hitSlop={10}>
                        <X color="#9CA3AF" size={22} />
                    </Pressable>
                )}
            </View>

            {buscando && data && (
                <KeyboardAvoidingView style={{ flex: 1 }}>
                    <FlatList
                        data={data.results}
                        keyExtractor={(item) => item.id.toString()}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ gap: 10, paddingBottom: 20 }}
                        renderItem={({ item }) => (
                            <MovieCard item={item} onClick={escolherFilme} />
                        )}
                    />
                </KeyboardAvoidingView>
            )}

            {!buscando && !filme && (
                <View style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingHorizontal: 20,
                    paddingBottom: 60,
                }}>
                    <View style={{
                        width: 76,
                        height: 76,
                        borderRadius: 22,
                        backgroundColor: '#1C1C1E',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 20,
                    }}>
                        <Search size={34} color="#FBBF24" />
                    </View>

                    <Text style={{
                        color: '#FFF',
                        fontSize: 18,
                        fontWeight: 'bold',
                        marginBottom: 8,
                    }}>
                        Escolha um filme
                    </Text>

                    <Text style={{
                        color: '#9CA3AF',
                        fontSize: 14,
                        textAlign: 'center',
                        lineHeight: 21,
                    }}>
                        Procure e selecione um filme para começar a escrever sua resenha.
                    </Text>
                </View>
            )}

            {!buscando && filme && (
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    keyboardVerticalOffset={10}
                >
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{ gap: 22, paddingBottom: 35 }}
                    >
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
                                    uri: `https://image.tmdb.org/t/p/w500${filme.poster_path}`
                                }}
                                style={{
                                    width: 110,
                                    height: 160,
                                    borderRadius: 12,
                                    backgroundColor: '#333336',
                                }}
                                resizeMode="cover"
                            />

                            <View style={{
                                flex: 1,
                                justifyContent: 'flex-start',
                                gap: 8,
                            }}>
                                <Text
                                    numberOfLines={2}
                                    style={{
                                        color: '#FFF',
                                        fontSize: 17,
                                        fontWeight: 'bold',
                                    }}
                                >
                                    {filme.title}
                                </Text>

                                <Text style={{
                                    color: '#9CA3AF',
                                    fontSize: 12,
                                }}>
                                    {filme.release_date?.slice(0, 4)}
                                </Text>

                                <Rating rating={resenha.nota} />

                                <Text
                                    numberOfLines={4}
                                    ellipsizeMode="tail"
                                    style={{
                                        color: '#D1D5DB',
                                        fontSize: 12,
                                        lineHeight: 18,
                                    }}
                                >
                                    {filme.overview || 'Sinopse indisponível.'}
                                </Text>
                            </View>
                        </View>

                        <View style={{ gap: 10 }}>
                            <Text style={{
                                color: '#FFF',
                                fontSize: 16,
                                fontWeight: 'bold',
                            }}>
                                Data em que assistiu
                            </Text>

                            <Pressable
                                onPress={() => setMostrarData((v) => !v)}
                                style={{
                                    height: 52,
                                    backgroundColor: '#1C1C1E',
                                    borderRadius: 12,
                                    borderWidth: 1,
                                    borderColor: '#333336',
                                    paddingHorizontal: 14,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <Text style={{ color: '#FFF', fontSize: 14 }}>
                                    {formatarData(resenha.assistido_em)}
                                </Text>
                                <CalendarDays size={20} color="#FBBF24" />
                            </Pressable>

                            {mostrarData && (
                                <DateTimePicker
                                    value={fromISODate(resenha.assistido_em)}
                                    mode="date"
                                    display={Platform.OS === 'ios' ? 'inline' : 'default'}
                                    maximumDate={new Date()}
                                    onDismiss={()=> setMostrarData(false)}
                                    onValueChange={(_, date) => handleData(date)}
                                />
                            )}
                        </View>

                        <View style={{ gap: 10 }}>
                            <Text style={{
                                color: '#FFF',
                                fontSize: 16,
                                fontWeight: 'bold',
                            }}>
                                Sua nota
                            </Text>

                            <Text style={{ color: '#9CA3AF', fontSize: 12 }}>
                                Avalie o filme de 0 a 10
                            </Text>

                            <View style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                backgroundColor: '#1C1C1E',
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: '#333336',
                                paddingHorizontal: 14,
                                height: 54,
                            }}>
                                <Star size={21} color="#FBBF24" />
                                <TextInput
                                    value={notaTexto}
                                    onChangeText={handleNota}
                                    placeholder="Ex: 8.5"
                                    placeholderTextColor="#737373"
                                    keyboardType="decimal-pad"
                                    maxLength={4}
                                    style={{
                                        flex: 1,
                                        color: '#FFF',
                                        fontSize: 16,
                                        marginLeft: 12,
                                    }}
                                />
                                <Text style={{ color: '#737373', fontSize: 13 }}>
                                    / 10
                                </Text>
                            </View>
                        </View>

                        <View style={{ gap: 10 }}>
                            <Text style={{
                                color: '#FFF',
                                fontSize: 16,
                                fontWeight: 'bold',
                            }}>
                                Sua resenha
                            </Text>

                            <TextInput
                                value={resenha.resenha}
                                onChangeText={(t) => handleChange('resenha', t)}
                                placeholder="O que você achou do filme? Compartilhe sua opinião..."
                                placeholderTextColor="#737373"
                                multiline
                                textAlignVertical="top"
                                style={{
                                    minHeight: 160,
                                    backgroundColor: '#1C1C1E',
                                    borderRadius: 14,
                                    borderWidth: 1,
                                    borderColor: '#333336',
                                    padding: 14,
                                    color: '#FFF',
                                    fontSize: 14,
                                    lineHeight: 21,
                                }}
                            />
                        </View>
                    </ScrollView>
                    <Pressable
                        disabled={isPending}
                        onPress={() => mutate()}
                        style={{
                            height: 54,
                            backgroundColor: isPending ? '#A17D1B' : '#FBBF24',
                            borderRadius: 14,
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'row',
                            gap: 10,
                            opacity: isPending ? 0.7 : 1,
                            marginTop: 8,
                        }}
                    >
                        {isPending && (
                            <ActivityIndicator size="small" color="#000" />
                        )}

                        <Text style={{
                            color: '#000',
                            fontSize: 16,
                            fontWeight: 'bold',
                        }}>
                            {isPending ? 'Salvando...' : 'Salvar resenha'}
                        </Text>
                    </Pressable>
                </KeyboardAvoidingView>
            )}
        </SafeAreaView>
    )
}

export default NovaResenha