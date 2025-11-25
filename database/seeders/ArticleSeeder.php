<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $articles = [
            [
                'title' => 'Strategi Ekspor untuk UMKM di Era Digital',
                'slug' => 'strategi-ekspor-umkm-digital',
                'excerpt' => 'Pelajari bagaimana digitalisasi membuka peluang baru bagi produk lokal Indonesia di pasar global.',
                'content' => 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
                'category' => 'Edukasi Ekspor',
                'image' => '/images/semakmur/article-1.jpg',
                'published_at' => now()->subDays(2),
            ],
            [
                'title' => 'Tren Pasar Global 2024: Peluang Produk Halal',
                'slug' => 'tren-pasar-global-2024-produk-halal',
                'excerpt' => 'Permintaan produk halal meningkat pesat di Eropa dan Asia Timur. Simak analisis lengkapnya.',
                'content' => 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
                'category' => 'Analisis Pasar',
                'image' => '/images/semakmur/article-2.jpg',
                'published_at' => now()->subDays(5),
            ],
            [
                'title' => 'Kisah Sukses: Keripik Tempe Menembus Jepang',
                'slug' => 'kisah-sukses-keripik-tempe-jepang',
                'excerpt' => 'Inspirasi dari mitra Semakmur yang berhasil mengekspor 1 ton keripik tempe ke Tokyo bulan lalu.',
                'content' => 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
                'category' => 'Kisah Sukses',
                'image' => '/images/semakmur/article-3.jpg',
                'published_at' => now()->subWeek(),
            ],
            [
                'title' => 'Panduan Lengkap Sertifikasi Ekspor Makanan',
                'slug' => 'panduan-sertifikasi-ekspor-makanan',
                'excerpt' => 'Daftar dokumen dan sertifikasi wajib yang harus dimiliki produsen makanan untuk pasar internasional.',
                'content' => 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
                'category' => 'Regulasi',
                'image' => '/images/semakmur/article-4.jpg',
                'published_at' => now()->subWeeks(2),
            ],
            [
                'title' => 'Logistik Ekspor: Memilih Partner yang Tepat',
                'slug' => 'logistik-ekspor-memilih-partner',
                'excerpt' => 'Tips memilih jasa pengiriman internasional yang aman, cepat, dan efisien untuk bisnis Anda.',
                'content' => 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.',
                'category' => 'Logistik',
                'image' => '/images/semakmur/article-5.jpg',
                'published_at' => now()->subWeeks(3),
            ],
            [
                'title' => 'Pameran Dagang Internasional: Worth It?',
                'slug' => 'pameran-dagang-internasional',
                'excerpt' => 'Evaluasi biaya vs manfaat mengikuti pameran dagang luar negeri untuk branding produk.',
                'content' => 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.',
                'category' => 'Marketing',
                'image' => '/images/semakmur/article-6.jpg',
                'published_at' => now()->subMonth(),
            ],
        ];

        foreach ($articles as $article) {
            \App\Models\Article::create($article);
        }
    }
}
