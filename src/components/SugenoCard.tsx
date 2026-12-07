import { resultCardStyles as s } from "@/styles";
import { Text, View } from "react-native";

interface SugenoCardProps {
    nilai: number;
    level: string;
}

export default function SugenoCard({ nilai, level }: SugenoCardProps) {
    return (
        <View style={s.card}>
            <View style={s.titleRow}>
                <View style={s.titleBar} />
                <Text style={s.title}>Fuzzy Sugeno</Text>
            </View>

            <Text style={s.bigValue}>{nilai.toFixed(2)}</Text>
            <Text style={s.caption}>Tingkat Keparahan Responden:</Text>

            <View style={s.pill}>
                <Text style={s.pillText}>{level}</Text>
            </View>
        </View>
    );
}
