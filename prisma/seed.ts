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

async function main(){
  const email = process.env["SEED_USER_EMAIL"];
  if(!email){
    throw new Error("Set SEED_USER_EMAIL in .env first");
  }

  const user = await prisma.user.upsert({
    where: { email },
    update:{},
    create: { email, passwordHash: "not-a-real-hash"}
  });

  const accounts = [
    {name: "Checking", type: "CHECKING"},
    { name: "Savings", type: "SAVINGS"},
    { name: "Credit Card", type: "CREDIT_CARD"},
  ] as const;

  for (const account of accounts){
    const existing = await prisma.account.findFirst({
      where: { userId: user.id, name: account.name},
    })
    if (!existing) {
      await prisma.account.create({
        data: {userId: user.id, name: account.name, type: account.type},
      });
    }
  }

  for(const name of expenseCategories){
    await prisma.category.upsert({
      where: { userId_name: {userId: user.id, name} },
      update: {},
      create: { userId: user.id, name, type: "EXPENSE" },
    });
  }
  for (const name of incomeCategories) {
    await prisma.category.upsert({
      where: { userId_name: { userId: user.id, name } },
      update: {},
      create: { userId: user.id, name, type: "INCOME" },
    });
  }

  console.log(
    `Seeded 1 user, ${accounts.length} accounts, ${
      expenseCategories.length + incomeCategories.length
    } categories`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
  