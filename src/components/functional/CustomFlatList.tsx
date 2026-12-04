
import { useSafeBottomTabBarHeight } from "@/hooks/useSafeBottomTabBarHeight";
import { ArrowUp } from "lucide-react-native";
import { useRef, useState, type ComponentType } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";

interface CustomFlatListProps<T> {
  data: T[];
  renderComponent: ComponentType<{ item: T }>;
  keyExtractor: (item: T) => string;
  horizontal?: boolean;
  onEndReached?: () => void;
  isLoading?: boolean;
}

function CustomFlatList<T>({
  data,
  renderComponent: RenderComponent,
  keyExtractor,
  isLoading = false,
  onEndReached,
  horizontal = false
}: CustomFlatListProps<T>) {
  const flatListRef = useRef<FlatList<T> | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const tabBarHeight = useSafeBottomTabBarHeight();

  return (
    <View style={horizontal ? undefined : { flex: 1 }}>
      <FlatList
        ref={flatListRef}
        data={data}
        keyExtractor={keyExtractor}
        renderItem={({ item }) => <RenderComponent item={item} />}
        horizontal={horizontal}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: 10,
          paddingBottom: !horizontal ? 100 : 0,
        }}
        onScroll={
          horizontal
            ? undefined
            : (event) => {
              const offset = event.nativeEvent.contentOffset.y;
              setShowScrollTop((current) => {
                const shouldShow = offset > 500;
                return current === shouldShow ? current : shouldShow;
              });
            }
        }
        onEndReachedThreshold={0.5}
        onEndReached={onEndReached}
        scrollEventThrottle={16}
        ListFooterComponent={() => {
          horizontal
            ? null
            : isLoading
              ? <ActivityIndicator color="#ffffff" size="large" />
              : <Text>Fim da lista.</Text>
        }
        }

      />

      {showScrollTop && (
        <Pressable
          onPress={() =>
            flatListRef.current?.scrollToOffset({
              offset: 0,
              animated: true,
            })
          }
          style={{
            position: "absolute",
            bottom: tabBarHeight + 25,
            right: 20,
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: "#FBBF24",
            alignItems: "center",
            justifyContent: "center",
            elevation: 8,
          }}
        >
          <ArrowUp color="#171717" size={24} />
        </Pressable>
      )}
    </View>
  );
}

export default CustomFlatList;
