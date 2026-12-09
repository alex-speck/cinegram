import { WifiOff } from 'lucide-react-native'
import { Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const NoWifi = () => {
    return (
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
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: 24,
                    borderWidth: 1,
                    borderColor: '#333336',
                }}
            >
                <WifiOff size={42} color="#FBBF24" />
            </View>

            <Text
                style={{
                    color: '#FFF',
                    fontSize: 22,
                    fontWeight: 'bold',
                    marginBottom: 10,
                }}
            >
                Sem conexão
            </Text>

            <Text
                style={{
                    color: '#9CA3AF',
                    fontSize: 14,
                    textAlign: 'center',
                    lineHeight: 22,
                }}
            >
                Não foi possível conectar à internet. Verifique sua conexão e tente novamente.
            </Text>
        </SafeAreaView>
    )
}

export default NoWifi