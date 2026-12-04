import { useNavigation } from "expo-router";
import { useBottomTabBarHeight } from "expo-router/build/layouts/TabsClient.js";

export function useSafeBottomTabBarHeight(){
    const navigation = useNavigation();

    try {
        return useBottomTabBarHeight();
    } catch {
        return 0;
    }
}