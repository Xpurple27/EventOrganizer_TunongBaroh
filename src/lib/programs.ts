export const programs = [
  { id: "3", title: "Pengelolaan Lingkungan Praktik", category: "env-mgmt", priceRange: "Rp 35rb - 200rb", minPeople: 30, duration: "2 Hari", desc: "Kenali prinsip pengelolaan lingkungan melalui diskusi, praktik kelompok, dan rencana aksi sesuai jenjang peserta.", image: "gallery-1", isTiered: true },
  { id: "4", title: "Penanaman Mangrove & Pesisir", category: "conservation", priceRange: "Kemitraan", minPeople: null, duration: "1 Hari", desc: "Rancang aksi pesisir berdasarkan tujuan mitra, kesesuaian bibit, kondisi lokasi, dan rencana pemeliharaan.", image: "mangrove-planting", isPartnership: true },
  { id: "5", title: "Penanaman 1000 Pohon", category: "conservation", priceRange: "Kemitraan", minPeople: null, duration: "Fleksibel", desc: "Konsep kemitraan restorasi dengan target, lokasi, dan kebutuhan pemeliharaan yang disepakati bersama.", image: "hero-nature", isPartnership: true },
  { id: "6", title: "Outdoor Leadership", category: "education", priceRange: "Rp 35rb - 200rb", minPeople: 30, duration: "3 Hari", desc: "Latih komunikasi, kepemimpinan, dan kolaborasi melalui tantangan kelompok serta refleksi sesuai usia peserta.", image: "outdoor-training", isTiered: true },
  { id: "7", title: "Pengelolaan Sampah & Daur Ulang", category: "env-mgmt", priceRange: "Rp 35rb - 200rb", minPeople: 30, duration: "1 Hari", desc: "Pelajari pemilahan sampah, praktik daur ulang, dan kebiasaan pengelolaan lingkungan yang dapat diterapkan sehari-hari.", image: "nature-school", isTiered: true },
  { id: "9", title: "Program Sekolah Alam", category: "education", priceRange: "Rp 500.000", minPeople: null, duration: "1 Hari", desc: "Ajak siswa mengenal alam melalui observasi, praktik sederhana, dan kegiatan kreatif sesuai jenjang.", image: "nature-school" },
  { id: "10", title: "Pelatihan Budidaya Lebah", category: "env-mgmt", priceRange: "Rp 3.000.000", minPeople: null, duration: "2 Hari", desc: "Kenali dasar budidaya lebah, kebutuhan alat, dan pertimbangan keselamatan untuk kelompok masyarakat atau usaha.", image: "" },
];

export function inquiryUrl(message: string) { return "https://wa.me/6282361003219?text=" + encodeURIComponent(message); }
export function programPrice(program: (typeof programs)[number]) { return program.isPartnership ? "Kemitraan" : "Minta penawaran"; }
