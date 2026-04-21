import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

const pool = new pg.Pool({ connectionString: process.env.DIRECT_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function verifyQuestions() {
  console.log('🔍 Verifying category questions...\n');

  try {
    // Get all categories with questions
    const categories = await prisma.category.findMany({
      include: {
        questions: {
          include: {
            options: {
              orderBy: { order: 'asc' },
            },
          },
          orderBy: { step: 'asc' },
        },
      },
    });

    for (const category of categories) {
      console.log(`\n📦 Category: ${category.name} (${category.slug})`);
      console.log(`   Questions: ${category.questions.length}`);

      for (const question of category.questions) {
        console.log(`\n   ❓ ${question.step}: ${question.question}`);
        console.log(`      Type: ${question.type}`);
        console.log(`      Options: ${question.options.length}`);
        
        question.options.forEach((opt, idx) => {
          console.log(`         ${idx + 1}. ${opt.label} ${opt.icon ? opt.icon : ''}`);
        });
      }
    }

    console.log('\n\n✅ Verification complete!');
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

verifyQuestions();
