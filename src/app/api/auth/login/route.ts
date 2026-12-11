import { NextRequest, NextResponse } from "next/server";

import { AppDataSource } from "@/database/data-source";
import { LoginDto } from "@/modulos/auth/dto/login.dto";
import { authService } from "@/modulos/auth/auth.container";
import { initializeDatabase } from "@/database/initialize-database";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {

    try {
        const body = await request.json();

        const validation = LoginDto.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    message: "Datos inválidos",
                    errors: validation.error.flatten().fieldErrors,
                },
                { status: 400 }
            );
        }

        await initializeDatabase();

        const result = await authService.login(validation.data);

        const response = NextResponse.json({
            message: "Inicio de sesión exitoso",
            data: {
                user: result.user,
            },
        });

        response.cookies.set("access_token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 8,
        });

        return response;

    } catch (error) {

        const message = error instanceof Error
            ? error.message
            : "Error interno del servidor";

        if (message === "Credenciales incorrectas" || message === "Usuario inactivo") {
            return NextResponse.json({ message }, { status: 401 });
        }

        console.error("LOGIN_ERROR:", error);

        return NextResponse.json(
            { message: "Error interno del servidor" },
            { status: 500 }
        );
    }
}