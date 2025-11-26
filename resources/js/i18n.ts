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
                consultation: "Consultation",
                free: "Free",
                premium_package: "Premium Package",
                full_features: "FULL FEATURES",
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
                timeline_label: "Timeline",
            },
            why_choose: {
                title: "Why Choose Semakmur",
                subtitle: "Join the innovative marketplace connecting Indonesian products with the world. Semakmur platform offers comprehensive solutions for Indonesian MSMEs to penetrate the global market easily, safely, and efficiently. Supported by the collaboration of PT. Semakmur Trading and DPP GPEI with experience since 1961",
                items: [
                    {
                        title: "Global Access",
                        desc: "Connecting Indonesian MSME products with international buyers worldwide.",
                        icon: "🌍",
                    },
                    {
                        title: "Quality Standards",
                        desc: "Product assistance to meet export standards and international certifications.",
                        icon: "✅",
                    },
                    {
                        title: "Integrated Logistics",
                        desc: "Trusted logistics partners for safe product shipping worldwide.",
                        icon: "🚢",
                    },
                    {
                        title: "GPEI Expert Support",
                        desc: "Supported by DPP GPEI with 60+ years of experience in export trade.",
                        icon: "🤝",
                    },
                ],
            },
            newsletter: {
                action: "Join Our Newsletter",
                title: "Ready to Go Global?",
                subtitle: "Get the latest updates on export opportunities, business tips, and global market information for Indonesian MSMEs!",
                placeholder: "Enter your email address",
                cta: "Subscribe Now",
                disclaimer: "We respect your privacy. Unsubscribe at any time.",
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

            footer: {
                about: "Innovative marketplace platform connecting Indonesian MSME products with the global market. Supported by the collaboration of PT. Semakmur Trading and DPP GPEI.",
                links: {
                    title: "Quick Links",
                },
                legal_links: {
                    title: "Legal",
                    privacy: "Privacy Policy",
                    terms: "Terms of Service",
                    cookie: "Cookie Policy",
                },
                contact: {
                    title: "Contact Us",
                },
                rights: "© 2025 Semakmur. All rights reserved.",
                powered_by: "Powered by PT. Semakmur Trading",
            },
            fab: {
                messages: ["Free Consultation", "Contact Us", "Ready to Help", "Need Help?", "Any Questions?", "Chat Now!"],
                greeting: "Hello! 👋 How can we help with your export needs today?",
                cta: "Chat via WhatsApp",
                cta_sima: "Ask SIMA (AI)",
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
            faq: {
                title: "Frequently Asked Questions",
                subtitle: "Common questions about joining and exporting with Semakmur.",
                items: [
                    {
                        q: "How do I join Semakmur?",
                        a: "You can register by clicking the 'Register' button on the top right. Complete your business data and product catalog to start.",
                    },
                    {
                        q: "Are there any registration fees?",
                        a: "Registration is free for the Starter package. We also offer Professional and Enterprise packages for more advanced features.",
                    },
                    {
                        q: "Does Semakmur help with shipping?",
                        a: "Yes, we partner with trusted logistics providers to handle international shipping and customs documentation.",
                    },
                    {
                        q: "What products can be exported?",
                        a: "We accept various categories including food & beverage, handicrafts, fashion, and agriculture, provided they meet export standards.",
                    },
                ],
            },
            articles: {
                badge: "Articles & News",
                title: "Articles & News",
                subtitle: "Latest information about exports and MSMEs",
                search_placeholder: "Search articles...",
                filters: {
                    all_categories: "All Categories",
                    all_sources: "All Sources",
                    clear_all: "Clear All",
                },
                sort: {
                    newest: "Newest",
                    oldest: "Oldest",
                    a_z: "A-Z",
                    z_a: "Z-A",
                },
                back_to_articles: "Back to Articles",
                related_articles: "Related Articles",
                view_all: "View All",
                card: {
                    read_more: "Read More",
                    min_read: "min read",
                },
                empty: {
                    title: "No articles found",
                    description: "Try changing your filters or search keywords",
                },
                pagination: {
                    previous: "Previous",
                    next: "Next",
                    showing: "Showing {{from}}-{{to}} of {{total}} articles",
                },
            },
            latest_articles: {
                title: "Latest Articles",
                subtitle: "Insights and news about global trade and exports.",
                cta: "View All Articles",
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
                consultation: "Konsultasi",
                free: "Gratis",
                premium_package: "Paket Premium",
                full_features: "FITUR LENGKAP",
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
                timeline_label: "Timeline",
            },
            why_choose: {
                title: "Mengapa Memilih Semakmur",
                subtitle: "Bergabunglah dengan marketplace inovatif yang menghubungkan produk Indonesia dengan dunia. Platform Semakmur menawarkan solusi menyeluruh untuk UMKM Indonesia menembus pasar global dengan mudah, aman, dan efisien. Didukung oleh kolaborasi PT. Semakmur Trading dan DPP GPEI yang berpengalaman sejak 1961.",
                items: [
                    {
                        title: "Akses Pasar Global",
                        desc: "Menghubungkan produk UMKM Indonesia dengan pembeli internasional di seluruh dunia.",
                        icon: "🌍",
                    },
                    {
                        title: "Standar Kualitas Internasional",
                        desc: "Pendampingan produk agar memenuhi standar ekspor dan sertifikasi internasional.",
                        icon: "✅",
                    },
                    {
                        title: "Solusi Logistik Terintegrasi",
                        desc: "Mitra logistik terpercaya untuk pengiriman produk ke seluruh dunia dengan aman.",
                        icon: "🚢",
                    },
                    {
                        title: "Dukungan Ahli GPEI",
                        desc: "Didukung oleh DPP GPEI yang berpengalaman 60+ tahun dalam perdagangan ekspor.",
                        icon: "🤝",
                    },
                ],
            },
            newsletter: {
                action: "Bergabung dengan Kami",
                title: "Siap Mendunia?",
                subtitle: "Dapatkan update terbaru tentang peluang ekspor, tips bisnis, dan informasi pasar global untuk UMKM Indonesia!",
                placeholder: "Masukkan alamat email Anda",
                cta: "Berlangganan Sekarang",
                disclaimer: "Kami menghargai privasi Anda. Berhenti berlangganan kapan saja.",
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
                badge: "Artikel & Berita",
                title: "Artikel & Berita",
                subtitle: "Informasi terbaru seputar ekspor dan UMKM",
                search_placeholder: "Cari artikel...",
                back_to_articles: "Kembali ke Artikel",
                related_articles: "Artikel Terkait",
                view_all: "Lihat Semua",
                filters: {
                    all_categories: "Semua Kategori",
                    all_sources: "Semua Sumber",
                    clear_all: "Hapus Semua",
                },
                sort: {
                    newest: "Terbaru",
                    oldest: "Terlama",
                    a_z: "A-Z",
                    z_a: "Z-A",
                },
                card: {
                    read_more: "Baca Selengkapnya",
                    min_read: "menit baca",
                },
                empty: {
                    title: "Artikel tidak ditemukan",
                    description: "Coba ubah filter atau kata kunci pencarian Anda",
                },
                pagination: {
                    previous: "Sebelumnya",
                    next: "Selanjutnya",
                    showing: "Menampilkan {{from}}-{{to}} dari {{total}} artikel",
                },
            },
            footer: {
                about: "Platform marketplace inovatif yang menghubungkan produk UMKM Indonesia dengan pasar global. Didukung kolaborasi PT. Semakmur Trading dan DPP GPEI.",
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
                rights: "© 2025 Semakmur. All rights reserved.",
                powered_by: "Powered by PT. Semakmur Trading",
            },
            fab: {
                messages: ["Konsultasi Gratis", "Hubungi Kami", "Siap Membantu", "Butuh Bantuan?", "Ada Pertanyaan?", "Chat Sekarang!"],
                greeting: "Halo! 👋 Ada yang bisa kami bantu terkait ekspor hari ini?",
                cta: "Chat via WhatsApp",
                cta_sima: "Tanya SIMA (AI)",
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
            faq: {
                title: "Pertanyaan yang Sering Diajukan",
                subtitle: "Pertanyaan umum seputar bergabung dan ekspor bersama Semakmur.",
                items: [
                    {
                        q: "Bagaimana cara bergabung dengan Semakmur?",
                        a: "Anda dapat mendaftar dengan mengklik tombol 'Daftar' di pojok kanan atas. Lengkapi data usaha dan katalog produk Anda untuk memulai.",
                    },
                    {
                        q: "Apakah ada biaya pendaftaran?",
                        a: "Pendaftaran gratis untuk paket Starter. Kami juga menawarkan paket Professional dan Enterprise untuk fitur yang lebih canggih.",
                    },
                    {
                        q: "Apakah Semakmur membantu pengiriman?",
                        a: "Ya, kami bermitra dengan penyedia logistik terpercaya untuk menangani pengiriman internasional dan dokumen bea cukai.",
                    },
                    {
                        q: "Produk apa saja yang bisa diekspor?",
                        a: "Kami menerima berbagai kategori termasuk makanan & minuman, kerajinan tangan, fashion, dan pertanian, asalkan memenuhi standar ekspor.",
                    },
                ],
            },
            latest_articles: {
                title: "Artikel Terbaru",
                subtitle: "Wawasan dan berita seputar perdagangan global dan ekspor.",
                cta: "Lihat Semua Artikel",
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
