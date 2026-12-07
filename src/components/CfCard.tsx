import { resultCardStyles as s } from "@/styles";
import { colors } from "@/theme";
import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

interface CfCardProps {
    persen: number;
}

const UKURAN = 56;
const TEBAL = 7;

export default function CfCard({ persen }: CfCardProps) {
    const r = (UKURAN - TEBAL) / 2;
    const keliling = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(100, persen));
    const pusat = UKURAN / 2;

    return (
        <View style={s.card}>
            <View style={s.titleRow}>
                <View style={s.titleBar} />
                <Text style={s.title}>Certainty Factor</Text>
            </View>

            <View style={s.cfRow}>
                <Text style={s.cfValue} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>
                    {persen.toFixed(2)}%
                </Text>
                <Svg width={UKURAN} height={UKURAN}>
                    <Circle cx={pusat} cy={pusat} r={r} stroke={colors.surface} strokeWidth={TEBAL} fill="none" />
                    <Circle
                        cx={pusat}
                        cy={pusat}
                        r={r}
                        stroke={colors.primary}
                        strokeWidth={TEBAL}
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${keliling}`}
                        strokeDashoffset={keliling * (1 - pct / 100)}
                        rotation={-90}
                        origin={`${pusat}, ${pusat}`}
                    />
                </Svg>
            </View>

            <Text style={s.caption}>Tingkat keyakinan terindikasi nomophobia</Text>
        </View>
    );
}
