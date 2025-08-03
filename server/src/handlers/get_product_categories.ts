
import { type ProductCategory } from '../schema';

export async function getProductCategories(): Promise<ProductCategory[]> {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is fetching all active product categories from the database.
    // Should return categories ordered by sort_order where is_active=true.
    return Promise.resolve([
        {
            id: 1,
            name: "Cocoa Liquor",
            description: "Pure cocoa mass dari biji kakao berkualitas premium",
            image_url: "/images/cocoa-liquor.jpg",
            sort_order: 1,
            is_active: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 2,
            name: "Cocoa Powder",
            description: "Bubuk kakao murni untuk aplikasi industri makanan",
            image_url: "/images/cocoa-powder.jpg",
            sort_order: 2,
            is_active: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 3,
            name: "Cocoa Butter",
            description: "Lemak kakao premium untuk cokelat dan kosmetik",
            image_url: "/images/cocoa-butter.jpg",
            sort_order: 3,
            is_active: true,
            created_at: new Date(),
            updated_at: new Date()
        }
    ] as ProductCategory[]);
}
