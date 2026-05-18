import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, password, address = "" } = body;

        if (!email || !password || !name) {
            return NextResponse.json({ message: "Missing required fields (name, email, password)" }, { status: 400 });
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return NextResponse.json({ message: "User with this email already exists" }, { status: 409 });
        }

        // Hash the password securely with bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user along with profile in Prisma
        const newUser = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                userProfile: {
                    create: {
                        address,
                        role: "FREE"
                    }
                }
            },
            select: {
                id: true,
                name: true,
                email: true,
            }
        });

        return NextResponse.json({
            message: "User registered successfully",
            user: newUser
        }, { status: 201 });
    } catch (error: any) {
        console.error("Registration Error:", error);
        return NextResponse.json({ message: "Internal server error during registration" }, { status: 500 });
    }
}
