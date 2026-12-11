import { NextRequest, NextResponse } from "next/server";

import { AppDataSource } from "@/database/data-source";
import { verifyToken } from "@/lib/jwt";
import { authService } from "@/modulos/auth/auth.container";
import { initializeDatabase } from "@/database/initialize-database";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {

    try {
        const token = request.cookies.get("access_token")?.value;

        if (!token) {
            return NextResponse.json(
                { message: "No autenticado" },
                { status: 401 }
            );
        }

        const payload = await verifyToken(token);

        await initializeDatabase();

        const user = await authService.me(payload.sub);

        return NextResponse.json(
            {
                message: "Usuario autenticado",
                data: { user },
            },
            {
                status: 200,
                headers: {
                    "Cache-Control": "no-store",
                },
            }
        );

    } catch (error) {

        console.error("AUTH_ME_ERROR:", error);

        const response = NextResponse.json(
            { message: "Sesión inválida o expirada" },
            { status: 401 }
        );

        response.cookies.set("access_token", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 0,
        });

        return response;
    }
}