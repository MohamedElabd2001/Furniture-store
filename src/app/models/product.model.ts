export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string; // Primary thumbnail image
    images?: string[]; // Multiple images for gallery
    description: string; // Short description
    detailedDescription?: string; // Extended description for detail page
    specifications?: {
        material?: string;
        dimensions?: string;
        weight?: string;
        colors?: string[];
    };
    featured: boolean;
}
