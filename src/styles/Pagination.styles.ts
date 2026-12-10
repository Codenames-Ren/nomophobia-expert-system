import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const paginationStyles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.lg,
        marginTop: spacing.xl,
    },
    tombol: {
        width: 44,
        height: 44,
        borderRadius: radius.pill,
        borderWidth: 1.5,
        borderColor: colors.primary,
        backgroundColor: colors.surface,
        alignItems: "center",
        justifyContent: "center",
    },
    tombolMati: { opacity: 0.35 },
    teks: { fontSize: typography.small, color: colors.textSecondary },
});
