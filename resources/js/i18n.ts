import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
    en: {
        translation: {
            nav: {
                about: "About Us",
                services: "Services",
                faq: "FAQ",
                contact: "Contact",
                articles: "Articles",
                login: "Login",
                theme_mode: "Appearance Mode",
            },
            hero: {
                badge: "Leading Export Marketplace in Indonesia",
                title: "Bring Indonesian Products to the Global Stage",
                subtitle: "Semakmur connects local MSMEs with international buyers. Easy, safe, and transparent.",
                cta_primary: "Start Exporting",
                cta_secondary: "Learn More",
                app_available: "Available on",
            },
            stats: {
                founded: "GPEI Year Founded",
                experience: "Years Experience",
                countries: "Global Network",
                support: "Consultation Support",
                commitment: "MSME Commitment",
            },
            about: {
                badge: "About Semakmur",
                title: "Connecting Indonesia with the World",
                desc: "Semakmur is a digital ecosystem designed to simplify the export process for Indonesian MSMEs. In collaboration with GPEI (Indonesian Exporters Association), we provide end-to-end solutions from product curation to global logistics.",
                mission_badge: "Our Mission",
                mission_title: "Empowering Local Economy",
                mission_desc: "We believe that every quality product deserves a place in the global market. Our mission is to remove barriers to international trade for small businesses.",
                card_1_title: "Global Access",
                card_1_desc: "Direct access to buyers in 25+ countries.",
                card_2_title: "Legal Support",
                card_2_desc: "Full assistance with export documents & certification.",
                card_3_title: "MSME Empowerment",
                card_3_desc: "Intensive mentoring to boost local economic growth.",
            },
            packages: {
                badge: "Service Packages",
                title: "Export Packages for Every Need",
                subtitle: "Choose a package that suits your business stage. From beginners to experienced exporters.",
                starter: {
                    title: "MSME Starter",
                    subtitle: "For Beginners",
                    desc: "Ideal for MSMEs just starting to export. Get complete guidance and basic support.",
                    features: ["Free Consultation", "Basic Export Guide", "Community Access"],
                    cta: "Start Now",
                },
                professional: {
                    badge: "Most Popular",
                    title: "Professional",
                    subtitle: "Global Ready Business",
                    desc: "Complete package for businesses ready to step into the global market with full support.",
                    features: ["One-on-one Mentoring", "Product Certification Help", "GPEI Buyer Network Access", "Logistics & Doc Solutions"],
                    cta: "Contact Us",
                },
                enterprise: {
                    title: "Enterprise",
                    subtitle: "Experienced Exporter",
                    desc: "Fully customized solution with dedicated account manager and priority access.",
                    features: ["Dedicated Account Manager", "Priority Premium Buyer Access", "Market Expansion Strategy"],
                    cta: "Discuss Needs",
                },
            },
            youtube: {
                badge: "Video Gallery",
                title: "Semakmur on YouTube",
                desc: "Find inspiration, tutorials, and success stories of Indonesian exporters with Semakmur. We share valuable insights to help your business grow.",
                cta: "Visit Our Channel",
            },
            how_it_works: {
                badge: "How It Works",
                title: "How Semakmur Works",
                subtitle: "Our platform is designed to make it easy for Indonesian MSMEs to penetrate the global market. Follow these simple steps:",
                steps: [
                    { title: "Register & Verify", desc: "Register your business and get verified for full access." },
                    { title: "Upload Products", desc: "Add your best products with high-quality photos and descriptions." },
                    { title: "Get Mentored", desc: "GPEI experts will help prepare export documents and strategy." },
                    { title: "Sell Globally", desc: "Start selling to international buyers and grow your business." },
                ],
            },
            process: {
                badge: "Mentoring Process",
                title: "Export Preparation Timeline",
                subtitle: "From local to global - we guide every step of your export journey with Semakmur's expert team.",
                steps: [
                    { title: "Product Evaluation", desc: "Experts evaluate export potential and recommend markets.", time: "1-2 Weeks" },
                    { title: "Certification", desc: "Full support for obtaining necessary certificates.", time: "2-4 Weeks" },
                    { title: "Global Marketing", desc: "Digital marketing strategy and buyer connection.", time: "1-3 Weeks" },
                    { title: "Execution", desc: "First export execution with logistics support.", time: "Ongoing Support" },
                ],
            },
            why_choose: {
                title: "Why Choose Semakmur?",
                subtitle: "Our platform offers competitive advantages to accelerate your export success.",
                items: [
                    { title: "Expert Team", desc: "Supported by Semakmur experts with deep trade experience." },
                    { title: "Global Network", desc: "Access to buyers and distributors in 25+ countries." },
                    { title: "Guaranteed Compliance", desc: "Full assistance for all export requirements." },
                    { title: "Innovative Platform", desc: "Modern technology combining tradition with digital solutions." },
                ],
            },
            newsletter: {
                title: "Join Semakmur Newsletter",
                desc: "Get the latest updates on export opportunities, business tips, and global market info!",
                placeholder: "Enter your email",
                cta: "Subscribe",
            },
            contact: {
                badge: "Contact",
                title: "Contact Semakmur Team",
                desc: "Ready to help you start or grow your Indonesian product export. Send your details, our team will contact you shortly.",
                form: {
                    name: "Full Name",
                    email: "Email",
                    brand: "Business / Brand Name",
                    product: "Product Type",
                    message: "Message",
                    message_placeholder: "Tell us briefly about your business and export needs...",
                    submit: "Send Message",
                },
                info: {
                    phone: "Phone / WhatsApp",
                    email: "Email",
                    office: "Office Location",
                },
            },
            articles: {
                hero: {
                    title: "Export Insights & News",
                    subtitle: "Get the latest updates on global market trends, export regulations, and Indonesian MSME success stories.",
                },
                read_more: "Read More",
                empty: "No articles available at the moment.",
                load_more: "Load More",
            },
            footer: {
                desc: "Innovative export marketplace connecting Indonesian MSMEs with the global market. Supported by PT. Semakmur Trading and GPEI.",
                menu: "Menu",
                legal: "Legal",
                rights: "Semakmur Indonesia. All rights reserved.",
                powered_by: "Powered by PT. Semakmur Trading",
                links: {
                    title: "Quick Links",
                },
                legal_links: {
                    title: "Legal",
                    privacy: "Privacy Policy",
                    terms: "Terms & Conditions",
                    cookie: "Cookie Policy",
                },
                contact: {
                    title: "Contact Us",
                },
            },
            fab: {
                messages: ["Free Consultation", "Contact Us", "Ready to Help", "Need Help?", "Any Questions?", "Chat Now!"],
                greeting: "Hello! 👋 How can we help with your export needs today?",
                cta: "Chat via WhatsApp",
                team: "Semakmur Team",
                status: "Online • Ready to help",
            },
            error: {
                title: {
                    404: "Page Not Found",
                    500: "Server Error",
                    403: "Forbidden",
                },
                desc: {
                    404: "Sorry, the page you are looking for could not be found.",
                    500: "Whoops, something went wrong on our servers.",
                    403: "Sorry, you are forbidden from accessing this page.",
                },
                cta: "Back to Home",
            },
        },
    },
    id: {
        translation: {
            nav: {
                about: "Tentang Kami",
                services: "Layanan",
                faq: "FAQ",
                contact: "Kontak",
                articles: "Artikel",
                login: "Masuk",
                theme_mode: "Mode Tampilan",
            },
            hero: {
                badge: "Marketplace Ekspor Terdepan di Indonesia",
                title: "Bawa Produk Indonesia ke Panggung Dunia",
                subtitle: "Semakmur menghubungkan UMKM lokal dengan pembeli internasional. Mudah, aman, dan transparan.",
                cta_primary: "Mulai Ekspor",
                cta_secondary: "Pelajari Lebih Lanjut",
                app_available: "Aplikasi Tersedia di",
            },
            stats: {
                founded: "Tahun Berdirinya GPEI",
                experience: "Tahun Pengalaman Ekspor",
                countries: "Negara Jaringan Global",
                support: "Dukungan Konsultasi",
                commitment: "Komitmen UMKM Indonesia",
            },
            about: {
                badge: "Tentang Semakmur",
                title: "Menghubungkan Indonesia dengan Dunia",
                desc: "Semakmur adalah ekosistem digital yang dirancang untuk mempermudah proses ekspor bagi UMKM Indonesia. Bekerja sama dengan GPEI (Gabungan Perusahaan Ekspor Indonesia), kami menyediakan solusi dari hulu ke hilir, mulai dari kurasi produk hingga logistik global.",
                mission_badge: "Misi Kami",
                mission_title: "Pemberdayaan Ekonomi Lokal",
                mission_desc: "Kami percaya bahwa setiap produk berkualitas berhak mendapatkan tempat di pasar global. Misi kami adalah menghapus hambatan perdagangan internasional bagi pelaku usaha kecil.",
                card_1_title: "Akses Global",
                card_1_desc: "Akses langsung ke buyer di 25+ negara.",
                card_2_title: "Dukungan Legalitas",
                card_2_desc: "Bantuan penuh pengurusan dokumen & sertifikasi.",
                card_3_title: "Pemberdayaan UMKM",
                card_3_desc: "Pendampingan intensif untuk pertumbuhan ekonomi.",
            },
            packages: {
                badge: "Paket Layanan",
                title: "Paket Ekspor untuk Setiap Kebutuhan",
                subtitle: "Pilih paket yang sesuai dengan tahap perkembangan bisnis ekspor Anda. Mulai dari UMKM pemula hingga eksportir berpengalaman.",
                starter: {
                    title: "Starter UMKM",
                    subtitle: "Untuk UMKM Pemula",
                    desc: "Paket ideal untuk UMKM pemula yang baru memulai ekspor. Dapatkan panduan lengkap dan dukungan basic.",
                    features: ["Konsultasi Gratis", "Panduan Dasar Ekspor", "Akses Komunitas"],
                    cta: "Mulai Sekarang",
                },
                professional: {
                    badge: "Paling Populer",
                    title: "Professional",
                    subtitle: "Bisnis Siap Global",
                    desc: "Paket lengkap untuk bisnis yang siap melangkah ke pasar global dengan dukungan penuh.",
                    features: ["Pendampingan ekspor one-on-one", "Bantuan sertifikasi produk", "Akses jaringan buyer global GPEI", "Solusi logistik dan dokumentasi"],
                    cta: "Hubungi Kami",
                },
                enterprise: {
                    title: "Enterprise",
                    subtitle: "Eksportir Berpengalaman",
                    desc: "Solusi kustomisasi penuh dengan dukungan dedicated account manager dan akses prioritas.",
                    features: ["Dedicated Account Manager", "Akses Prioritas Buyer Premium", "Strategi Ekspansi Pasar"],
                    cta: "Diskusi Kebutuhan",
                },
            },
            youtube: {
                badge: "Galeri Video",
                title: "Semakmur di YouTube",
                desc: "Temukan inspirasi, tutorial, dan kisah sukses para eksportir Indonesia bersama Semakmur. Kami berbagi wawasan berharga untuk membantu bisnis Anda tumbuh.",
                cta: "Kunjungi Channel Kami",
            },
            how_it_works: {
                badge: "Cara Kerja",
                title: "Bagaimana Semakmur Bekerja",
                subtitle: "Platform kami dirancang untuk memudahkan UMKM Indonesia menembus pasar global. Ikuti langkah-langkah sederhana berikut untuk memulai ekspor:",
                steps: [
                    { title: "Daftar & Verifikasi", desc: "Daftarkan bisnis Anda di platform Semakmur dan dapatkan verifikasi untuk akses penuh ke fitur ekspor." },
                    { title: "Upload Produk Unggulan", desc: "Tambahkan produk terbaik Anda dengan foto berkualitas tinggi dan deskripsi lengkap untuk menarik pembeli global." },
                    { title: "Dapatkan Pendampingan", desc: "Tim ahli GPEI akan membantu Anda mempersiapkan dokumen ekspor, sertifikasi, dan strategi pemasaran internasional." },
                    { title: "Jual ke Pasar Global", desc: "Mulai menjual produk Indonesia ke pembeli internasional dan kembangkan bisnis ekspor Anda bersama kami." },
                ],
            },
            process: {
                badge: "Proses Pendampingan",
                title: "Timeline Persiapan Ekspor",
                subtitle: "Dari produk lokal menjadi ekspor global - kami memandu setiap langkah perjalanan ekspor Anda dengan dukungan tim ahli Semakmur.",
                steps: [
                    { title: "Evaluasi & Analisis Produk", desc: "Tim ahli mengevaluasi potensi ekspor produk Anda dan memberikan rekomendasi pasar tujuan yang tepat.", time: "1-2 Minggu" },
                    { title: "Sertifikasi & Standarisasi", desc: "Pendampingan lengkap untuk memperoleh sertifikat yang diperlukan sesuai standar negara tujuan.", time: "2-4 Minggu" },
                    { title: "Marketing & Branding Global", desc: "Strategi pemasaran digital, optimasi product listing, dan koneksi dengan buyer potensial melalui platform Semakmur.", time: "1-3 Minggu" },
                    { title: "Eksekusi & Go Global", desc: "Eksekusi ekspor pertama dengan dukungan logistik, dokumentasi, dan monitoring hingga produk sampai tujuan.", time: "Ongoing Support" },
                ],
            },
            why_choose: {
                title: "Mengapa Memilih Semakmur?",
                subtitle: "Platform kami menawarkan keunggulan kompetitif untuk mempercepat kesuksesan ekspor Anda.",
                items: [
                    { title: "Tim Ahli Berpengalaman", desc: "Didukung tim ahli Semakmur dengan pengalaman mendalam dalam perdagangan internasional." },
                    { title: "Jaringan Global", desc: "Akses ke jaringan buyer dan distributor di 25+ negara melalui platform digital Semakmur." },
                    { title: "Compliance Terjamin", desc: "Bantuan lengkap untuk memenuhi semua persyaratan ekspor dan sertifikasi internasional." },
                    { title: "Platform Inovatif", desc: "Teknologi modern yang menggabungkan pengalaman tradisional dengan solusi digital terkini." },
                ],
            },
            newsletter: {
                title: "Bergabung dengan Newsletter Semakmur",
                desc: "Dapatkan update terbaru tentang peluang ekspor, tips bisnis, dan informasi pasar global untuk UMKM Indonesia!",
                placeholder: "Masukkan email Anda",
                cta: "Langganan",
            },
            contact: {
                badge: "Kontak",
                title: "Hubungi Tim Semakmur",
                desc: "Siap membantu Anda memulai atau mengembangkan ekspor produk Indonesia. Kirimkan detail kebutuhan Anda, tim kami akan segera menghubungi.",
                form: {
                    name: "Nama Lengkap",
                    email: "Email",
                    brand: "Nama Usaha / Brand",
                    product: "Jenis Produk",
                    message: "Pesan",
                    message_placeholder: "Ceritakan singkat tentang usaha dan kebutuhan ekspor Anda...",
                    submit: "Kirim Pesan",
                },
                info: {
                    phone: "Telepon / WhatsApp",
                    email: "Email",
                    office: "Lokasi Kantor",
                },
            },
            articles: {
                hero: {
                    title: "Wawasan & Berita Ekspor",
                    subtitle: "Dapatkan informasi terbaru seputar tren pasar global, regulasi ekspor, dan kisah sukses UMKM Indonesia.",
                },
                read_more: "Baca Selengkapnya",
                empty: "Belum ada artikel yang tersedia saat ini.",
                load_more: "Muat Lebih Banyak",
            },
            footer: {
                desc: "Marketplace ekspor hasil kolaborasi PT. Semakmur Trading dan GPEI. Membantu UMKM Indonesia menembus pasar global dengan aman dan terpercaya.",
                menu: "Menu",
                legal: "Legal",
                rights: "Semakmur Indonesia. All rights reserved.",
                powered_by: "Powered by PT. Semakmur Trading",
                links: {
                    title: "Tautan Cepat",
                },
                legal_links: {
                    title: "Legal",
                    privacy: "Kebijakan Privasi",
                    terms: "Syarat & Ketentuan",
                    cookie: "Kebijakan Cookie",
                },
                contact: {
                    title: "Hubungi Kami",
                },
            },
            fab: {
                messages: ["Konsultasi Gratis", "Hubungi Kami", "Siap Membantu", "Butuh Bantuan?", "Ada Pertanyaan?", "Chat Sekarang!"],
                greeting: "Halo! 👋 Ada yang bisa kami bantu terkait ekspor hari ini?",
                cta: "Chat via WhatsApp",
                team: "Tim Semakmur",
                status: "Online • Siap membantu",
            },
            error: {
                title: {
                    404: "Halaman Tidak Ditemukan",
                    500: "Terjadi Kesalahan Server",
                    403: "Akses Ditolak",
                },
                desc: {
                    404: "Maaf, halaman yang Anda cari tidak dapat ditemukan.",
                    500: "Ups, terjadi kesalahan pada server kami.",
                    403: "Maaf, Anda tidak memiliki akses ke halaman ini.",
                },
                cta: "Kembali ke Beranda",
            },
        },
    },
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: "id",
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
