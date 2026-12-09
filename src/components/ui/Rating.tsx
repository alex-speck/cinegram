import { Star } from "lucide-react-native";
import { Text, View } from 'react-native';

function Rating({ rating, voteCount }: { rating: number, voteCount?: number }) {
    const normalized = Math.max(0, Math.min(rating / 10, 1));

    if (!rating) {
        return <Text>Sem avaliações</Text>;
    }

    return (
        <View style={{ gap: 4 }}>
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
            }}>
                <View>
                    <View style={{ flexDirection: 'row', gap: 2 }}>
                        {Array.from({ length: 5 }, (_, index) => (
                            <Star
                                key={index}
                                size={15}
                                color="#4B5563"
                                fill="#4B5563"
                            />
                        ))}
                    </View>

                    <View style={{
                        position: 'absolute',
                        flexDirection: 'row',
                        overflow: 'hidden',
                        width: `${normalized * 100}%`,
                        gap: 2,
                    }}>
                        {Array.from({ length: 5 }, (_, index) => (
                            <Star
                                key={index}
                                size={15}
                                color="#FBBF24"
                                fill="#FBBF24"
                            />
                        ))}
                    </View>
                </View>

                <Text style={{
                    color: '#FBBF24',
                    fontSize: 13,
                    fontWeight: 'bold',
                }}>
                    {rating.toFixed(1)}/10
                </Text>
            </View>

            {voteCount && <Text style={{
                color: '#9CA3AF',
                fontSize: 11,
            }}>
                {voteCount.toLocaleString('pt-BR')} avaliações
            </Text>}
        </View>
    );
}

export default Rating