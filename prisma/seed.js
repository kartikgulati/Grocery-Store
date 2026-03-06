const { PrismaClient } = require('@prisma/client');
const bcryptjs = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  const hashedPassword = await bcryptjs.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: 'Admin',
      password: hashedPassword,
      role: 'admin',
    },
  });

  console.log('✅ Admin user created:', admin.email);

  const bakeryItems = [
    // (same items as in seed.ts) -- include a subset to keep short
    {
      slug: 'sourdough-bread',
      name: 'Artisan Sourdough Bread',
      description: 'Traditional European sourdough with crispy crust',
      longDescription:
        'Freshly baked sourdough bread using traditional European methods. Made with organic flour and natural fermentation.',
      price: 5.99,
      images: ['https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=400&fit=crop'],
      tags: ['New', 'Popular'],
      isNew: true,
      isAvailable: true,
      ingredients: 'Flour, water, salt, sourdough starter',
      allergens: 'Gluten',
    },
    {
      slug: 'chocolate-croissant',
      name: 'Chocolate Croissant',
      description: 'Buttery French pastry with rich chocolate filling',
      longDescription:
        'Authentic pain au chocolat with premium Belgian chocolate. Made fresh daily with laminated dough.',
      price: 3.99,
      images: ['https://images.unsplash.com/photo-1527521013268-bb4d9b2b0b4c?w=400&h=400&fit=crop'],
      tags: ['Popular'],
      isNew: false,
      isAvailable: true,
      ingredients: 'Flour, butter, chocolate, milk, eggs, sugar',
      allergens: 'Gluten, dairy, eggs',
    }
  ];

  for (const item of bakeryItems) {
    await prisma.bakeryItem.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    });
  }

  console.log(`✅ ${bakeryItems.length} bakery items seeded`);

  console.log('🌱 Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
