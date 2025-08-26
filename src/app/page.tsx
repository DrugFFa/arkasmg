import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  BrainCircuit,
  BookOpen,
  Dumbbell,
  Users,
  BookUp,
  Building,
  ClipboardCheck,
  GraduationCap,
  Star,
  MessageCircle,
  ShieldCheck,
  ShieldAlert,
  UserCheck,
  UserPlus,
  Briefcase,
  Shield,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Chatbot from "@/components/chatbot";


const programData = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: "Psikologi",
    description: "Persiapan mendalam untuk tes psikologi, mencakup tes kecerdasan, kepribadian, dan gambar.",
  },
  {
    icon: <BookOpen className="h-10 w-10 text-primary" />,
    title: "Akademik",
    description: "Pembahasan materi akademik sesuai standar seleksi terbaru, dari matematika hingga wawasan kebangsaan.",
  },
  {
    icon: <Dumbbell className="h-10 w-10 text-primary" />,
    title: "Jasmani",
    description: "Latihan fisik terstruktur dan terukur untuk memenuhi syarat kesamaptaan jasmani.",
  },
];

const bimbinganData = [
    {
        icon: <ShieldCheck className="h-10 w-10 text-primary" />,
        title: "AKPOL",
        description: "Bimbingan intensif untuk seleksi Akademi Kepolisian.",
    },
    {
        icon: <Shield className="h-10 w-10 text-primary" />,
        title: "AKMIL",
        description: "Bimbingan intensif untuk seleksi Akademi Militer.",
    },
    {
        icon: <UserCheck className="h-10 w-10 text-primary" />,
        title: "Bintara & Tamtama",
        description: "Persiapan lengkap untuk jenjang Bintara dan Tamtama Polri.",
    },
    {
        icon: <Briefcase className="h-10 w-10 text-primary" />,
        title: "SIPSS & SESPIM",
        description: "Program khusus untuk Sekolah Inspektur dan Pimpinan.",
    },
    {
        icon: <ShieldAlert className="h-10 w-10 text-primary" />,
        title: "TNI AD/AL/AU",
        description: "Materi dan latihan fisik sesuai standar seleksi TNI.",
    },
    {
        icon: <Building className="h-10 w-10 text-primary" />,
        title: "Sekolah Kedinasan",
        description: "Panduan sukses menembus sekolah kedinasan impian.",
    },
    {
        icon: <GraduationCap className="h-10 w-10 text-primary" />,
        title: "Program Lainnya",
        description: "Kami juga menyediakan program lain sesuai kebutuhan Anda.",
    },
];

const benefitsData = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Pengajar Profesional",
    description: "Dibimbing oleh para ahli di bidangnya.",
  },
  {
    icon: <BookUp className="h-8 w-8 text-primary" />,
    title: "Materi Selalu Update",
    description: "Kurikulum disesuaikan dengan seleksi terbaru.",
  },
  {
    icon: <Building className="h-8 w-8 text-primary" />,
    title: "Fasilitas Lengkap",
    description: "Ruang kelas nyaman dan sarana pendukung.",
  },
  {
    icon: <ClipboardCheck className="h-8 w-8 text-primary" />,
    title: "Try Out Berkala",
    description: "Minimal 5 kali try out untuk evaluasi.",
  },
  {
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    title: "Tingkat Kelulusan Tinggi",
    description: "Rekam jejak keberhasilan siswa yang memuaskan.",
  },
];

const testimonials = [
  {
    name: "Ahmad Fauzi",
    avatar: "https://picsum.photos/100/100?random=1",
    dataAiHint: "man portrait",
    story: "Bimbingan di Arka sangat membantu saya memahami pola soal psikotes yang sebelumnya saya anggap paling sulit. Alhamdulillah, lolos!",
  },
  {
    name: "Siti Nurhaliza",
    avatar: "https://picsum.photos/100/100?random=2",
    dataAiHint: "woman portrait",
    story: "Latihan jasmani di sini benar-benar terukur. Pelatihnya disiplin tapi asyik. Nilai samapta saya jadi maksimal.",
  },
  {
    name: "Budi Santoso",
    avatar: "https://picsum.photos/100/100?random=3",
    dataAiHint: "male portrait",
    story: "Materi akademiknya sangat relevan. Try out rutin membuat saya terbiasa dengan tekanan waktu saat ujian.",
  },
  {
    name: "Dewi Lestari",
    avatar: "https://picsum.photos/100/100?random=4",
    dataAiHint: "female portrait",
    story: "Fasilitasnya nyaman dan pengajarnya sangat sabar. Saya merasa lebih percaya diri setelah bergabung dengan Bimbel Arka.",
  },
];

const galleryImages = [
  { src: "https://picsum.photos/600/400?random=11", alt: "Kegiatan belajar di kelas", dataAiHint: "classroom students" },
  { src: "https://picsum.photos/600/400?random=12", alt: "Latihan fisik bersama", dataAiHint: "outdoor exercise" },
  { src: "https://picsum.photos/600/400?random=13", alt: "Diskusi kelompok", dataAiHint: "group discussion" },
  { src: "https://picsum.photos/600/400?random=14", alt: "Simulasi tes", dataAiHint: "test simulation" },
  { src: "https://picsum.photos/600/400?random=15", alt: "Sesi motivasi", dataAiHint: "motivation session" },
  { src: "https://picsum.photos/600/400?random=16", alt: "Foto bersama alumni", dataAiHint: "group photo" },
  { src: "https://picsum.photos/600/400?random=17", alt: "Fasilitas bimbel", dataAiHint: "study facility" },
  { src: "https://picsum.photos/600/400?random=18", alt: "Pengajar memberikan materi", dataAiHint: "teacher presentation" },
];

