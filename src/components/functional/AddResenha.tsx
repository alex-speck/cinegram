import { useSafeBottomTabBarHeight } from '@/hooks/useSafeBottomTabBarHeight'
import { router } from 'expo-router'
import { Plus } from 'lucide-react-native'
import { Pressable } from 'react-native'

const AddResenha = () => {
    const tabBarHeight = useSafeBottomTabBarHeight();

    return (
        <Pressable
            onPress={() => router.navigate('/resenha/nova')}
            style={{
                position: 'absolute',
                bottom: tabBarHeight + 60,
                right: 24,
                width: 58,
                height: 58,
                borderRadius: 29,
                backgroundColor: '#FBBF24',
                alignItems: 'center',
                justifyContent: 'center',
                elevation: 8,
                shadowColor: '#FBBF24',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                zIndex: 10,
            }}
        >
            <Plus size={28} color="#000" strokeWidth={2.5} />
        </Pressable>
    )
}

export default AddResenha