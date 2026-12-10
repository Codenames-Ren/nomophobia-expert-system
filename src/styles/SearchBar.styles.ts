import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const searchBarStyles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        height: 48,
        paddingHorizontal: spacing.lg,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        backgroundColor: colors.surface,
    },
    input: {
        flex: 1,
        fontSize: typography.body,
        color: colors.text,
        paddingVertical: 0,
    },
});
