import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { rolService } from "@/modulos/roles/rol.container";
import { ActualizarRolDto } from "@/modulos/roles/dtos/actualizar-rol.dto";

interface Contexto {
    params: Promise<{
        id: string;
    }>;
}

async function buscar(
    _request: NextRequest,
    context: Contexto
) {

    await initializeDatabase();

    const { id } = await context.params;

    const rol = await rolService.buscarPorId(id);

    return RespuestaApi.exito(
        rol,
        "Rol obtenido correctamente"
    );
}

async function actualizar(
    request: NextRequest,
    context: Contexto
) {

    await initializeDatabase();

    const { id } = await context.params;

    const body = await request.json();

    const validation = ActualizarRolDto.safeParse(body);

    if (!validation.success) {
        return RespuestaApi.error(
            "Datos de entrada inválidos",
            400,
            validation.error.flatten().fieldErrors
        );
    }

    const rol = await rolService.actualizar(
        id,
        validation.data
    );

    return RespuestaApi.exito(
        rol,
        "Rol actualizado correctamente"
    );
}

async function eliminar(
    _request: NextRequest,
    context: Contexto
) {

    await initializeDatabase();

    const { id } = await context.params;

    const resultado = await rolService.eliminar(id);

    return RespuestaApi.exito(
        resultado,
        "Rol eliminado correctamente"
    );
}

export const GET = manejarRespuesta(buscar);
export const PUT = manejarRespuesta(actualizar);
export const DELETE = manejarRespuesta(eliminar);