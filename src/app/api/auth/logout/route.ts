import { NextResponse } from "next/server";

import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";

export async function POST() {

    const response = RespuestaApi.exito(
        null,
        "Sesión cerrada correctamente"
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