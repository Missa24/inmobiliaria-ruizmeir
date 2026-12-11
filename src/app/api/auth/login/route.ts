import {
    NextRequest,
} from "next/server";


import { initializeDatabase } from "@/database/initialize-database";

import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { LoginDto } from "@/modulos/auth/dto/login.dto";
import { authService } from "@/modulos/auth/auth.container";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

async function login(request: NextRequest) {

    await initializeDatabase();

    const body = await request.json();

    const validation = LoginDto.safeParse(body);

    if (!validation.success) {
        return RespuestaApi.error(
            "Datos de entrada inválidos",
            400,
            validation.error.flatten().fieldErrors
        );
    }

    const result = await authService.login(validation.data);

    const response = RespuestaApi.exito(
        {
            user: result.user,
        },
        "Inicio de sesión exitoso"
    );

    response.cookies.set("access_token", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 8,
    });

    return response;
}

export const POST = manejarRespuesta(login);