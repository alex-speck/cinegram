
import NowPlayingMovies from "@/components/page/NowPlayingMovies";
import TopRatedMovies from "@/components/page/TopRatedMovies";
import UpcomingMovies from "@/components/page/UpcomingMovies";
import NoWifi from "@/components/ui/NoWifi";
import Select from "@/components/ui/Select";
import { useNetInfo } from "@react-native-community/netinfo";
import { useState } from "react";
import Animated, {
  FadeIn,
  FadeOut
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

const options = {
  top: TopRatedMovies,
  nowPlaying: NowPlayingMovies,
  upcoming: UpcomingMovies
}

export default function Index() {
  const [category, setCategory] = useState<'top' | 'nowPlaying' | 'upcoming'>('top');
  const SelectedCategory = options[category];

  const { type, isConnected, isWifiEnabled } = useNetInfo();


  if(!isConnected || !isWifiEnabled) return (
    <NoWifi />
  )

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
      <Select
        options={['top', 'nowPlaying', 'upcoming']}
        labels={['Top Filmes', 'Em Cartaz', 'Lançamentos']}
        value={category}
        onChange={setCategory}
      />
      <Animated.View
        key={category}
        entering={FadeIn.duration(250)}
        exiting={FadeOut.duration(200)}
        style={{ flex: 1 }}
      >
        <SelectedCategory />
      </Animated.View>
    </SafeAreaView>
  );
}

