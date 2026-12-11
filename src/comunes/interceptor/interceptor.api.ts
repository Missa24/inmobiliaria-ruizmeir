
import { NextRequest, NextResponse } from "next/server";
import { RespuestaApi } from "../respuestas/respuesta.api";

type Manejador = (
    request: NextRequest,
    context: any
) => Promise<NextResponse>;

export function manejarRespuesta(
    manejador: Manejador
): Manejador {
    return async (request, context) => {
        try {
            return await manejador(request, context);
        } catch (error) {
            console.error("Error en API:", error);

            return RespuestaApi.error(
                "Error interno del servidor",
                500
            );
        }
    };
}
