const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

// hasilnya : 2 Des 2026 21:45
export function formatWaktu(iso: string): string {
    const d = new Date(iso);
    const jam = String(d.getHours()).padStart(2, "0");
    const menit = String(d.getMinutes()).padStart(2, "0");
    return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()} • ${jam}:${menit}`;
}
