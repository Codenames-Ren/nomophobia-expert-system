import { authStyles as s } from "@/styles";
import { colors } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { Modal, Text, View } from "react-native";

interface SuksesModalProps {
    tampil: boolean;
    judul: string;
    pesan: string;
}

export default function SuksesModal({ tampil, judul, pesan }: SuksesModalProps) {
    return (
        <Modal visible={tampil} transparent animationType="fade" onRequestClose={() => {}}>
            <View style={s.latarModal}>
                <View style={s.kartuSukses}>
                    <View style={s.ikonSukses}>
                        <Feather name="check" size={34} color={colors.textOnPrimary} />
                    </View>
                    <Text style={s.judulSukses}>{judul}</Text>
                    <Text style={s.pesanSukses}>{pesan}</Text>
                </View>
            </View>
        </Modal>
    );
}
