import { SetStateAction } from 'react'
import { Pressable, Text, View } from 'react-native'

interface SelectProps {
    options: string[],
    value: string,
    onChange: SetStateAction<any>
}

const Select = ({ options, value, onChange }: SelectProps) => {
    if (!options.includes(value)) {
        throw new Error("Value must be included as an option")
    }

    return (
        <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            flexWrap: 'wrap',
        }}>
            {options.map((option) => {
                const selected = value === option;

                return (
                    <Pressable
                        key={option}
                        onPress={() => onChange(option)}
                        style={{
                            backgroundColor: selected ? '#FBBF24' : '#262626',
                            borderWidth: 1,
                            borderColor: selected ? '#FBBF24' : '#404040',
                            paddingHorizontal: 16,
                            paddingVertical: 10,
                            borderRadius: 20,
                        }}
                    >
                        <Text style={{
                            color: selected ? '#171717' : '#D4D4D4',
                            fontSize: 12,
                            fontWeight: '700',
                            letterSpacing: 0.5,
                        }}>
                            {option.toUpperCase()}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    )
}

export default Select