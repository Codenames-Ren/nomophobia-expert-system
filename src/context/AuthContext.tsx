import type { Session } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { supabase } from "@/lib/supabase";
import type { Pengguna } from "@/lib/types";

interface AuthValue {
    session: Session | null;
    pengguna: Pengguna | null;
    memuat: boolean;
    error: string | null;
    perbaruiPengguna: (p: Pengguna) => void;
    keluar: () => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    // undefined = session belum selesai dibaca
    const [session, setSession] = useState<Session | null | undefined>(undefined);
    const [pengguna, setPengguna] = useState<Pengguna | null>(null);
    const [error, setError] = useState<string | null>(null);
    const idUser = session?.user.id;

    useEffect(() => {
        const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
        return () => data.subscription.unsubscribe();
    }, []);

    useEffect(() => {
        setError(null);
        if (!idUser) {
            setPengguna(null);
            return;
        }
        let aktif = true;
        supabase
            .from("pengguna")
            .select("*")
            .eq("id", idUser)
            .single()
            .then(({ data, error }) => {
                if (!aktif) return;
                if (error) setError("Data akun belum bisa dimuat.");
                else setPengguna(data as Pengguna);
            });
        return () => {
            aktif = false;
        };
    }, [idUser]);

    async function keluar() {
        const { error } = await supabase.auth.signOut({ scope: "local" });
        if (error) throw error;
    }

    const profil = pengguna && pengguna.id === idUser ? pengguna : null;
    const memuat = session === undefined || (!!session && !profil && !error);

    return (
        <AuthContext.Provider
            value={{ session: session ?? null, pengguna: profil, memuat, error, keluar, perbaruiPengguna: setPengguna }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthValue {
    const v = useContext(AuthContext);
    if (!v) throw new Error("useAuth harus di dalam AuthProvider");
    return v;
}
