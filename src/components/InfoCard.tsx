import { Feather } from "@expo/vector-icons";
import { useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

import { infoCardStyles as s } from "@/styles";
import { colors } from "@/theme";

interface InfoCardProps {
    title: string;
    icon?: ReactNode;
    body?: string;
    dropdown?: ReactNode;
}

export default function InfoCard({ title, icon, body, dropdown }: InfoCardProps) {
    const [terbuka, setTerbuka] = useState(false);
    const bisaDibuka = dropdown !== undefined;

    const kepala = (
        <View style={s.row}>
            {icon ? <View style={s.icon}>{icon}</View> : null}
            <View style={s.teks}>
                <Text style={s.title}>{title}</Text>
                {body ? <Text style={s.body}>{body}</Text> : null}
            </View>
            {bisaDibuka && <Feather name={terbuka ? "chevron-up" : "chevron-down"} size={22} color={colors.primary} />}
        </View>
    );

    return (
        <View style={s.card}>
            {bisaDibuka ? (
                <Pressable
                    onPress={() => setTerbuka(v => !v)}
                    accessibilityRole="button"
                    accessibilityState={{ expanded: terbuka }}
                >
                    {kepala}
                </Pressable>
            ) : (
                kepala
            )}

            {bisaDibuka && terbuka && <View style={s.dropdown}>{dropdown}</View>}
        </View>
    );
}
