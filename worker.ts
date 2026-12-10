export type SicaklikDurumu = "Riskli" | "Normal";

export function kontrol(sicaklik: number): SicaklikDurumu {
  if (sicaklik > 8) {
    return "Riskli";
  }
  return "Normal";
}

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const deger: string | null = url.searchParams.get("sicaklik");

    if (
      deger === null ||
      deger.trim() === "" ||
      !Number.isFinite(Number(deger))
    ) {
      return new Response("Gecerli sicaklik giriniz", {
        status: 400,
      });
    }

    const sicaklik: number = Number(deger);
    const sonuc: SicaklikDurumu = kontrol(sicaklik);

    console.log("Sicaklik:", sicaklik, "Sonuc:", sonuc);
    return new Response(`Sonuc: ${sonuc}`);
  },
};
