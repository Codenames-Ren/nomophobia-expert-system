import { hitungPenilaian } from "./penilaian";
import { supabase } from "./supabase";
import type { BobotCf, Dimensi, HasilLengkap, Item, JawabanInput, Referensi, RuleSugeno } from "./types";

export async function fetchReferensi(): Promise<Referensi> {
    const [d, i, b, r] = await Promise.all([
        supabase.from("dimensi").select("*").order("id_dimensi"),
        supabase.from("item").select("*").order("id_item"),
        supabase.from("bobot_cf").select("*").order("id_item"),
        supabase.from("rule_sugeno").select("*").order("id_rule"),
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

export async function simpanPengisian(nama: string, jawaban: Record<number, number>): Promise<number> {
    const ref = await fetchReferensi();

    const input: JawabanInput[] = ref.items.map(it => {
        const nilai = jawaban[it.id_item];
        if (nilai === undefined) throw new Error(`Item ${it.id_item} belum dijawab`);
        return { id_item: it.id_item, nilai };
    });

    const hasil = hitungPenilaian(input, ref);

    const { data: resp, error: e1 } = await supabase
        .from("responden")
        .insert({ nama: nama.trim() })
        .select("id_responden")
        .single();

    if (e1) throw e1;
    const idResponden = resp.id_responden as number;
    const { error: e2 } = await supabase.from("jawaban").insert(input.map(j => ({ ...j, id_responden: idResponden })));

    if (e2) throw e2;

    const { error: e3 } = await supabase.from("hasil").insert({ ...hasil, id_responden: idResponden });

    if (e3) throw e3;

    return idResponden;
}

export async function fetchHasil(idResponden?: number): Promise<HasilLengkap | null> {
    const dasar = supabase.from("hasil").select("*, responden(nama, waktu_isi)");

    const { data, error } =
        idResponden !== undefined
            ? await dasar.eq("id_responden", idResponden).maybeSingle()
            : await dasar.order("waktu_hitung", { ascending: false }).limit(1).maybeSingle();

    if (error) throw error;
    return (data as unknown as HasilLengkap) ?? null;
}

export async function fetchRiwayat(limit?: number): Promise<HasilLengkap[]> {
    let q = supabase.from("hasil").select("*, responden(nama, waktu_isi)").order("waktu_hitung", { ascending: false });

    if (limit) q = q.limit(limit);

    const { data, error } = await q;
    if (error) throw error;

    return data as unknown as HasilLengkap[];
}
