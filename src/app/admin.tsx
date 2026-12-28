import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

import Screen from "@/components/Screen";
import { useAuth } from "@/context/AuthContext";
import { authStyles as s } from "@/styles";
import { colors } from "@/theme";

// Header lengkap dan daftar bobot menyusul di Kelompok 4 dan 8
export default function Admin() {
    const { keluar } = useAuth();

    return (
        <Screen withNav={false}>
            <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                <Pressable onPress={keluar} hitSlop={12} accessibilityLabel="Logout">
                    <Feather name="log-out" size={24} color={colors.primary} />
                </Pressable>
            </View>
            <Text style={s.judul}>Kelola Bobot Pakar</Text>
        </Screen>
    );
}
