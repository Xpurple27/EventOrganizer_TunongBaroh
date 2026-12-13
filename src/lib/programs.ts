export const programs = [
  { id: "3", title: "Pengelolaan Lingkungan Praktik", category: "env-mgmt", priceRange: "Rp 35rb - 200rb", minPeople: 30, duration: "2 Hari", desc: "Implementasi langsung standar pengelolaan lingkungan sesuai kelompok usia.", image: "gallery-1", isTiered: true },
  { id: "4", title: "Penanaman Mangrove & Pesisir", category: "conservation", priceRange: "Kemitraan", minPeople: null, duration: "1 Hari", desc: "Program kerja sama khusus dengan organisasi, pemerintah, maupun swasta.", image: "mangrove-planting", isPartnership: true },
  { id: "5", title: "Penanaman 1000 Pohon", category: "conservation", priceRange: "Kemitraan", minPeople: null, duration: "Fleksibel", desc: "Inisiatif restorasi skala besar melalui kerja sama strategis.", image: "hero-nature", isPartnership: true },
  { id: "6", title: "Outdoor Leadership", category: "education", priceRange: "Rp 35rb - 200rb", minPeople: 30, duration: "3 Hari", desc: "Kolaborasi tim melalui tantangan fisik dan mental di alam terbuka.", image: "outdoor-training", isTiered: true },
  { id: "7", title: "Pengelolaan Sampah & Daur Ulang", category: "env-mgmt", priceRange: "Rp 35rb - 200rb", minPeople: 30, duration: "1 Hari", desc: "Sistem manajemen limbah hulu ke hilir berbasis praktik.", image: "nature-school", isTiered: true },
  { id: "9", title: "Program Sekolah Alam", category: "education", priceRange: "Rp 500.000", minPeople: null, duration: "1 Hari", desc: "Edukasi dini bagi generasi muda tentang kelestarian alam Aceh.", image: "nature-school" },
  { id: "10", title: "Pelatihan Budidaya Lebah", category: "env-mgmt", priceRange: "Rp 3.000.000", minPeople: null, duration: "2 Hari", desc: "Teknik budidaya lebah madu berkelanjutan untuk ekonomi warga.", image: "" },
];

export function inquiryUrl(message: string) { return "https://wa.me/6282361003219?text=" + encodeURIComponent(message); }
export function programPrice(program: (typeof programs)[number]) { return program.isPartnership ? "Kemitraan" : "Minta penawaran"; }
