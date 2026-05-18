import { prisma } from "./prisma";
import bcrypt from "bcrypt";

async function main() {
    const hashedPassword = await bcrypt.hash("password123", 10);

    const user = await prisma.user.create({
        data: {
            name: "admin",
            email: "admin@personalweb.com",
            password: hashedPassword,
            userProfile: {
                create: {
                    address: "Bandung, West Java, Indonesia",
                    role: 'ADMIN'
                }
            }
        },
        include: {
            userProfile: true
        }

    });

    console.log("Created user:", user);

    const allUsers = await prisma.user.findMany({
        include: {
            userProfile: true,
        },
    });
    console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });