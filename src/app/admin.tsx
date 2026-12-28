import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

import Screen from "@/components/Screen";
import { useAuth } from "@/context/AuthContext";
import { authStyles as s } from "@/styles";
import { colors } from "@/theme";

export default function Admin() {
    const { pengguna, keluar } = useAuth();
    const inisial = pengguna?.nama_lengkap.trim().charAt(0).toUpperCase() || "A";

    return (
        <Screen withNav={false}>
            <View style={s.headerAdmin}>
                <View style={s.avatar}>
                    <Text style={s.inisial}>{inisial}</Text>
                </View>
                <Text style={s.sapaan}>Selamat datang Admin</Text>
                <Pressable onPress={keluar} hitSlop={12} accessibilityLabel="Logout">
                    <Feather name="log-out" size={24} color={colors.primary} />
                </Pressable>
            </View>
            <Text style={s.sapaan}>Kelola Bobot Pakar</Text>
        </Screen>
    );
}
