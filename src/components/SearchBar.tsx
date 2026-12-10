import { searchBarStyles as s } from "@/styles";
import { colors } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { TextInput, View, type StyleProp, type ViewStyle } from "react-native";

interface SearchBarProps {
    value: string;
    onChangeText: (teks: string) => void;
    placeholder?: string;
    style?: StyleProp<ViewStyle>;
}

export default function SearchBar({ value, onChangeText, placeholder = "Cari", style }: SearchBarProps) {
    return (
        <View style={[s.container, style]}>
            <Feather name="search" size={18} color={colors.caption} />
            <TextInput
                style={s.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors.caption}
                autoCorrect={false}
                returnKeyType="search"
            />
        </View>
    );
}
