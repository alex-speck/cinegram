import MovieCard from "@/components/MovieCard";
import { useFilmes } from "@/hooks/useFilmes";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Index() {
  const { filmesQuery } = useFilmes()
  const { error, isError, data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = filmesQuery

  if (isError) return (
    <View>
      <Text>Erro ao buscar dados</Text>
      <Text>{error.message}</Text>
    </View>
  )

  const filmes = data?.pages.flatMap(
    (page) => page.results
  ) ?? [];

  return (
    <View style={{
      margin: 5
    }}>
      <FlatList 
        data={filmes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MovieCard data={item} />
        )}
        onEndReached={() => {
          if (hasNextPage && !isFetchingNextPage) fetchNextPage()
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => {
          if (isLoading) return <ActivityIndicator size={"large"} />
        }}
      />
    </View>
  );
}

