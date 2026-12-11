import { NextRequest } from "next/server";

import { verifyToken } from "@/lib/jwt";

import { initializeDatabase } from "@/database/initialize-database";

import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { AppError } from "@/comunes/errores/app.error";
import { authService } from "@/modulos/auth/auth.container";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

async function me(request: NextRequest) {

    const token = request.cookies.get("access_token")?.value;

    if (!token) {
        throw new AppError("No autenticado", 401);
    }

    const payload = await verifyToken(token);

    await initializeDatabase();

    const user = await authService.me(payload.sub);

    const response = RespuestaApi.exito(
        { user },
        "Usuario autenticado"
    );

    response.headers.set("Cache-Control", "no-store");

    return response;
}

export const GET = manejarRespuesta(me);