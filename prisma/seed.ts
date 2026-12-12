import "dotenv/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaNeon({
  connectionString: process.env["DATABASE_URL"],
});
const prisma = new PrismaClient({ adapter });

const expenseCategories = [
  "Groceries",
  "Dining",
  "Subscriptions",
  "Shopping",
  "Fun",
  "Transportation",
  "Borrowed",
  "Other",
];

const incomeCategories = ["Paycheck", "Gifts", "Surveys", "Allowances"];

async function main() {
  for (const name of expenseCategories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name, type: "EXPENSE" },
    });
  }
  for (const name of incomeCategories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name, type: "INCOME" },
    });
  }
  console.log(
    `Seeded ${expenseCategories.length + incomeCategories.length} categories`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());