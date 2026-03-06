// Shared type definitions
export interface BakeryItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription?: string | null;
  price?: number | null;
  images: string[] | null;
  tags?: string[] | null;
  isNew?: boolean;
  isAvailable?: boolean;
  ingredients?: string | null;
  allergens?: string | null;
  createdAt: Date;
  updatedAt: Date;
}
