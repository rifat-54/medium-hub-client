export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    blogCount: number;
    createdAt: string;
}