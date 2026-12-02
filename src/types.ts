export type Product = { id: string; name: string; price: number; artisanId: string; category: string; art: string; colors: string[]; materials: string; story: string; available: boolean; image?: string }
export type Artisan = { id: string; name: string; location: string; region: string; speciality: string; category: string; story: string; image?: string }
export type Category = { id: string; name: string; art: string; colors: string[] }
export type Enquiry = { id: string; productId: string; productName: string; name: string; contact: string; message: string; date: string; replied: boolean }
