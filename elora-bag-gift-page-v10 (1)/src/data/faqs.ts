export interface Faq {
  id: string;
  question: string;
  answer: string[];
  list?: {code: string;text: string;}[];
  closing?: string;
}

export const faqs: Faq[] = [
{
  id: 'pesan-bayar',
  question: 'Bagaimana cara memesan dan membayar di Elora Bag?',
  answer: [
  'Pilih produk, masukkan ke keranjang, lalu checkout dan isi data pengiriman. Setelah pesanan dibuat, admin akan mengirim nomor rekening atau e-wallet resmi beserta total dan ongkir via WhatsApp.',
  'Pembayaran bisa lewat transfer bank (BCA, BRI, BNI, Mandiri) atau e-wallet (DANA, OVO, GoPay, ShopeePay). Pesanan baru sah setelah pembayaran diverifikasi admin, dan pesanan yang belum dibayar dalam 1×24 jam dapat dibatalkan.']

},
{
  id: 'ongkir',
  question: 'Berapa ongkos kirim dan berapa lama pesanan diproses?',
  answer: [
  'Ongkir dihitung berdasarkan alamat, berat paket, dan kurir pilihan, lalu dikonfirmasi admin via WhatsApp sebelum pembayaran.',
  'Pesanan diproses 1–2 hari kerja setelah pembayaran terverifikasi, dan nomor resi dikirim lewat WhatsApp. Kamu juga bisa mengambil pesanan langsung di toko setelah dikonfirmasi admin.']

},
{
  id: 'voucher',
  question: 'Bagaimana cara memakai voucher diskon?',
  answer: [
  'Masukkan kode voucher saat checkout. Satu voucher berlaku untuk satu pesanan, sesuai masa berlaku dan minimum belanja, dan tidak dapat diuangkan. Kode yang tersedia saat ini:'],

  list: [
  { code: 'ELORA10', text: 'diskon 10% (maks. Rp30.000), sampai 31 Des 2026' },
  { code: 'ELORA15', text: 'diskon 15% min. belanja Rp200.000 (maks. Rp60.000), sampai 31 Des 2026' },
  { code: 'GIFTSET', text: 'potongan Rp25.000 untuk pesanan gift set min. Rp150.000, sampai 31 Des 2026' },
  { code: 'HEMAT25', text: 'potongan Rp25.000 min. belanja Rp250.000, sampai 30 Nov 2026' }]

},
{
  id: 'tukar',
  question: 'Bagaimana jika barang cacat atau salah kirim? Bisakah ditukar?',
  answer: [
  'Bisa. Penukaran diajukan maksimal 3 hari setelah paket diterima, khusus untuk produk cacat produksi atau salah kirim. Sertakan video unboxing sebagai bukti, lalu hubungi admin via WhatsApp.']

},
{
  id: 'hadiah',
  question: 'Bisakah saya membeli tas sebagai hadiah?',
  answer: [
  'Bisa. Elora Bag punya fitur gift (paket hadiah) di mana kamu memilih paket dan mengisi nama penerima, lalu informasinya tercantum di pesanan.'],

  closing: 'Untuk pesanan gift set, kamu bisa memakai voucher GIFTSET.'
}];