import { useFilmes } from '@/hooks/useFilmes';
import { Text, View } from 'react-native';
import CustomFlatList from '../functional/CustomFlatList';
import MovieCard from '../ui/MovieCard';

const NowPlayingMovies = () => {
  const { nowPlayingQuery } = useFilmes()
  const { error, isError, data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = nowPlayingQuery

  if (isError) return (
    <View>
      <Text>Erro ao buscar dados</Text>
      <Text>{error.message}</Text>
    </View>
  )

  const filmes = Array.from(
    new Map(
      (data?.pages.flatMap((page) => page.results) ?? [])
        .map((filme) => [filme.id, filme])
        
    ).values()
  );

  return (
    <View style={{ margin: 5, flex: 1 }}>
        <CustomFlatList 
            data={filmes}
            renderComponent={MovieCard}
            keyExtractor={(item) => item.id.toString()}
            isLoading={isLoading}
            onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) fetchNextPage();
          }}
        />
      </View>
  )
}

export default NowPlayingMovies