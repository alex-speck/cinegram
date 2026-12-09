

import CustomFlatList from '@/components/functional/CustomFlatList'
import MovieCard from '@/components/ui/MovieCard'
import NoWifi from '@/components/ui/NoWifi'
import { useDebounce } from '@/hooks/useDebounde'
import { useFilmes } from '@/hooks/useFilmes'
import { useNetInfo } from '@react-native-community/netinfo'
import { useQuery } from '@tanstack/react-query'
import { ArrowUp, Search, X } from 'lucide-react-native'
import { useState } from 'react'
import { ActivityIndicator, KeyboardAvoidingView, Pressable, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Buscar() {
  const [query, setQuery] = useState('')

  const queryDebounce = useDebounce(query, 500)

  const { buscarPorNome } = useFilmes()
  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: ['filmes', 'busca', query],
    queryFn: () => buscarPorNome(queryDebounce),
    enabled: queryDebounce.trim().length >= 2
  })

  const { type, isConnected, isWifiEnabled } = useNetInfo();


  if(!isConnected || !isWifiEnabled) return (
    <NoWifi />
  )


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
      <View style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#262626",
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 52,
        marginBottom: 15
      }}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Procure por um filme..."
          placeholderTextColor="#737373"
          style={{
            flex: 1,
            color: "#fff",
            fontSize: 15,
          }}
        />
        {query.trim().length >= 2 ? (
          <Pressable onPress={() => setQuery('')}>
            <X color={"#9ca3af"} size={22} />
          </Pressable>
        ) : (
          <Search color="#9CA3AF" size={22} />
        )}
      </View>

      {query.trim().length < 2 && (
        <View style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          paddingHorizontal: 30,
        }}>
          <View style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: '#262626',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <ArrowUp color="#FBBF24" size={32} />
          </View>

          <Text style={{
            color: '#D4D4D4',
            fontSize: 16,
            fontWeight: '600',
            textAlign: 'center',
          }}>
            Pesquise por um filme no campo acima!
          </Text>

          <Text style={{
            color: '#737373',
            fontSize: 13,
            textAlign: 'center',
          }}>
            Encontre seus filmes favoritos pelo nome.
          </Text>
        </View>
      )}

      {(isLoading || isFetching) && (
        <ActivityIndicator color="#FBBF24" />
      )}

      {isError && (
        <Text style={{ color: "#fff" }}>
          Erro ao buscar filmes.
        </Text>
      )}
      {(data && query.trim().length >= 2) && (
       <KeyboardAvoidingView style={{flex: 1}}>
          <CustomFlatList
            data={data.results}
            keyExtractor={(item) => item.id.toString()}
            renderComponent={MovieCard}
          />
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  )
}