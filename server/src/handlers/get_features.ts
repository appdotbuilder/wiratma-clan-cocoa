
import { type Feature } from '../schema';

export async function getFeatures(): Promise<Feature[]> {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is fetching all active features/value propositions from the database.
    // Should return features ordered by sort_order where is_active=true.
    return Promise.resolve([
        {
            id: 1,
            title: "Kualitas Premium",
            description: "Menggunakan biji kakao pilihan terbaik dengan standar internasional",
            icon_name: "quality-badge",
            image_url: null,
            sort_order: 1,
            is_active: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 2,
            title: "Proses Modern",
            description: "Teknologi pengolahan terdepan untuk hasil yang konsisten",
            icon_name: "factory",
            image_url: null,
            sort_order: 2,
            is_active: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 3,
            title: "Sertifikasi Lengkap",
            description: "Memenuhi standar HACCP, ISO, dan sertifikasi internasional lainnya",
            icon_name: "certificate",
            image_url: null,
            sort_order: 3,
            is_active: true,
            created_at: new Date(),
            updated_at: new Date()
        }
    ] as Feature[]);
}
