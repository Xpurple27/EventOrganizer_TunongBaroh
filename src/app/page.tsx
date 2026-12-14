import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ProgramImageLabel } from "@/components/ui/program-image-label";
import { ArrowRight, Users, School, Trees, ClipboardCheck, ShieldCheck, Building2, MessageCircle } from "lucide-react";
import { inquiryUrl } from "@/lib/programs";

const featured = [
  {id:"6",title:"Outdoor Leadership",audience:"Sekolah · OSIS · Pramuka · Instansi",desc:"Latih komunikasi, kepemimpinan, dan kerja sama melalui tantangan kelompok serta refleksi.",image:"/outbound/outbound1.png",duration:"Acuan 3 hari"},
  {id:"9",title:"Sekolah Alam",audience:"Siswa dan guru pendamping",desc:"Kenalkan lingkungan melalui observasi, praktik sederhana, dan aktivitas kreatif sesuai jenjang peserta.",image:"/outbound/penyemaianbibit.png",duration:"Acuan 1 hari"},
  {id:"4",title:"Kemitraan Mangrove",audience:"Sekolah · Komunitas · Perusahaan",desc:"Rancang aksi pesisir dengan mempertimbangkan kesesuaian lokasi, bibit, dan rencana pemeliharaan.",image:"/outbound/penanamanmangrove.png",duration:"Acuan 1 hari"}
];
const audiences=[
  {icon:School,title:"Sekolah & organisasi siswa",desc:"Kegiatan pengembangan karakter, OSIS, Pramuka, dan pembelajaran luar kelas.",href:"/programs?category=education",cta:"Paket pendidikan"},
  {icon:Building2,title:"Instansi & perusahaan",desc:"Rancang kegiatan penguatan kolaborasi, komunikasi, dan kapasitas tim.",href:"/programs/6",cta:"Lihat Outdoor Leadership"},
  {icon:Trees,title:"Komunitas & mitra lingkungan",desc:"Diskusikan program pendidikan lingkungan dan restorasi pesisir.",href:"/impact",cta:"Jelajahi kemitraan"}
];
const schoolServices = [
  {
    "id": "ldk-osis-pramuka",
    "title": "LDK OSIS & Pramuka",
    "desc": "Latihan kepemimpinan, pembagian peran, dan penyusunan rencana kerja pengurus."
  },
  {
    "id": "pemateri-mpls",
    "title": "Pemateri & Fasilitator MPLS",
    "desc": "Sesi interaktif untuk membantu murid baru saling mengenal dan mulai bekerja sama."
  },
  {
    "id": "6",
    "title": "Outbound & Kerja Tim",
    "desc": "Tantangan kelompok dan refleksi; kegiatan dapat dirancang di area sekolah atau di lokasi luar."
  }
];
const faq=[
 ["Apakah bisa mengundang pemateri untuk satu sesi saja?","Bisa. Tim dapat mengisi satu sesi MPLS atau LDK, atau membantu merancang rangkaian LDK dan outbound bersama sekolah."],
 ["Apakah program bisa disesuaikan dengan usia siswa?","Ya, kebutuhan jenjang, kemampuan peserta, dan tujuan pendidikan dibahas saat konsultasi sebelum aktivitas disepakati."],
 ["Berapa biaya kegiatan?","Penawaran dirinci berdasarkan jumlah peserta, durasi, lokasi, fasilitas, dan kebutuhan keselamatan. Hubungi tim untuk memperoleh rincian sesuai kegiatan Anda."],
 ["Apakah sekolah harus menentukan tanggal terlebih dahulu?","Tidak. Anda dapat meminta penawaran dengan perkiraan bulan atau tanpa tanggal pasti."],
 ["Bagaimana jika hujan atau lokasi tidak aman?","Alternatif aktivitas, lokasi, penjadwalan ulang, dan ketentuan pembatalan perlu disepakati sebelum kegiatan dikonfirmasi."],
 ["Apakah foto di website merupakan dokumentasi kegiatan klien?","Visual program digunakan untuk menggambarkan konsep aktivitas, termasuk ilustrasi yang dibuat dengan AI. Rekam jejak anggota tim disajikan terpisah pada halaman Profil."]
];
export default function Home(){return <div className="min-h-screen flex flex-col"><Navbar/><main className="flex-1">
<section className="relative min-h-[530px] md:min-h-[650px] flex items-center justify-center py-16 overflow-hidden">
<Image src="/outbound/lanskap seulawah.png" alt="Ilustrasi lanskap alam" fill sizes="100vw" priority className="object-cover"/>
<div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/65 to-black/70"/>
<div className="relative z-10 w-full max-w-5xl px-5 text-white text-center">
<p className="text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-white/90 mb-5">Tunong Baroh · Outdoor Management</p>
<h1 className="font-headline text-3xl sm:text-5xl md:text-6xl font-bold leading-tight mb-5">Outbound dan Pelatihan Berbasis Alam untuk Sekolah & Instansi di Aceh</h1>
<p className="text-base md:text-xl max-w-2xl mx-auto mb-8 text-white/90">Butuh pemateri MPLS, fasilitator LDK, atau tim outbound? Kami bisa mengisi satu sesi atau membantu menyusun rangkaian LDK dan outbound.</p>
<div className="flex flex-col sm:flex-row gap-3 justify-center"><Button asChild size="lg" className="rounded-full h-12 px-6 font-bold"><Link href="#layanan-sekolah">Lihat Paket Sekolah</Link></Button><Button asChild size="lg" variant="outline" className="rounded-full h-12 px-6 bg-white/10 text-white border-white/70 hover:bg-white hover:text-primary"><Link href="/booking">Minta Penawaran</Link></Button></div>
<p className="mt-6 text-sm italic text-white/85">Mengubah Hidup Melalui Alam</p>
</div><ProgramImageLabel landscape/></section>
<section id="layanan-sekolah" aria-labelledby="judul-layanan-sekolah" className="scroll-mt-28 max-w-7xl mx-auto px-4 md:px-8 pt-12 md:pt-20">
  <h2 id="judul-layanan-sekolah" className="font-headline text-3xl md:text-4xl font-bold text-primary mb-3">Layanan untuk Sekolah</h2>
  <p className="text-muted-foreground max-w-2xl mb-8">Acara sudah disusun panitia? Undang tim Tunong Baroh sebagai pemateri atau fasilitator satu sesi. Jika perlu, kami juga bisa membantu merancang rangkaian kegiatannya.</p>
  <div className="grid gap-4 md:grid-cols-3">
    {schoolServices.map(service => <article key={service.id} className="flex flex-col gap-3 rounded-2xl border bg-white p-6">
      <h3 className="text-xl font-bold text-primary">{service.title}</h3>
      <p className="flex-1 text-muted-foreground">{service.desc}</p>
      <Link href={"/programs/" + service.id} className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary">
        Lihat {service.title} <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
      </Link>
    </article>)}
  </div>
</section>
<section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20"><h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-3">Pengalaman belajar untuk setiap kelompok</h2><p className="text-muted-foreground max-w-2xl mb-8">Pilih tujuan kegiatan Anda. Kami mendiskusikan bentuk program yang sesuai dengan kebutuhan dan kondisi peserta.</p><div className="grid md:grid-cols-3 gap-4">{audiences.map(a=><article key={a.title} className="rounded-2xl border bg-white p-6 flex flex-col gap-3"><a.icon className="h-8 w-8 text-primary"/><h3 className="text-xl font-bold">{a.title}</h3><p className="text-muted-foreground flex-1">{a.desc}</p><Link href={a.href} className="font-semibold text-primary inline-flex gap-2 items-center">{a.cta}<ArrowRight className="h-4 w-4 shrink-0"/></Link></article>)}</div></section>
<section className="bg-secondary/30 py-12 md:py-20"><div className="max-w-7xl mx-auto px-4 md:px-8"><div className="flex flex-wrap items-end justify-between gap-4 mb-8"><div><h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-3">Program Unggulan</h2><p className="text-muted-foreground">Tiga pilihan untuk memulai diskusi kegiatan Anda.</p></div><Link href="/programs" className="text-primary font-bold inline-flex gap-2 items-center">Lihat Semua Program <ArrowRight className="h-4 w-4"/></Link></div><div className="grid md:grid-cols-3 gap-6">{featured.map(p=><article key={p.id} className="rounded-3xl overflow-hidden bg-white shadow-sm border flex flex-col"><div className="relative aspect-[16/10]"><Image src={p.image} alt={"Ilustrasi "+p.title} fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover"/><ProgramImageLabel/></div><div className="p-6 flex flex-col gap-3 flex-1"><p className="text-xs font-semibold text-primary">{p.audience}</p><h3 className="font-headline text-2xl font-bold">{p.title}</h3><p className="text-sm font-medium">{p.duration}</p><p className="text-muted-foreground flex-1">{p.desc}</p><Button asChild variant="outline" className="w-full rounded-xl"><Link href={"/programs/"+p.id}>Lihat Detail Program</Link></Button></div></article>)}</div></div></section>
<section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20"><h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-3">Kegiatan yang dirancang dengan tujuan</h2><p className="text-muted-foreground mb-8 max-w-2xl">Bukan sekadar bermain di alam. Rencana kegiatan dibahas bersama agar aktivitas relevan dengan kebutuhan peserta.</p><div className="grid md:grid-cols-3 gap-5">{[{icon:Users,title:"Sesuai kebutuhan peserta",desc:"Tujuan, jenjang, kemampuan, dan anggaran menjadi bahan diskusi awal."},{icon:ClipboardCheck,title:"Penawaran yang jelas",desc:"Rundown, durasi, fasilitas, dan rincian biaya disepakati sebelum konfirmasi."},{icon:ShieldCheck,title:"Perencanaan keselamatan",desc:"Risiko lokasi, pendampingan, kesiapan peserta, dan opsi cuaca buruk dibahas sebelum kegiatan."}].map(x=><article key={x.title} className="p-5 border-l-2 border-primary bg-primary/5 rounded-r-2xl"><x.icon className="h-7 w-7 text-primary mb-3"/><h3 className="text-lg font-bold mb-2">{x.title}</h3><p className="text-muted-foreground">{x.desc}</p></article>)}</div></section>
<section className="bg-primary/5 py-12 md:py-16"><div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-6 items-center"><div><h2 className="font-headline text-3xl font-bold text-primary mb-4">Kenali tim dan gambaran aktivitas</h2><p className="text-muted-foreground mb-5">Tunong Baroh berfokus pada pembelajaran berbasis pengalaman dan pendidikan lingkungan. Kenali peran tim serta riwayat pengalaman anggotanya, dan lihat konsep aktivitas untuk merencanakan kegiatan Anda.</p><div className="flex flex-wrap gap-3"><Button asChild className="rounded-xl"><Link href="/profile">Kenali Tim Kami</Link></Button><Button asChild variant="outline" className="rounded-xl"><Link href="/gallery">Gambaran Aktivitas</Link></Button></div></div><div className="bg-white rounded-2xl border p-6"><p className="font-bold text-primary mb-3">Bahan diskusi untuk sekolah</p><p className="text-muted-foreground">Siapkan tujuan kegiatan, perkiraan jumlah peserta, jenjang, waktu, dan anggaran bila tersedia. Informasi tersebut membantu tim menyusun penawaran untuk dibahas dengan guru dan pimpinan sekolah.</p></div></div></section>
<section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20"><h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-8">Dari konsultasi hingga evaluasi</h2><ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">{[{t:"Konsultasi",d:"Bahas kebutuhan dan tujuan."},{t:"Rancangan",d:"Diskusikan aktivitas dan lokasi."},{t:"Penawaran",d:"Sepakati rincian biaya dan jadwal."},{t:"Pelaksanaan",d:"Jalankan kegiatan yang disepakati."},{t:"Evaluasi",d:"Lakukan refleksi sesuai tujuan."}].map((x,i)=><li key={x.t} className="rounded-2xl bg-white border p-5"><p className="text-primary font-bold mb-3">0{i+1}</p><h3 className="font-bold">{x.t}</h3><p className="text-muted-foreground text-sm mt-2">{x.d}</p></li>)}</ol></section>
<section className="max-w-4xl mx-auto px-4 md:px-8 pb-12 md:pb-20"><h2 className="font-headline text-3xl font-bold text-primary mb-6">Pertanyaan yang sering diajukan</h2><div className="space-y-3">{faq.map(([q,a])=><details key={q} className="bg-white rounded-xl border p-4"><summary className="cursor-pointer font-semibold text-foreground">{q}</summary><p className="mt-3 text-muted-foreground leading-relaxed">{a}</p></details>)}</div></section>
<section className="px-4 pb-12 md:pb-20"><div className="max-w-5xl mx-auto bg-primary text-primary-foreground p-6 md:p-12 rounded-3xl text-center"><h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">Mari rancang kegiatan sekolah Anda</h2><p className="max-w-xl mx-auto mb-6">Belum punya tanggal atau paket pasti? Ceritakan kebutuhan Anda dan diskusikan penawaran terlebih dahulu.</p><div className="flex flex-col sm:flex-row gap-3 justify-center"><Button asChild variant="secondary" className="rounded-xl h-12"><Link href="/booking">Minta Penawaran</Link></Button><Button asChild variant="outline" className="rounded-xl h-12 bg-transparent text-primary-foreground border-primary-foreground hover:bg-white hover:text-primary"><a href={inquiryUrl("Halo Tunong Baroh, saya ingin berdiskusi tentang rencana kegiatan sekolah atau instansi.")} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4"/>Diskusi via WhatsApp</a></Button></div></div></section>
</main><Footer/></div>}
