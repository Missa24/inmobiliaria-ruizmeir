import { NextResponse } from "next/server";

interface OpcionesRespuesta<T> {
    success: boolean;
    message: string;
    data: T | null;
    statusCode: number;
}

export class RespuestaApi {

    static exito<T>(
        data: T,
        message = "Operación realizada correctamente",
        statusCode = 200
    ) {
        return NextResponse.json(
            {
                success: true,
                message,
                data,
                statusCode,
            } satisfies OpcionesRespuesta<T>,
            { status: statusCode }
        );
    }

    static error<T = null>(
        message: string,
        statusCode = 500,
        data: T | null = null
    ) {
        return NextResponse.json(
            {
                success: false,
                message,
                data,
                statusCode,
            } satisfies OpcionesRespuesta<T>,
            { status: statusCode }
        );
    }
}