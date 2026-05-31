import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create example posts with integer IDs
  await prisma.post.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: 'First Post',
      content: 'This is an example post generated from `prisma/seed.ts`',
    },
  });

  await prisma.post.upsert({
    where: { id: 2 },
    update: {},
    create: {
      title: 'Second Post',
      content: 'Another example post',
    },
  });

  console.log('🌱 Seeded database successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });