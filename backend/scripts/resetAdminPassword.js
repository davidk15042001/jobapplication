const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const argon2 = require("argon2");
const dotenv = require("dotenv");

dotenv.config();

const NEW_PASSWORD = process.env.ADMIN_PASSWORD;

async function main() {
  const hash = await argon2.hash(NEW_PASSWORD, 10);

  await prisma.user.updateMany({
    where: { role: "ADMIN" },
    data: { password: hash },
  });

  console.log("Admin password updated");
}

main()
  .catch(console.error)
  .finally(() => process.exit());