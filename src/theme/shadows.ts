import { colors } from "./colors";

export const shadows = {
  card: {
    shadowColor: colors.primary,
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOfffset: { width: 0, height: 6 },
    elevation: 3,
  },

  button: {
    shadowColor: colors.primaryDark,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
} as const;
