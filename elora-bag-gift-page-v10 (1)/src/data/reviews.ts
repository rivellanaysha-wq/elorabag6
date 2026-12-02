import type { Review } from '../types/product';
import { IMG } from './images';

/** CONTOH ULASAN — data ilustrasi sampai ulasan asli pelanggan tersedia. */
export const sampleReviews: Review[] = [
{ id: 'r1', productId: 'p1', name: 'Nadia P.', rating: 5, comment: 'Ukurannya pas banget buat ke kantor, kunci putarnya kokoh. Warnanya hitam elegan.', date: '2026-10-28', color: 'Black', photo: IMG.p1BlackNew, isSample: true },
{ id: 'r2', productId: 'p1', name: 'Salsa R.', rating: 4, comment: 'Bahannya bagus dan rapi. Talinya agak pendek untuk dipakai di atas jaket tebal.', date: '2026-10-12', color: 'Taupe', isSample: true },
{ id: 'r3', productId: 'p2', name: 'Aulia M.', rating: 5, comment: 'Laptop 14 inch muat, masih ada ruang buat botol minum. Jadi tas kuliah tiap hari.', date: '2026-11-02', color: 'Cream', photo: IMG.p2CreamNew, isSample: true },
{ id: 'r4', productId: 'p2', name: 'Dewi K.', rating: 4, comment: 'Warnanya mocha cantik, cuma sedikit berat saat penuh.', date: '2026-09-30', color: 'Mocha', isSample: true },
{ id: 'r5', productId: 'p3', name: 'Rara S.', rating: 5, comment: 'Lucu banget dusty pink-nya! Ringan buat nonton konser.', date: '2026-11-05', color: 'Dusty Pink', photo: IMG.p3PinkNew, isSample: true },
{ id: 'r6', productId: 'p3', name: 'Intan F.', rating: 5, comment: 'Sage green-nya kalem, jahitan quilted rapi. Worth it.', date: '2026-10-20', color: 'Sage Green', isSample: true },
{ id: 'r7', productId: 'p4', name: 'Maya L.', rating: 4, comment: 'Bahannya lembut sekali, bentuknya jatuh cantik. Cocok untuk weekend.', date: '2026-10-08', color: 'Caramel', photo: IMG.p4CaramelNew, isSample: true },
{ id: 'r8', productId: 'p5', name: 'Fitri A.', rating: 5, comment: 'Dipakai ke acara kantor banyak yang tanya beli di mana. Burgundy-nya mewah.', date: '2026-10-18', color: 'Burgundy', isSample: true },
{ id: 'r9', productId: 'p6', name: 'Kirana W.', rating: 5, comment: 'Tali webbing-nya nyaman, nggak sakit di bahu walau seharian jalan.', date: '2026-11-01', color: 'Navy', photo: IMG.p6Navy, isSample: true },
{ id: 'r10', productId: 'p7', name: 'Tasya N.', rating: 4, comment: 'Clutch-nya simpel dan cantik untuk kondangan. Muat HP 6,7 inch.', date: '2026-09-22', color: 'Blush Pink', isSample: true },
{ id: 'r11', productId: 'p8', name: 'Bella H.', rating: 5, comment: 'Warna terracotta-nya hangat, persis seperti foto.', date: '2026-10-25', color: 'Caramel', photo: IMG.p8CaramelNew, isSample: true },
{ id: 'r12', productId: 'p9', name: 'Ratna D.', rating: 5, comment: 'Kokoh, bisa berdiri sendiri. Dokumen A4 masuk tanpa terlipat.', date: '2026-10-30', color: 'Chocolate', isSample: true },
{ id: 'r13', productId: 'p12', name: 'Cindy T.', rating: 5, comment: 'Beli untuk kado ulang tahun adik, dia suka sekali!', date: '2026-11-03', color: 'Blush Pink', photo: IMG.p12PinkNew, isSample: true },
{ id: 'r14', productId: 'p13', name: 'Vina O.', rating: 4, comment: 'Empuk dan modern. Tali kepangnya jadi detail favoritku.', date: '2026-11-06', color: 'Mocha', isSample: true },
{ id: 'r15', productId: 'p14', name: 'Laras G.', rating: 5, comment: 'Clasp kristalnya berkilau, cocok untuk wedding. Packing aman.', date: '2026-11-04', color: 'Black', isSample: true },
{ id: 'r16', productId: 'p15', name: 'Putri Y.', rating: 5, comment: 'Signature bag ini benar-benar statement. Hardware emasnya premium.', date: '2026-10-27', color: 'Terracotta', photo: IMG.p15TerracottaNew, isSample: true }];