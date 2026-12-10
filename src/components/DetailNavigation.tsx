import { detailNavigationStyles } from "@/styles";
import { colors } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { router, usePathname } from "expo-router";
import { Pressable, View } from "react-native";

const menus = [
    {
        icon: "home",
        route: "/",
    },
    {
        icon: "clipboard",
        route: "/kuesioner",
    },
    {
        icon: "clock",
        route: "/riwayat",
        alias: ["/hasil"],
    },
    {
        icon: "info",
        route: "/info",
    },
] as const;

export default function DetailNavigation() {
    const pathname = usePathname();

    function navigate(route: string) {
        router.navigate(route as never);
    }

    function aktif(route: string, alias: readonly string[] = []) {
        return [route, ...alias].some(r => pathname === r);
    }

    return (
        <View style={detailNavigationStyles.container}>
            {menus.map(item => {
                const isActive = aktif(item.route, "alias" in item ? item.alias : undefined);

                return (
                    <Pressable
                        key={item.route}
                        style={detailNavigationStyles.item}
                        onPress={() => navigate(item.route)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: isActive }}
                    >
                        <Feather
                            name={item.icon}
                            size={22}
                            color={isActive ? colors.primary : colors.caption}
                            style={detailNavigationStyles.icon}
                        />
                        {isActive && <View style={detailNavigationStyles.indicator} />}
                    </Pressable>
                );
            })}
        </View>
    );
}
