import { PrismaClient } from "@prisma/client";
import bcryptjs from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

  const hashedPassword = await bcryptjs.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Admin",
      password: hashedPassword,
      role: "admin",
    },
  });

  console.log("✅ Admin user created:", admin.email);

  // Seed bakery items
  const bakeryItems = [
    {
      slug: "sourdough-bread",
      name: "Artisan Sourdough Bread",
      description: "Traditional European sourdough with crispy crust",
      longDescription:
        "Freshly baked sourdough bread using traditional European methods. Made with organic flour and natural fermentation.",
      price: 5.99,
      images: [
        "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=400&fit=crop",
      ],
      tags: ["New", "Popular"],
      isNew: true,
      isAvailable: true,
      ingredients: "Flour, water, salt, sourdough starter",
      allergens: "Gluten",
    },
    {
      slug: "chocolate-croissant",
      name: "Chocolate Croissant",
      description: "Buttery French pastry with rich chocolate filling",
      longDescription:
        "Authentic pain au chocolat with premium Belgian chocolate. Made fresh daily with laminated dough.",
      price: 3.99,
      images: [
        "https://images.unsplash.com/photo-1527521013268-bb4d9b2b0b4c?w=400&h=400&fit=crop",
      ],
      tags: ["Popular"],
      isNew: false,
      isAvailable: true,
      ingredients: "Flour, butter, chocolate, milk, eggs, sugar",
      allergens: "Gluten, dairy, eggs",
    },
    {
      slug: "rye-bread",
      name: "Dark Rye Bread",
      description: "European dark rye with caraway seeds",
      longDescription:
        "Traditional dark rye bread imported from Eastern Europe. Hearty and full of flavor with a dense crumb.",
      price: 4.49,
      images: [
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",
      ],
      tags: ["Seasonal"],
      isNew: false,
      isAvailable: true,
      ingredients: "Rye flour, wheat flour, water, salt, caraway seeds",
      allergens: "Gluten",
    },
    {
      slug: "fresh-bagels",
      name: "Fresh Bagels",
      description: "Traditional boiled bagels, multiple flavors",
      longDescription:
        "Freshly boiled and baked bagels available in plain, sesame, poppy seed, and everything flavors.",
      price: 2.99,
      images: [
        "https://images.unsplash.com/photo-1585239341710-4913d3e3a57e?w=400&h=400&fit=crop",
      ],
      tags: ["New"],
      isNew: true,
      isAvailable: true,
      ingredients: "Flour, water, salt, yeast, sesame/poppy seeds (varies)",
      allergens: "Gluten, may contain sesame",
    },
    {
      slug: "swiss-rolls",
      name: "Swiss Rolls Assorted",
      description: "Classic Swiss rolls with jam and cream",
      longDescription:
        "Soft, fluffy Swiss rolls filled with jam and topped with desiccated coconut. Available in multiple flavors.",
      price: 4.99,
      images: [
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
      ],
      tags: ["Popular"],
      isNew: false,
      isAvailable: true,
      ingredients: "Flour, eggs, sugar, butter, jam, coconut",
      allergens: "Gluten, eggs, dairy, may contain nuts",
    },
    {
      slug: "polish-paczki",
      name: "Polish Paczki Donuts",
      description: "Fried Polish pastries filled with fruit jam",
      longDescription:
        "Authentic Polish paczki donuts filled with plum or rose jam. Only available on weekends.",
      price: 3.49,
      images: [
        "https://images.unsplash.com/photo-1585518419759-d48efb378b37?w=400&h=400&fit=crop",
      ],
      tags: ["Seasonal", "New"],
      isNew: true,
      isAvailable: true,
      ingredients: "Flour, eggs, sugar, butter, jam, powdered sugar",
      allergens: "Gluten, eggs, dairy",
    },
    {
      slug: "focaccia-rosemary",
      name: "Focaccia with Rosemary & Olives",
      description: "Italian flatbread with aromatic herbs",
      longDescription:
        "Traditional Italian focaccia topped with fresh rosemary, sea salt, and Kalamata olives.",
      price: 5.49,
      images: [
        "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=400&fit=crop",
      ],
      tags: ["Popular"],
      isNew: false,
      isAvailable: true,
      ingredients: "Flour, olive oil, water, rosemary, olives, salt",
      allergens: "Gluten",
    },
    {
      slug: "multigrain-loaf",
      name: "Multigrain Health Loaf",
      description: "Nutritious loaf with seeds and whole grains",
      longDescription:
        "Wholesome multigrain loaf packed with sunflower seeds, flax seeds, oats, and whole wheat.",
      price: 6.49,
      images: [
        "https://images.unsplash.com/photo-1599599810694-b3fa999015b0?w=400&h=400&fit=crop",
      ],
      tags: ["New", "Health"],
      isNew: true,
      isAvailable: true,
      ingredients:
        "Whole wheat flour, oats, sunflower seeds, flax seeds, sesame seeds, water, salt",
      allergens: "Gluten, may contain tree nuts",
    },
    {
      slug: "custard-cream-cake",
      name: "Custard Cream Cake",
      description: "Light sponge cake with custard filling",
      longDescription:
        "Delicate sponge cake layers with rich custard cream filling. Perfect for special occasions or custom orders.",
      price: 24.99,
      images: [
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
      ],
      tags: ["Custom"],
      isNew: false,
      isAvailable: true,
      ingredients: "Flour, eggs, sugar, butter, custard powder, milk",
      allergens: "Gluten, eggs, dairy",
    },
    {
      slug: "german-pretzels",
      name: "German Pretzels",
      description: "Authentic soft pretzels with sea salt",
      longDescription:
        "Traditional Bavarian-style soft pretzels with coarse sea salt. Perfect with mustard or cheese dip.",
      price: 2.49,
      images: [
        "https://images.unsplash.com/photo-1585964694544-8e87e5b08d7a?w=400&h=400&fit=crop",
      ],
      tags: ["Popular"],
      isNew: false,
      isAvailable: true,
      ingredients: "Flour, water, butter, yeast, salt, sesame seeds",
      allergens: "Gluten, may contain sesame",
    },
    {
      slug: "danish-pastries",
      name: "Assorted Danish Pastries",
      description: "Variety of French & Danish pastries",
      longDescription:
        "Beautiful assortment of Danish pastries with different fillings: apple, custard, and cherry.",
      price: 4.99,
      images: [
        "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=400&fit=crop",
      ],
      tags: ["Assorted"],
      isNew: false,
      isAvailable: true,
      ingredients: "Flour, butter, sugar, eggs, various fillings",
      allergens: "Gluten, dairy, eggs, may contain nuts",
    },
    {
      slug: "pumpernickel",
      name: "Pumpernickel Bread",
      description: "Traditional dark German bread",
      longDescription:
        "Authentic pumpernickel from Germany. Dense, dark bread with a slightly sweet taste.",
      price: 5.99,
      images: [
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",
      ],
      tags: ["Imported"],
      isNew: false,
      isAvailable: true,
      ingredients: "Rye flour, wheat flour, water, salt, molasses",
      allergens: "Gluten",
    },
  ];

  for (const item of bakeryItems) {
    await prisma.bakeryItem.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    });
  }

  console.log(`✅ ${bakeryItems.length} bakery items seeded`);

  console.log("🌱 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
