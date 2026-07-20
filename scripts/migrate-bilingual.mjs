/**
 * One-off migration: convert the French single-language content imported from
 * the original MountainSnap project into bilingual { en, id } locale objects.
 *
 * Translation source: the French copy from project bol319qw (2026-07-20).
 * Run: node scripts/migrate-bilingual.mjs
 */
import { createClient } from "next-sanity";
import { readFileSync } from "node:fs";

// Minimal .env.local loader
const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n")
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()])
);

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-05-08",
  token: env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

if (env.NEXT_PUBLIC_SANITY_PROJECT_ID !== "7zd1a0f0") {
  console.error(`Refusing to run: expected project 7zd1a0f0, got ${env.NEXT_PUBLIC_SANITY_PROJECT_ID}`);
  process.exit(1);
}

const L = (en, id) => ({ en, id });

const homePatch = {
  heroTagline: L(
    "Snap, share, understand: your photographs reveal how mountains change and expose hidden risks — from the Mercantour National Park to Mount Agung.",
    "Snap, share, understand: foto-foto Anda mengungkap bagaimana pegunungan berubah dan menyingkap risiko tersembunyi — dari Taman Nasional Mercantour hingga Gunung Agung."
  ),
  heroCtaPrimary: L("View the stations", "Lihat stasiun"),
  heroCtaSecondary: L("Discover the project", "Kenali proyek ini"),
  projectTitle: L(
    "MountainSnap, a citizen-science project at the heart of research on natural hazards and landscapes.",
    "MountainSnap, proyek sains warga yang berada di jantung penelitian tentang bahaya alam dan bentang alam."
  ),
  projectBody: L(
    `MountainSnap is a citizen-science project inspired by CoastSnap, designed to better understand how mountain environments evolve and how natural hazards develop over time.

On one hand, it scientifically documents landscape transformations through standardised observations collected directly by visitors. By photographing the same points at different moments, participants help build detailed time series that track erosion, sediment deposits, slope instability and seasonal variations.

On the other hand, MountainSnap raises awareness in the field by actively engaging hikers and local communities. By observing and documenting real environments, everyone develops a finer understanding of natural processes and the risks associated with them.`,
    `MountainSnap adalah proyek sains warga yang terinspirasi oleh CoastSnap, dirancang untuk lebih memahami bagaimana lingkungan pegunungan berevolusi dan bagaimana bahaya alam berkembang dari waktu ke waktu.

Di satu sisi, proyek ini mendokumentasikan transformasi bentang alam secara ilmiah melalui pengamatan terstandar yang dikumpulkan langsung oleh para pengunjung. Dengan memotret titik yang sama pada waktu yang berbeda, para peserta membantu membangun rangkaian data waktu yang terperinci untuk memantau erosi, endapan sedimen, ketidakstabilan lereng, dan variasi musiman.

Di sisi lain, MountainSnap meningkatkan kesadaran di lapangan dengan melibatkan para pendaki dan masyarakat setempat secara aktif. Dengan mengamati dan mendokumentasikan lingkungan nyata, setiap orang mengembangkan pemahaman yang lebih mendalam tentang proses alam dan risiko yang menyertainya.`
  ),
  howItWorksSteps: [
    {
      _key: "step1",
      number: "1",
      title: L("OBSERVE", "OBSERVE"),
      body: L(
        "Explore mountain landscapes and deepen your understanding of geomorphological processes and natural hazards.",
        "Jelajahi bentang alam pegunungan dan perdalam pemahaman Anda tentang proses geomorfologi dan bahaya alam."
      ),
    },
    {
      _key: "step2",
      number: "2",
      title: L("SNAP", "SNAP"),
      body: L(
        "Place your phone on the dedicated cradle to capture exactly the same framing on every visit.",
        "Letakkan ponsel Anda pada dudukan yang tersedia untuk menangkap bingkai yang persis sama pada setiap kunjungan."
      ),
    },
    {
      _key: "step3",
      number: "3",
      title: L("SHARE !", "SHARE !"),
      body: L(
        "Upload the photograph to the platform, contribute to the community and stay informed about how the landscape is changing.",
        "Unggah foto ke platform, berkontribusilah kepada komunitas, dan tetap dapatkan informasi tentang perubahan bentang alam."
      ),
    },
  ],
  agungTitle: L("Mount Agung — Bali", "Gunung Agung — Bali"),
  agungBody: L(
    "The programme will soon extend to the slopes of Mount Agung, an active volcano in Bali. New stations will be installed in collaboration with local communities to document volcanic hazards and landscape transformations.",
    "Program ini akan segera diperluas ke lereng Gunung Agung, gunung berapi aktif di Bali. Stasiun-stasiun baru akan dipasang bekerja sama dengan masyarakat setempat untuk mendokumentasikan bahaya vulkanik dan transformasi bentang alam."
  ),
  agungStatus: L("Stations coming soon", "Stasiun segera hadir"),
};

const settingsPatch = {
  siteDescription: L(
    "Participatory research into the evolution of mountain landscapes and their associated natural hazards — from the Mercantour to Mount Agung.",
    "Penelitian partisipatif tentang evolusi bentang alam pegunungan dan bahaya alam terkait — dari Mercantour hingga Gunung Agung."
  ),
  navLinks: [
    { _key: "nav1", href: "/#mercantour", label: L("Mercantour", "Mercantour") },
    { _key: "nav2", href: "/#agung", label: L("Agung", "Agung") },
    { _key: "nav3", href: "/#resources", label: L("Resources", "Sumber Daya") },
  ],
  footerScienceTitle: L("Scientific framework", "Kerangka ilmiah"),
  footerOpenDataTitle: L("Open data", "Data terbuka"),
  footerOpenDataText: L(
    "Submitted photographs are public and downloadable, in the spirit of citizen science.",
    "Foto yang diunggah bersifat publik dan dapat diunduh, sesuai dengan semangat sains warga."
  ),
  footerTagline: L(
    "Mercantour, Alpes-Maritimes · Mount Agung, Bali",
    "Mercantour, Alpes-Maritimes · Gunung Agung, Bali"
  ),
  contactRole: L("scientific coordinator", "koordinator ilmiah"),
};

const dry = process.argv.includes("--dry-run");

async function main() {
  if (dry) {
    console.log(JSON.stringify({ homePatch, settingsPatch }, null, 2));
    return;
  }
  await client.patch("homePage").set(homePatch).commit();
  console.log("✔ homePage migrated to { en, id }");
  await client.patch("siteSettings").set(settingsPatch).commit();
  console.log("✔ siteSettings migrated to { en, id }");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
