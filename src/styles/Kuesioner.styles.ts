import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const kuesionerStyles = StyleSheet.create({
    // progres
    progressRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        marginBottom: spacing.lg,
    },
    track: {
        flex: 1,
        height: 8,
        borderRadius: radius.pill,
        backgroundColor: colors.primarySoft,
        overflow: "hidden",
    },
    fill: {
        height: "100%",
        borderRadius: radius.pill,
        backgroundColor: colors.primary,
    },
    counter: { fontSize: typography.small, color: colors.textSecondary },

    // petunjuk
    hint: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        backgroundColor: colors.primarySoft,
        borderRadius: radius.md,
        padding: spacing.md,
        marginTop: spacing.lg,
    },
    hintText: {
        flex: 1,
        fontSize: typography.small,
        lineHeight: 19,
        color: colors.text,
    },

    // button
    actions: { flexDirection: "row", gap: spacing.md, marginTop: spacing.xl },
    action: { flex: 1 },

    error: {
        color: colors.danger,
        fontSize: typography.small,
        marginTop: spacing.md,
    },
});
