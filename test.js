import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const password = "123456";

async function main() {
    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await prisma.user.create({
            data: {
                email: "test@example.com",
                name: "Test",
                password: hashedPassword,
            },
        });
        console.log("User created:", newUser);

        const isCorrect = await bcrypt.compare(password, newUser.password);
        console.log("Password is correct:", isCorrect);
    } catch (error) {
        console.error(error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
