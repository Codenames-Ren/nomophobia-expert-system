import { hitungPenilaian } from "./penilaian";
import { supabase } from "./supabase";
import type {
    BobotCf,
    BobotPakar,
    DetailJawaban,
    Dimensi,
    HasilLengkap,
    Item,
    JawabanInput,
    Referensi,
    RuleSugeno,
} from "./types";

async function idPenggunaAktif(): Promise<string> {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (!data.session) throw new Error("Sesi berakhir. Silakan login kembali.");
    return data.session.user.id;
}

export async function fetchReferensi(): Promise<Referensi> {
    const [d, i, b, r] = await Promise.all([
        supabase.from("dimensi").select("*").order("id_dimensi"),
        supabase.from("item").select("*").order("id_item"),
        supabase.from("bobot_cf").select("*").order("id_item"),
        supabase.from("rule_sugeno").select("*, detail_rule_sugeno(*)").order("id_rule"),
    ]);
    if (d.error) throw d.error;
    if (i.error) throw i.error;
    if (b.error) throw b.error;
    if (r.error) throw r.error;

    return {
        dimensi: d.data as Dimensi[],
        items: i.data as Item[],
        bobot: b.data as BobotCf[],
        rules: r.data as RuleSugeno[],
    };
}

export async function simpanPengisian(jawaban: Record<number, number>): Promise<number> {
    const idPengguna = await idPenggunaAktif();
    const ref = await fetchReferensi();

    const input: JawabanInput[] = ref.items.map(it => {
        const nilai = jawaban[it.id_item];
        if (nilai === undefined) throw new Error(`Item ${it.id_item} belum dijawab`);
        return { id_item: it.id_item, nilai };
    });

    const { cf, sugeno } = hitungPenilaian(input, ref);

    const { data: riwayat, error } = await supabase
        .from("riwayat_pengisian")
        .insert({ id_pengguna: idPengguna })
        .select("id_riwayat")
        .single();
    if (error) throw error;
    const id = riwayat.id_riwayat as number;

    try {
        const j = await supabase.from("jawaban_responden").insert(input.map(x => ({ ...x, id_riwayat: id })));
        if (j.error) throw j.error;
        const c = await supabase.from("hasil_cf").insert({ ...cf, id_riwayat: id });
        if (c.error) throw c.error;
        const s = await supabase.from("hasil_sugeno").insert({ ...sugeno, id_riwayat: id });
        if (s.error) throw s.error;
    } catch (e) {
        await supabase.from("riwayat_pengisian").delete().eq("id_riwayat", id);
        throw e;
    }

    return id;
}

const KOLOM_HASIL = "*, hasil_cf!inner(*), hasil_sugeno!inner(*), pengguna!inner(nama_lengkap)";

export async function fetchRiwayat(limit?: number): Promise<HasilLengkap[]> {
    const idPengguna = await idPenggunaAktif();
    let q = supabase
        .from("riwayat_pengisian")
        .select(KOLOM_HASIL)
        .eq("id_pengguna", idPengguna)
        .order("waktu_pengisian", { ascending: false });

    if (limit) q = q.limit(limit);

    const { data, error } = await q;
    if (error) throw error;
    return data as unknown as HasilLengkap[];
}

export async function fetchHasil(idRiwayat?: number): Promise<HasilLengkap | null> {
    const idPengguna = await idPenggunaAktif();
    const dasar = supabase.from("riwayat_pengisian").select(KOLOM_HASIL).eq("id_pengguna", idPengguna);

    const { data, error } =
        idRiwayat !== undefined
            ? await dasar.eq("id_riwayat", idRiwayat).maybeSingle()
            : await dasar.order("waktu_pengisian", { ascending: false }).limit(1).maybeSingle();

    if (error) throw error;
    return data as unknown as HasilLengkap | null;
}

export async function fetchDetailJawaban(idRiwayat: number): Promise<DetailJawaban[]> {
    const idPengguna = await idPenggunaAktif();
    const { data, error } = await supabase
        .from("jawaban_responden")
        .select("*, item(id_dimensi, teks_indonesia), riwayat_pengisian!inner(id_pengguna)")
        .eq("id_riwayat", idRiwayat)
        .eq("riwayat_pengisian.id_pengguna", idPengguna)
        .order("id_item");

    if (error) throw error;
    return data as unknown as DetailJawaban[];
}

export async function fetchBobot(): Promise<BobotPakar[]> {
    const { data, error } = await supabase
        .from("bobot_cf")
        .select("*, item(id_dimensi, teks_indonesia, dimensi(nama_dimensi))")
        .order("id_item");

    if (error) throw error;
    return data as unknown as BobotPakar[];
}

export async function ubahBobot(idBobot: number, cfPakar: number): Promise<void> {
    if (!Number.isFinite(cfPakar) || cfPakar < 0 || cfPakar > 1) {
        throw new Error("Bobot pakar harus di antara 0 dan 1");
    }

    const { error } = await supabase
        .from("bobot_cf")
        .update({ cf_pakar: cfPakar })
        .eq("id_bobot_cf", idBobot)
        .select("id_bobot_cf")
        .single();

    if (error) throw error;
}
