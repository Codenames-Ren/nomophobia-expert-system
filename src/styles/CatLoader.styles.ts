import { StyleSheet } from "react-native";

import { colors, spacing, typography } from "@/theme";

export const loaderStyles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
  },

  fullScreen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  message: {
    color: colors.caption,
    fontSize: typography.body,
    textAlign: "center",
  },
});
