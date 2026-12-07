import { colors, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const screenHeaderStyles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: spacing.md,
    },
    side: {
        width: 40,
        height: 40,
        alignItems: "flex-start",
        justifyContent: "center",
    },
    title: {
        flex: 1,
        textAlign: "center",
        fontSize: typography.bodyLarge,
        fontWeight: typography.weight.bold,
        color: colors.text,
    },
});
