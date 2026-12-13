import { Text, View } from "react-native";

import { maknaLevel, type LevelHasil } from "@/lib/penjelasan";
import { kesimpulanCardStyles as s } from "@/styles";

interface KesimpulanCardProps {
    level: LevelHasil;
}

export default function KesimpulanCard({ level }: KesimpulanCardProps) {
    return (
        <View style={s.card}>
            <Text style={s.judul}>
                Hasil Skrining: <Text style={s.level}>{level}</Text>
            </Text>
            <Text style={s.makna}>{maknaLevel(level)}</Text>
        </View>
    );
}
