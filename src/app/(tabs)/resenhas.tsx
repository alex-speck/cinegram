import AddResenha from '@/components/functional/AddResenha'
import CustomFlatList from '@/components/functional/CustomFlatList'
import ResenhaCard from '@/components/ui/ResenhaCard'
import { useResenhas } from '@/hooks/useResenhas'
import { useQuery } from '@tanstack/react-query'
import { Ghost } from 'lucide-react-native'
import { Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Resenhas = () => {
    const { buscarTodas } = useResenhas()
    const { data } = useQuery({
        queryKey: ["resenhas"],
        queryFn: buscarTodas
    })

    console.log(data)

    if (data?.length === 0) return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: '#000',
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 32,
            }}
        >
            <View
                style={{
                    width: 88,
                    height: 88,
                    borderRadius: 24,
                    backgroundColor: '#1C1C1E',
                    borderWidth: 1,
                    borderColor: '#333336',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: 24,
                }}
            >
                <Ghost size={42} color="#FBBF24" strokeWidth={1.6} />
            </View>

            <Text
                style={{
                    color: '#FFF',
                    fontSize: 21,
                    fontWeight: 'bold',
                    marginBottom: 10,
                }}
            >
                Nenhuma resenha ainda
            </Text>

            <Text
                style={{
                    color: '#9CA3AF',
                    fontSize: 14,
                    textAlign: 'center',
                    lineHeight: 22,
                }}
            >
                Sua lista está vazia. Que tal compartilhar sua opinião sobre um filme?
                Crie uma resenha clicando no ícone + nesta tela.
            </Text>
            <AddResenha />
        </SafeAreaView>
    )

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#000' }}>
            { data && (
                <CustomFlatList
                    data={data}
                    keyExtractor={(item) => item.id.toString()}
                    renderComponent={ResenhaCard}
                />
            )}
            <AddResenha />
        </SafeAreaView>
    )
}

export default Resenhas