const WHATSAPP_LINK = "https://wa.me/6281234234674?text=Halo%2C%20saya%20tertarik%20untuk%20mendaftar%20di%20Bimbel%20Arka.%20Mohon%20info%20lebih%20lanjut.";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="relative h-screen flex items-center justify-center text-center text-white px-4">
          <Image
            src="https://picsum.photos/1920/1080"
            alt="Bimbel Arka Semarang"
            fill
            className="object-cover -z-10"
            data-ai-hint="modern building"
            priority
          />
          <div className="absolute inset-0 bg-black/50 -z-10" />
          <div className="container mx-auto max-w-4xl space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline drop-shadow-lg">
              Wujudkan Karier Impianmu sebagai Abdi Negara
            </h1>
            <p className="text-lg md:text-xl text-white/90 drop-shadow-md">
              SASUKA: Salam Sukses Arka!
              <br />
              Bersama Kami, Raih Masa Depan Gemilang di TNI, Polri & Sekolah Kedinasan.
            </p>
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                Daftar via WhatsApp
              </Link>
            </Button>
          </div>
        </section>

        {/* Programs Section */}
        <section id="program" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Program Unggulan Kami</h2>
              <p className="mt-4 text-muted-foreground">
                Tiga pilar utama untuk memastikan kesiapan Anda menghadapi seleksi.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {programData.map((program) => (
                <Card key={program.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="items-center">
                    {program.icon}
                    <CardTitle className="mt-4 font-headline">{program.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{program.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Bimbingan Section */}
        <section id="bimbingan" className="py-16 md:py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Fokus Bimbingan Belajar</h2>
                    <p className="mt-4 text-muted-foreground">
                        Kami menyediakan bimbingan komprehensif untuk berbagai jalur seleksi abdi negara.
                    </p>
                </div>
                <Carousel
                    opts={{ align: "start", loop: false }}
                    className="w-full max-w-6xl mx-auto"
                >
                    <CarouselContent>
                        {bimbinganData.map((item, index) => (
                            <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                                <div className="p-1">
                                    <Card className="h-full text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                                        <CardHeader className="items-center">
                                            {item.icon}
                                            <CardTitle className="mt-4 font-headline text-xl">{item.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-muted-foreground text-sm">{item.description}</p>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:flex" />
                    <CarouselNext className="hidden md:flex" />
                </Carousel>
            </div>
        </section>

        {/* Benefits Section */}
        <section id="keunggulan" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Kenapa Memilih Bimbel Arka?</h2>
                <p className="text-muted-foreground">
                  Kami tidak hanya mengajar, kami membimbing Anda menuju gerbang kesuksesan dengan keunggulan yang terbukti.
                </p>
                <div className="space-y-4">
                  {benefitsData.map((benefit) => (
                    <div key={benefit.title} className="flex items-start gap-4">
                      <div className="flex-shrink-0">{benefit.icon}</div>
                      <div>
                        <h3 className="font-semibold">{benefit.title}</h3>
                        <p className="text-sm text-muted-foreground">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative h-80 md:h-[500px] w-full rounded-lg overflow-hidden shadow-xl">
                 <Image src="https://picsum.photos/600/800" alt="Siswa berprestasi Bimbel Arka" fill className="object-cover" data-ai-hint="happy student" />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials & Gallery Section */}
        <section id="testimoni" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Kisah Sukses Alumni</h2>
              <p className="mt-4 text-muted-foreground">
                Dengarkan langsung dari mereka yang telah merasakan manfaat bimbingan kami.
              </p>
            </div>
            <Carousel
              opts={{ align: "start", loop: true }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card className="h-full flex flex-col">
                        <CardContent className="p-6 flex-1 flex flex-col justify-between">
                            <div className="flex-1">
                                <div className="flex text-yellow-400 mb-2">
                                    {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-5 h-5"/>)}
                                </div>
                                <p className="text-muted-foreground italic">"{testimonial.story}"</p>
                            </div>
                            <div className="flex items-center gap-4 mt-6 pt-4 border-t">
                                <Avatar>
                                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} width={100} height={100} />
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{testimonial.name}</p>
                                </div>
                            </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
            
            <div className="mt-20">
              <h3 className="text-center text-2xl md:text-3xl font-bold font-headline mb-8">Dokumentasi Kegiatan</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {galleryImages.map((image, index) => (
                    <div key={index} className="relative aspect-video rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 group">
                        <Image src={image.src} alt={image.alt} fill className="object-cover group-hover:scale-110 transition-transform duration-300" data-ai-hint={image.dataAiHint} sizes="(max-width: 768px) 50vw, 25vw"/>
                    </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Siap Lolos Seleksi TNI/Polri & Kedinasan?</h2>
            <p className="mt-4 max-w-2xl mx-auto">
              Jangan tunda lagi kesempatanmu. Bergabunglah dengan ratusan siswa sukses lainnya.
            </p>
            <Button size="lg" asChild className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 font-bold px-10 py-6 text-lg">
               <Link href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                Daftar Sekarang!
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
