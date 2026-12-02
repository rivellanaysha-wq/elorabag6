export type BagCategory =
'shoulder-bag' |
'tote-bag' |
'sling-bag' |
'handbag' |
'hobo-bag' |
'crossbody-bag' |
'clutch-bag' |
'mini-bag' |
'bucket-bag' |
'satchel-bag' |
'top-handle-bag';

export type Need = 'kuliah' | 'kerja' | 'harian' | 'hangout' | 'formal' | 'traveling';

export type CollectionId = 'everyday' | 'campus' | 'office' | 'weekend' | 'special' | 'gift';

export type BagSize = 'kecil' | 'sedang' | 'besar';

export type StrapType = 'pendek' | 'panjang' | 'adjustable';

export type BagStyle = 'minimalis' | 'statement';

export type ColorName =
'Black' |
'Cream' |
'White' |
'Mocha' |
'Chocolate' |
'Caramel' |
'Burgundy' |
'Terracotta' |
'Dusty Pink' |
'Blush Pink' |
'Sage Green' |
'Olive' |
'Navy' |
'Grey' |
'Taupe';

export interface ColorVariant {
  name: ColorName;
  hex: string;
  image: string;
  stock: number;
}

export interface ProductGalleryExtra {
  src: string;
  label: string;
  fit?: 'contain' | 'cover';
}

export interface Product {
  extraGallery?: ProductGalleryExtra[];
  id: string;
  slug: string;
  name: string;
  category: BagCategory;
  needs: Need[];
  collections: CollectionId[];
  size: BagSize;
  price: number;
  promoPrice?: number;
  rating: number;
  reviewCount: number;
  sold: number;
  bestSeller: boolean;
  createdAt: string;
  colors: ColorVariant[];
  dimensions: {width: number;height: number;depth: number;};
  material: string;
  weight: number;
  capacity: string;
  fits: string[];
  strapLength: string;
  strapDrop: number;
  strapType: StrapType;
  style: BagStyle;
  description: string;
}

export interface Review {
  id: string;
  productId: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  color?: ColorName;
  photo?: string;
  isSample: boolean;
}