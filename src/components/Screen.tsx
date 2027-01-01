import { screenStyles } from "@/styles/";
import { spacing } from "@/theme";
import type { ComponentRef, ReactNode, Ref } from "react";
import { ScrollView, type StyleProp, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ScreenProps {
    children: ReactNode;
    withNav?: boolean;
    contentStyle?: StyleProp<ViewStyle>;
    scrollRef?: Ref<ComponentRef<typeof ScrollView>>;
}

export default function Screen({ children, withNav = true, contentStyle, scrollRef }: ScreenProps) {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            style={screenStyles.root}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            ref={scrollRef}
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
