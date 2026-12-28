import type { AuthError, Session } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { supabase } from "@/lib/supabase";
import type { Pengguna } from "@/lib/types";

interface ProfilBaru {
    nama_lengkap: string;
    tanggal_lahir: string;
}

interface AuthValue {
    session: Session | null;
    pengguna: Pengguna | null;
    memuat: boolean;
    transisi: boolean;
    error: string | null;
    masuk: (email: string, sandi: string) => Promise<AuthError | null>;
    daftar: (email: string, sandi: string, profil: ProfilBaru) => Promise<AuthError | null>;
    keluar: () => Promise<void>;
    perbaruiPengguna: (p: Pengguna) => void;
}

const LAMA_TRANSISI_MS = 1200;

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [session, setSession] = useState<Session | null | undefined>(undefined);
    const [pengguna, setPengguna] = useState<Pengguna | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [transisi, setTransisi] = useState(false);
    const mendaftar = useRef(false);
    const idUser = session?.user.id;

    useEffect(() => {
        const { data } = supabase.auth.onAuthStateChange((_event, s) => {
            if (!mendaftar.current) setSession(s);
        });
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

    useEffect(() => {
        if (!transisi) return;
        const t = setTimeout(() => setTransisi(false), LAMA_TRANSISI_MS);
        return () => clearTimeout(t);
    }, [transisi]);

    async function masuk(email: string, sandi: string) {
        const { error } = await supabase.auth.signInWithPassword({ email, password: sandi });
        if (!error) setTransisi(true);
        return error;
    }

    async function daftar(email: string, sandi: string, profilBaru: ProfilBaru) {
        mendaftar.current = true;
        try {
            const { error } = await supabase.auth.signUp({ email, password: sandi, options: { data: profilBaru } });
            if (error) return error;
            await keluar();
            return null;
        } finally {
            mendaftar.current = false;
        }
    }

    async function keluar() {
        const { error } = await supabase.auth.signOut({ scope: "local" });
        if (error) throw error;
    }

    const profil = pengguna && pengguna.id === idUser ? pengguna : null;
    const memuat = session === undefined || (!!session && !profil && !error);

    return (
        <AuthContext.Provider
            value={{
                session: session ?? null,
                pengguna: profil,
                memuat,
                transisi,
                error,
                masuk,
                daftar,
                keluar,
                perbaruiPengguna: setPengguna,
            }}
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
