import { colors } from "@/theme";
import Svg, { Circle, G, Path, Rect } from "react-native-svg";

interface AppLogoProps {
    size?: number;
}

export default function AppLogo({ size = 88 }: AppLogoProps) {
    return (
        <Svg width={size} height={size} viewBox="0 0 100 100">
            <G rotation={-20} origin="50, 52">
                <Path
                    d="M4 52 A46 16 0 0 1 96 52"
                    stroke={colors.primaryLight}
                    strokeWidth={3}
                    fill="none"
                    strokeLinecap="round"
                />
            </G>

            <Rect
                x={34}
                y={14}
                width={32}
                height={64}
                rx={7}
                fill={colors.primaryTint}
                stroke={colors.primary}
                strokeWidth={4}
            />

            {/* icon wifi */}
            <Path
                d="M45.8 51.8 A6 6 0 0 1 54.2 51.8"
                stroke={colors.primary}
                strokeWidth={3}
                fill="none"
                strokeLinecap="round"
            />
            <Path
                d="M42.2 48.2 A11 11 0 0 1 57.8 48.2"
                stroke={colors.primary}
                strokeWidth={3}
                fill="none"
                strokeLinecap="round"
            />
            <Path
                d="M38.7 44.7 A16 16 0 0 1 61.3 44.7"
                stroke={colors.primary}
                strokeWidth={3}
                fill="none"
                strokeLinecap="round"
            />
            <Circle cx={50} cy={58} r={2.6} fill={colors.primary} />

            <G rotation={-20} origin="50,52">
                <Path
                    d="M4 52 A46 16 0 0 0 96 52"
                    stroke={colors.primaryLight}
                    strokeWidth={3}
                    fill="none"
                    strokeLinecap="round"
                />
            </G>
        </Svg>
    );
}
