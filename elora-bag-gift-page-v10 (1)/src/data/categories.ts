import type { BagCategory, BagSize, CollectionId, Need } from '../types/product';
import { IMG } from './images';

export const bagCategories: {id: BagCategory;name: string;image: string;}[] = [
{ id: 'shoulder-bag', name: 'Shoulder Bag', image: IMG.p1BlackNew },
{ id: 'tote-bag', name: 'Tote Bag', image: IMG.p2Cream },
{ id: 'sling-bag', name: 'Sling Bag', image: IMG.p3PinkNew },
{ id: 'handbag', name: 'Handbag', image: IMG.p5BurgundyNew },
{ id: 'hobo-bag', name: 'Hobo Bag', image: IMG.p4CaramelNew },
{ id: 'crossbody-bag', name: 'Crossbody Bag', image: IMG.p6Navy },
{ id: 'clutch-bag', name: 'Clutch Bag', image: IMG.p14BlackNew },
{ id: 'mini-bag', name: 'Mini Bag', image: IMG.p12PinkNew },
{ id: 'bucket-bag', name: 'Bucket Bag', image: IMG.p8CaramelNew },
{ id: 'satchel-bag', name: 'Satchel Bag', image: IMG.p9ChocolateNew },
{ id: 'top-handle-bag', name: 'Top Handle Bag', image: IMG.p10Taupe }];


export const needs: {id: Need;name: string;}[] = [
{ id: 'kuliah', name: 'Tas Kuliah' },
{ id: 'kerja', name: 'Tas Kerja' },
{ id: 'harian', name: 'Tas Harian' },
{ id: 'hangout', name: 'Tas Hangout' },
{ id: 'formal', name: 'Tas Acara Formal' },
{ id: 'traveling', name: 'Tas Traveling' }];


export const sizes: {id: BagSize;name: string;}[] = [
{ id: 'kecil', name: 'Kecil' },
{ id: 'sedang', name: 'Sedang' },
{ id: 'besar', name: 'Besar' }];


export const collections: {id: CollectionId;name: string;description: string;image: string;}[] = [
{
  id: 'everyday',
  name: 'Everyday Essentials',
  description: 'Tas andalan untuk rutinitas harian, ringan dan serbaguna.',
  image: IMG.p10Taupe
},
{
  id: 'campus',
  name: 'Campus Collection',
  description: 'Muat buku dan laptop, tetap stylish dari kelas ke kafe.',
  image: IMG.p2Cream
},
{
  id: 'office',
  name: 'Office Look',
  description: 'Siluet rapi dan berstruktur untuk hari kerja yang produktif.',
  image: IMG.p5BurgundyNew
},
{
  id: 'weekend',
  name: 'Weekend Getaway',
  description: 'Lapang dan santai untuk staycation dan jalan-jalan.',
  image: IMG.p11OliveNew
},
{
  id: 'special',
  name: 'Special Occasion',
  description: 'Clutch dan tas pesta untuk momen yang ingin dikenang.',
  image: IMG.p14Black
},
{
  id: 'gift',
  name: 'Gift Collection',
  description: 'Pilihan tas yang manis untuk dijadikan hadiah.',
  image: IMG.giftsetBirthdayBliss
}];


export const sizeGuide: {
  id: BagSize;
  name: string;
  range: string;
  capacity: string;
  items: string[];
  example: string;
  image: string;
}[] = [
{
  id: 'kecil',
  name: 'Compact Size',
  range: 'Lebar 15–22 cm',
  capacity: '0,5–2 liter',
  items: ['Smartphone', 'Dompet kartu', 'Lipstik & bedak', 'Kunci'],
  example: 'Mini Bag, Clutch, Mini Sling',
  image: IMG.p1BlackNew
},
{
  id: 'sedang',
  name: 'Medium Size',
  range: 'Lebar 23–32 cm',
  capacity: '2,5–6 liter',
  items: ['Dompet panjang', 'Tablet mini', 'Pouch makeup', 'Payung lipat'],
  example: 'Shoulder Bag, Crossbody, Hobo',
  image: IMG.p13MochaNew
},
{
  id: 'besar',
  name: 'Spacious Size',
  range: 'Lebar 33–42 cm',
  capacity: '9–20 liter',
  items: ['Laptop 13–15"', 'Buku A4', 'Botol minum', 'Baju ganti'],
  example: 'Tote Bag, Office Satchel',
  image: IMG.p2Cream
}];