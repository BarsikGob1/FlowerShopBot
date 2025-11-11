import { db } from "./db";
import { products } from "@shared/schema";

const sampleProducts = [
  {
    name: "Букет розовых роз Premium",
    description: "Роскошный букет из 12 свежих розовых роз с зеленью. Идеально для романтического подарка.",
    price: "2990",
    imageUrl: "/generated_images/Pink_roses_bouquet_premium_90fdb6c3.png",
    category: "Розы",
    inStock: true,
    featured: true,
  },
  {
    name: "Весенний микс",
    description: "Яркий весенний букет из тюльпанов, ромашек, гвоздик и ирисов. Радость и свежесть в каждом цветке.",
    price: "2490",
    imageUrl: "/generated_images/Spring_mixed_bouquet_colorful_c304c692.png",
    category: "Микс",
    inStock: true,
    featured: true,
  },
  {
    name: "Белые лилии",
    description: "Элегантная композиция из белых ориентальных лилий в современной вазе. Символ чистоты и утонченности.",
    price: "3490",
    imageUrl: "/generated_images/White_lilies_elegant_arrangement_3dc07339.png",
    category: "Лилии",
    inStock: true,
    featured: true,
  },
  {
    name: "Классика - 12 красных роз",
    description: "Традиционный букет из дюжины красных роз. Вечная классика для выражения любви.",
    price: "3290",
    imageUrl: "/generated_images/Red_roses_classic_dozen_a0f7a1c7.png",
    category: "Розы",
    inStock: true,
    featured: true,
  },
  {
    name: "Лавандовый букет",
    description: "Нежный букет из сушеной лаванды и фиолетовых цветов. Прованский стиль для уютного дома.",
    price: "1990",
    imageUrl: "/generated_images/Lavender_purple_dried_bouquet_67e59f0a.png",
    category: "Сухоцветы",
    inStock: true,
    featured: false,
  },
  {
    name: "Солнечные подсолнухи",
    description: "Яркие желтые подсолнухи, которые дарят радость и позитив. Отличный подарок на любой праздник.",
    price: "2290",
    imageUrl: "/generated_images/Sunflowers_bright_cheerful_bouquet_25de5aee.png",
    category: "Микс",
    inStock: true,
    featured: false,
  },
  {
    name: "Орхидеи в горшке",
    description: "Роскошные розово-белые орхидеи фаленопсис в элегантном белом горшке. Долговечный подарок.",
    price: "4990",
    imageUrl: "/generated_images/Orchids_luxury_pink_white_8291add4.png",
    category: "Микс",
    inStock: true,
    featured: false,
  },
  {
    name: "Нежные пионы",
    description: "Пастельный букет из розовых пионов и садовых роз. Романтика и нежность в каждом лепестке.",
    price: "3890",
    imageUrl: "/generated_images/Peonies_pastel_pink_romantic_fcefb58d.png",
    category: "Пионы",
    inStock: true,
    featured: false,
  },
];

async function seed() {
  console.log("Seeding database...");
  
  try {
    const existingProducts = await db.select().from(products);
    
    if (existingProducts.length > 0) {
      console.log("Database already seeded, skipping...");
      return;
    }

    await db.insert(products).values(sampleProducts);
    console.log(`Successfully seeded ${sampleProducts.length} products`);
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("Seed completed successfully");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
