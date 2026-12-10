import { createClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto";

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? "https://YOUR-PROJECT.supabase.co";
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? "YOUR_SUPABASE_ANON_KEY";

const BATAS_BACA_MS = 8000;
const BATAS_TULIS_MS = 15000;

async function sekali(input: RequestInfo | URL, init: RequestInit | undefined, batas: number): Promise<Response> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), batas);

    const dariLuar = init?.signal;
    if (dariLuar) {
        if (dariLuar.aborted) controller.abort();
        else dariLuar.addEventListener("abort", () => controller.abort());
    }

    try {
        return await fetch(input, { ...init, signal: controller.signal });
    } catch (e) {
        if (controller.signal.aborted && !dariLuar?.aborted) {
            throw new Error("Server tidak merespons. Periksa koneksi internet.");
        }
        throw e;
    } finally {
        clearTimeout(timer);
    }
}

function fetchTangguh(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    const method = (init?.method ?? "GET").toUpperCase();
    if (method !== "GET" && method !== "HEAD") {
        return sekali(input, init, BATAS_TULIS_MS);
    }
    return sekali(input, init, BATAS_BACA_MS).catch(() => sekali(input, init, BATAS_BACA_MS));
}

// Tanpa login: sesi auth tidak dipakai.
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: { fetch: fetchTangguh },
    auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
    },
});
