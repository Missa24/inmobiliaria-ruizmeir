
import { NextRequest, NextResponse } from "next/server";
import { RespuestaApi } from "../respuestas/respuesta.api";
import { AppError } from "../errores/app.error";

type Manejador<TContext = unknown> = (
    request: NextRequest,
    context: TContext
) => Promise<NextResponse>;

export function manejarRespuesta<TContext = unknown>(
    manejador: Manejador<TContext>
) {
    return async (
        request: NextRequest,
        context: TContext
    ): Promise<NextResponse> => {

        try {
            return await manejador(request, context);

        } catch (error) {

            console.error("Error en API:", error);

            if (error instanceof AppError) {
                return RespuestaApi.error(
                    error.message,
                    error.statusCode
                );
            }

            return RespuestaApi.error(
                "Error interno del servidor",
                500
            );
        }
    };
}
