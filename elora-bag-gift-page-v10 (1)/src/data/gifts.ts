import type { GiftWrap } from '../types/shop';
import { IMG } from './images';

export type OccasionId = 'birthday' | 'graduation' | 'anniversary' | 'bestfriend' | 'selfreward' | 'specialday';

export const occasions: {id: OccasionId;name: string;description: string;productIds: string[];}[] = [
{ id: 'birthday', name: 'Birthday Gift', description: 'Kejutan manis di hari spesialnya.', productIds: ['p12', 'p3', 'p8', 'p7'] },
{ id: 'graduation', name: 'Graduation Gift', description: 'Tas untuk langkah barunya di dunia kerja.', productIds: ['p9', 'p2', 'p10', 'p1'] },
{ id: 'anniversary', name: 'Anniversary Gift', description: 'Hadiah berkesan untuk orang tersayang.', productIds: ['p15', 'p5', 'p14', 'p10'] },
{ id: 'bestfriend', name: 'Best Friend Gift', description: 'Untuk sahabat yang selalu ada.', productIds: ['p3', 'p6', 'p12', 'p8'] },
{ id: 'selfreward', name: 'Self Reward', description: 'Kamu layak mendapatkannya.', productIds: ['p15', 'p13', 'p4', 'p11'] },
{ id: 'specialday', name: 'Special Day Gift', description: "Hari Ibu, Valentine, hingga Hari Raya.", productIds: ['p14', 'p7', 'p5', 'p15'] }];


export const giftSets: {
  id: string;
  name: string;
  productId: string;
  occasion: OccasionId;
  image: string;
  includes: string[];
  wrap: GiftWrap;
}[] = [
{
  id: 'birthday-bliss',
  name: 'Birthday Bliss Set',
  productId: 'p12',
  occasion: 'birthday',
  image: IMG.giftsetBirthdayBliss,
  includes: ['Elora Daily Mini Bag (warna pilihan)', 'Gift box premium + pita satin', 'Kartu ucapan & catatan personal', 'Tissue wrapping'],
  wrap: 'box'
},
{
  id: 'graduation-glow',
  name: 'Graduation Glow Set',
  productId: 'p2',
  occasion: 'graduation',
  image: IMG.giftsetGraduationGlow,
  includes: ['Elora Classic Tote Bag (warna pilihan)', 'Gift box premium + pita satin', 'Kartu ucapan & catatan personal'],
  wrap: 'box'
},
{
  id: 'signature-love',
  name: 'Signature Love Set',
  productId: 'p15',
  occasion: 'anniversary',
  image: IMG.giftsetSignatureLove,
  includes: ['Elora Signature Bag (warna pilihan)', 'Gift box premium + pita satin', 'Kartu ucapan & catatan personal', 'Tissue wrapping'],
  wrap: 'box'
}];


export const wrapOptions: {id: GiftWrap;name: string;description: string;price: number;}[] = [
{ id: 'none', name: 'Tanpa kemasan hadiah', description: 'Dikirim dengan dus standar Elora.', price: 0 },
{ id: 'wrap', name: 'Gift wrapping', description: 'Kertas kado cream + pita terracotta.', price: 10000 },
{ id: 'box', name: 'Gift box premium', description: 'Box kaku, tissue, dan pita satin.', price: 20000 }];


export const cardDesigns: {id: string;name: string;bg: string;fg: string;accent: string;}[] = [
{ id: 'terracotta', name: 'Terracotta Classic', bg: '#992A0E', fg: '#FCF4E9', accent: '#F58F7D' },
{ id: 'blossom', name: 'Blossom Pink', bg: '#FDE3DD', fg: '#3B241C', accent: '#F58F7D' },
{ id: 'cream', name: 'Minimal Cream', bg: '#FCF4E9', fg: '#3B241C', accent: '#992A0E' },
{ id: 'sage', name: 'Sage Garden', bg: '#E4E8DA', fg: '#3B241C', accent: '#6B6B3A' }];


export const GIFT_CARD_PRICE = 0;