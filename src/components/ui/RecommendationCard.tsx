import { MovieResult } from '@/types/movies';
import { useWindowDimensions, View } from 'react-native';
import MovieCard from './MovieCard';

const RecommendationCard = ({ item }: { item: MovieResult }) => {
  const { width } = useWindowDimensions();
    return (
        <View style={{ width: width * 0.85 }}>
            <MovieCard item={item} />
        </View>
    );
}

export default RecommendationCard