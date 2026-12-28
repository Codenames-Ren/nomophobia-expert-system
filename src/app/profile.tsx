import PrimaryButton from "@/components/PrimaryButton";
import Screen from "@/components/Screen";
import ScreenHeader from "@/components/ScreenHeader";
import { useAuth } from "@/context/AuthContext";

// Isi profil menyusul di Kelompok 5
export default function Profile() {
    const { keluar } = useAuth();

    return (
        <Screen>
            <ScreenHeader title="Profile" />
            <PrimaryButton variant="outline" label="Logout" icon="log-out" onPress={keluar} />
        </Screen>
    );
}
