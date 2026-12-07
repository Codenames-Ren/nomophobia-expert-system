import { colors, spacing } from "@/theme";
import { StyleSheet } from "react-native";

export const screenStyles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    content: { paddingHorizontal: spacing.lg },
});
