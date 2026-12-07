import { colors, radius, spacing } from "@/theme";
import { StyleSheet } from "react-native";

export const splashStyles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFill,
        backgroundColor: colors.background,
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.xl,
        zIndex: 100,
    },
    gambar: { width: 280, height: 280 },
    dots: { flexDirection: "row", gap: spacing.md },
    dot: {
        width: 12,
        height: 12,
        borderRadius: radius.pill,
        backgroundColor: colors.primary,
    },
});
