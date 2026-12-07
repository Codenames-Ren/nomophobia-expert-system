import { dimensionBarStyles as s } from "@/styles";
import { Text, View } from "react-native";

interface dimensionBarProps {
    nama: string;
    skor: number;
    skorMaks: number;
}

export default function DimensionBar({ nama, skor, skorMaks }: dimensionBarProps) {
    const persen = Math.round((skor / skorMaks) * 100);

    return (
        <View style={s.row}>
            <Text style={s.label} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85}>
                {nama}
            </Text>
            <View style={s.track}>
                <View style={[s.fill, { width: `${Math.min(100, persen)}%` }]} />
            </View>
            <View style={s.valueWrap}>
                <Text style={s.persen}>{persen}</Text>
                <Text style={s.skor}>
                    {skor}/{skorMaks}
                </Text>
            </View>
        </View>
    );
}
