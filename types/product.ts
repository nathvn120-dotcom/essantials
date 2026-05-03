export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  images: string[];
  coverImage: string;
  category: string;
  collection: string;
  description: string;
  sizes: string[];
  tags: string[];
}
