import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { resultCardStyles as s } from "@/styles";
import { colors } from "@/theme";

interface CfCardProps {
    /** persen keyakinan, 0–100 */
    persen: number;
}

const UKURAN = 64;
const TEBAL = 8;

export default function CfCard({ persen }: CfCardProps) {
    const r = (UKURAN - TEBAL) / 2;
    const keliling = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(100, persen));
    const pusat = UKURAN / 2;

    return (
        <View style={s.card}>
            <Text style={s.pertanyaan}>Kemungkinan kamu terindikasi nomophobia: </Text>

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

            <Text style={s.keterangan}>Certainty Factor</Text>
        </View>
    );
}
