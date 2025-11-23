import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private products: Product[] = [
        {
            id: 1,
            name: 'Modern Velvet Sofa',
            category: 'Living Room',
            price: 1299,
            image: 'assets/products/sofa-1.jpg',
            images: [
                'assets/products/sofa-1.jpg',
                'assets/products/sofa-1-side.jpg',
                'assets/products/sofa-1-detail.jpg'
            ],
            description: 'Luxurious velvet sofa with deep seating and elegant design',
            detailedDescription: 'Experience unparalleled comfort with our Modern Velvet Sofa. This stunning piece features plush velvet upholstery in a rich, sophisticated color that adds a touch of luxury to any living space. The deep seating and supportive cushions provide the perfect spot for relaxation, while the elegant design ensures it becomes the centerpiece of your room. Built with a sturdy hardwood frame and high-density foam cushioning, this sofa is designed to last for years while maintaining its beauty and comfort.',
            specifications: {
                material: 'Premium Velvet Upholstery, Hardwood Frame',
                dimensions: '84"W x 36"D x 32"H',
                weight: '120 lbs',
                colors: ['Emerald Green', 'Navy Blue', 'Charcoal Gray']
            },
            featured: true
        },
        {
            id: 2,
            name: 'Scandinavian Oak Chair',
            category: 'Dining',
            price: 349,
            image: 'assets/products/armchair-1.jpg',
            images: [
                'assets/products/armchair-1.jpg',
                'assets/products/armchair-1-angle.jpg'
            ],
            description: 'Minimalist oak dining chair with comfortable cushioned seat',
            detailedDescription: 'Inspired by Scandinavian design principles, this oak chair combines simplicity with functionality. Crafted from solid oak wood, each piece showcases the natural beauty of the grain. The ergonomically designed backrest and cushioned seat ensure comfort during long meals and conversations. Perfect for modern dining rooms, this chair effortlessly blends with various interior styles while maintaining its distinctive Nordic character.',
            specifications: {
                material: 'Solid Oak Wood, Fabric Cushion',
                dimensions: '18"W x 20"D x 33"H',
                weight: '15 lbs',
                colors: ['Natural Oak', 'Walnut Stain', 'White Oak']
            },
            featured: true
        },
        {
            id: 3,
            name: 'Industrial Coffee Table',
            category: 'Living Room',
            price: 599,
            image: 'assets/products/dining-table-1.jpg',
            images: [
                'assets/products/dining-table-1.jpg',
                'assets/products/dining-table-1-detail.jpg'
            ],
            description: 'Rustic coffee table with metal frame and reclaimed wood top',
            detailedDescription: 'Make a statement with this Industrial Coffee Table that perfectly balances rustic charm with modern design. The reclaimed wood top tells its own story with unique grain patterns and character marks, while the sturdy metal frame provides a contemporary edge. This versatile piece works beautifully in industrial lofts, modern farmhouses, or eclectic living spaces. The spacious surface provides ample room for books, decorative items, and entertaining essentials.',
            specifications: {
                material: 'Reclaimed Wood, Powder-Coated Steel',
                dimensions: '48"W x 24"D x 18"H',
                weight: '65 lbs',
                colors: ['Natural Reclaimed', 'Dark Walnut']
            },
            featured: true
        },
        {
            id: 4,
            name: 'Luxury King Bed Frame',
            category: 'Bedroom',
            price: 1899,
            image: 'assets/products/sofa-1.jpg',
            images: [
                'assets/products/sofa-1.jpg',
                'assets/products/sofa-1-side.jpg'
            ],
            description: 'Upholstered king bed with tufted headboard and storage',
            detailedDescription: 'Transform your bedroom into a luxurious retreat with this elegant king bed frame. The grand tufted headboard creates a stunning focal point, while the premium upholstery adds sophistication and comfort. Built-in storage drawers provide practical solutions for bedding and linens. The solid construction ensures stability and longevity, making this bed frame a worthwhile investment in your sleep sanctuary.',
            specifications: {
                material: 'Velvet Upholstery, Pine Wood Frame',
                dimensions: '80"W x 86"D x 54"H',
                weight: '180 lbs',
                colors: ['Pearl Gray', 'Champagne', 'Navy']
            },
            featured: false
        },
        {
            id: 5,
            name: 'Mid-Century Armchair',
            category: 'Living Room',
            price: 749,
            image: 'assets/products/armchair-1.jpg',
            images: [
                'assets/products/armchair-1.jpg',
                'assets/products/armchair-1-angle.jpg'
            ],
            description: 'Iconic mid-century design with walnut legs',
            detailedDescription: 'Step back in time with this authentic Mid-Century Armchair that captures the essence of 1950s design. The clean lines, tapered walnut legs, and button-tufted backrest are hallmarks of this timeless style. Generously padded for comfort and upholstered in durable fabric, this chair serves as both a functional seating option and a piece of art. Perfect for reading nooks, living rooms, or as an accent piece in any modern space.',
            specifications: {
                material: 'Walnut Wood, Premium Fabric',
                dimensions: '30"W x 32"D x 35"H',
                weight: '45 lbs',
                colors: ['Mustard Yellow', 'Teal', 'Burnt Orange']
            },
            featured: true
        },
        {
            id: 6,
            name: 'Marble Dining Table',
            category: 'Dining',
            price: 2199,
            image: 'assets/products/dining-table-1.jpg',
            images: [
                'assets/products/dining-table-1.jpg',
                'assets/products/dining-table-1-detail.jpg'
            ],
            description: 'Elegant marble top dining table seats 6-8 people',
            detailedDescription: 'Elevate your dining experience with this stunning marble dining table. The genuine marble top features beautiful natural veining that makes each piece unique. Supported by a solid brass-finished base, this table combines classical elegance with contemporary style. Whether hosting dinner parties or enjoying family meals, this table provides the perfect setting. The generous size comfortably seats 6-8 people, making it ideal for entertaining.',
            specifications: {
                material: 'Genuine Marble, Brass-Finished Metal',
                dimensions: '72"W x 42"D x 30"H',
                weight: '250 lbs',
                colors: ['Carrara White', 'Nero Marquina']
            },
            featured: false
        },
        {
            id: 7,
            name: 'Minimalist Desk',
            category: 'Office',
            price: 499,
            image: 'assets/products/armchair-1.jpg',
            images: [
                'assets/products/armchair-1.jpg'
            ],
            description: 'Clean-lined desk perfect for modern home office',
            detailedDescription: 'Create an inspiring workspace with this Minimalist Desk that embodies the "less is more" philosophy. The clean lines and uncluttered design help maintain focus and productivity. Crafted from high-quality materials with a smooth finish, this desk provides a spacious work surface while maintaining a compact footprint. Built-in cable management keeps your workspace tidy and organized. Perfect for home offices, studios, or compact living spaces.',
            specifications: {
                material: 'Engineered Wood, Powder-Coated Steel',
                dimensions: '55"W x 24"D x 29"H',
                weight: '55 lbs',
                colors: ['White', 'Natural Wood', 'Black']
            },
            featured: true
        },
        {
            id: 8,
            name: 'Floating Shelf Set',
            category: 'Storage',
            price: 179,
            image: 'assets/products/dining-table-1.jpg',
            images: [
                'assets/products/dining-table-1.jpg'
            ],
            description: 'Set of 3 floating shelves in various sizes',
            detailedDescription: 'Maximize your wall space with this versatile Floating Shelf Set. The set includes three shelves in complementary sizes, perfect for creating a dynamic display of books, photos, plants, and decorative objects. The hidden mounting system creates a sleek floating effect that adds modern sophistication to any room. Easy to install and incredibly sturdy, these shelves can hold substantial weight while maintaining their minimalist aesthetic.',
            specifications: {
                material: 'MDF with Wood Veneer',
                dimensions: 'Large: 36"W, Medium: 24"W, Small: 16"W',
                weight: '12 lbs (set)',
                colors: ['Walnut', 'White', 'Gray']
            },
            featured: false
        }
    ];

    getProducts(): Product[] {
        return this.products;
    }

    getFeaturedProducts(): Product[] {
        return this.products.filter(p => p.featured);
    }

    getProductById(id: number): Product | undefined {
        return this.products.find(p => p.id === id);
    }

    getProductsByCategory(category: string): Product[] {
        return this.products.filter(p => p.category === category);
    }
}
