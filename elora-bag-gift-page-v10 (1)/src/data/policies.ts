export const policies: Record<string, {title: string;sections: {heading: string;body: string;}[];}> = {
  privasi: {
    title: 'Kebijakan Privasi',
    sections: [
    { heading: 'Data yang kami kumpulkan', body: 'Nama, nomor WhatsApp, email, dan alamat pengiriman yang kamu isi saat checkout — hanya untuk memproses dan mengirim pesanan.' },
    { heading: 'Penyimpanan', body: 'Pada versi demo ini, keranjang, wishlist, akun, dan riwayat pesanan disimpan di browser (localStorage) perangkatmu. Kata sandi disimpan dalam bentuk hash, bukan teks biasa.' },
    { heading: 'Berbagi data', body: 'Kami tidak menjual data pribadimu. Data hanya dibagikan kepada jasa ekspedisi sebatas yang diperlukan untuk pengiriman.' },
    { heading: 'Hak kamu', body: 'Kamu dapat meminta penghapusan data dengan menghubungi admin via WhatsApp atau dengan menghapus data situs di pengaturan browser.' }]

  },
  syarat: {
    title: 'Syarat & Ketentuan',
    sections: [
    { heading: 'Harga & stok', body: 'Harga, promo, dan stok pada website ini merupakan data demo awal dan dapat berubah sewaktu-waktu. Harga final dikonfirmasi admin.' },
    { heading: 'Pesanan', body: 'Pesanan dianggap sah setelah pembayaran diverifikasi oleh admin Elora Bag. Pesanan yang belum dibayar dalam 1×24 jam dapat dibatalkan.' },
    { heading: 'Voucher', body: 'Voucher berlaku sesuai masa berlaku dan minimum pembelian yang tertera, satu voucher per pesanan, dan tidak dapat diuangkan.' },
    { heading: 'Warna produk', body: 'Perbedaan warna tipis dapat terjadi karena pencahayaan foto dan pengaturan layar.' }]

  },
  pengiriman: {
    title: 'Pengiriman & Pengembalian',
    sections: [
    { heading: 'Ongkos kirim', body: 'Ongkir dihitung sesuai alamat, berat paket, dan kurir pilihan, lalu dikonfirmasi admin via WhatsApp sebelum pembayaran.' },
    { heading: 'Waktu proses', body: 'Pesanan diproses 1–2 hari kerja setelah pembayaran terverifikasi. Nomor resi dikirim melalui WhatsApp.' },
    { heading: 'Penukaran & pengembalian', body: 'Penukaran dapat diajukan maksimal 3 hari setelah paket diterima untuk produk cacat produksi atau salah kirim, dengan video unboxing sebagai bukti.' },
    { heading: 'Ambil di toko', body: 'Kamu juga dapat mengambil pesanan langsung di Jl. Pahlawan No.21, Pangongangan, Kec. Manguharjo, Kota Madiun, Jawa Timur 63121 setelah dikonfirmasi admin.' }]

  }
};