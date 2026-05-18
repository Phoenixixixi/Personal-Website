import { signIn, signOut } from "next-auth/react";

export class AuthUser {
    private email: string;
    private password: string;

    constructor(email: string, password: string) {
        this.email = email;
        this.password = password;
    }

    public async handleLogin(redirect: boolean = true, callbackUrl: string = "/dashboard") {
        return await signIn("credentials", {
            email: this.email,
            password: this.password,
            redirect,
            callbackUrl,
        });
    }

    public async handleRegister(name: string, address: string = "") {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name,
                email: this.email,
                password: this.password,
                address,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed");
        }

        return data;
    }

    public static async handleSignOut(callbackUrl: string = "/login") {
        await signOut({ callbackUrl });
    }
}