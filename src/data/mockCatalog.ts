// Cây danh mục 3 cấp + hàm tạo sản phẩm giả theo seed

export type Product = {
  id: string;
  name: string;
  brand?: string;
  image: string;
  images?: string[];
  price: number;
  compareAt?: number;
  discountPercent?: number;
  rating?: number;
  ratingCount?: number;
};

export type CatNode = {
  id: string;
  name: string;
  children?: CatNode[];
};

export const tree: CatNode[] = [
  {
    id: "trangdiem",
    name: "Trang điểm",
    children: [
      {
        id: "trangdiemmat",
        name: "Trang điểm mắt",
        children: [
          { id: "cushion", name: "Cushion" },
          { id: "foundation", name: "Kem nền" },
          { id: "powder", name: "Phấn phủ" },
        ],
      },
      {
        id: "trangdiemmo",
        name: "Trang điểm môi",
        children: [
          { id: "lipstick", name: "Son thỏi" },
          { id: "lipcream", name: "Son kem" },
        ],
      },
    ],
  },
  {
    id: "duongda",
    name: "Dưỡng da",
    children: [
      {
        id: "chongnang",
        name: "Chống nắng",
        children: [
          { id: "spf30", name: "SPF 30" },
          { id: "spf50", name: "SPF 50+" },
        ],
      },
      {
        id: "duongam",
        name: "Dưỡng ẩm",
        children: [
          { id: "cream", name: "Kem dưỡng" },
          { id: "serum", name: "Serum" },
        ],
      },
    ],
  },
];

const VND = (n: number) => n; // giữ số, format ở UI

export function makeProducts(seed: string, count = 12): Product[] {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${seed}-${i + 1}`,
    name: `${seed.toUpperCase()} – Sản phẩm ${i + 1}`,
    brand: i % 2 ? "Lani Beauty" : "The Ordinary",
    image: `https://picsum.photos/seed/${encodeURIComponent(seed)}-${i}/900/900`,
    images: Array.from({ length: 4 }).map(
      (_, k) => `https://picsum.photos/seed/${encodeURIComponent(seed)}-${i}-${k}/1000/1000`
    ),
    price: VND(250_000 + i * 25_000),
    compareAt: VND(300_000 + i * 25_000),
    discountPercent: i % 3 === 0 ? 15 : undefined,
    rating: 4 + (i % 5) * 0.1,
    ratingCount: 100 + i * 2,
  }));
}

// Lấy sản phẩm theo cấp
export const queryByParent = (parentId: string) => makeProducts(`P-${parentId}`, 12);
export const queryByChild = (childId: string) => makeProducts(`C-${childId}`, 12);
export const queryBySub = (subId: string) => makeProducts(`S-${subId}`, 12);
export const queryById = (id: string): Product => ({
  id,
  name: `Sản phẩm #${id}`,
  brand: "CLUB CLIO",
  image: `https://picsum.photos/seed/${encodeURIComponent(id)}/1000/1000`,
  images: Array.from({ length: 4 }).map(
    (_, i) => `https://picsum.photos/seed/${encodeURIComponent(id)}-${i}/1000/1000`
  ),
  price: 579_000,
  compareAt: 679_000,
  discountPercent: 12,
  rating: 4.6,
  ratingCount: 128,
});
