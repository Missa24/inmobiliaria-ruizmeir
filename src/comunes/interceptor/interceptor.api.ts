import {
    NextRequest,
    NextResponse,
} from "next/server";

import { RespuestaApi } from "../respuestas/respuesta.api";
import { AppError } from "../errores/app.error";

type Manejador = (
    request: NextRequest
) => Promise<NextResponse>;

export function manejarRespuesta(
    manejador: Manejador
): Manejador {

    return async (request) => {
        try {
            return await manejador(request);

        } catch (error) {

            if (error instanceof AppError) {
                return RespuestaApi.error(
                    error.message,
                    error.statusCode
                );
            }

            console.error("Error en API:", error);

            return RespuestaApi.error(
                "Error interno del servidor",
                500
            );
        }
    };
}