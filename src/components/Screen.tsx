import { screenStyles } from "@/styles/";
import { spacing } from "@/theme";
import type { ReactNode } from "react";
import { ScrollView, type StyleProp, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ScreenProps {
    children: ReactNode;
    withNav?: boolean;
    contentStyle?: StyleProp<ViewStyle>;
}

export default function Screen({ children, withNav = true, contentStyle }: ScreenProps) {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            style={screenStyles.root}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
                screenStyles.content,
                {
                    paddingTop: insets.top + spacing.sm,
                    paddingBottom: withNav ? spacing.navClearance : insets.bottom + spacing.xxl,
                },
                contentStyle,
            ]}
        >
            {children}
        </ScrollView>
    );
}
