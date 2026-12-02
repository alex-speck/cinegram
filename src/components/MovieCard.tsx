import { MovieResult } from "@/types/movies.tmdb";
import { Image, Text, View } from "react-native";

interface MovieCardProps {
    data: MovieResult
}

export default function MovieCard({ data }: MovieCardProps) {


    return (
        <View style={{
            flexDirection: "row",
            marginTop: 15,
            padding: 10,
            gap: 15,
            backgroundColor: '#bebebe',
            borderRadius: 15
        }}>
            <View>
                <Image
                    source={{
                        uri: `https://image.tmdb.org/t/p/w500${data.poster_path}`
                    }}
                    style={{ width: 180, height: 300, borderRadius: 15 }}
                />
            </View>
            <View style={{ flexWrap: "wrap" }}>
                <Text>{data.title}</Text>
            </View>
        </View>
    )
}