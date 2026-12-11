import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { permisoService } from "@/modulos/permisos/permiso.container";
import { ActualizarPermisoDto } from "@/modulos/permisos/dtos/actualizar-permiso.dto";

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

    const permiso = await permisoService.buscarPorId(id);

    return RespuestaApi.exito(
        permiso,
        "Permiso obtenido correctamente"
    );
}

async function actualizar(
    request: NextRequest,
    context: Contexto
) {

    await initializeDatabase();

    const { id } = await context.params;

    const body = await request.json();

    const validation = ActualizarPermisoDto.safeParse(body);

    if (!validation.success) {
        return RespuestaApi.error(
            "Datos de entrada inválidos",
            400,
            validation.error.flatten().fieldErrors
        );
    }

    const permiso = await permisoService.actualizar(
        id,
        validation.data
    );

    return RespuestaApi.exito(
        permiso,
        "Permiso actualizado correctamente"
    );
}

async function eliminar(
    _request: NextRequest,
    context: Contexto
) {

    await initializeDatabase();

    const { id } = await context.params;

    const resultado = await permisoService.eliminar(id);

    return RespuestaApi.exito(
        resultado,
        "Permiso eliminado correctamente"
    );
}

export const GET = manejarRespuesta(buscar);
export const PUT = manejarRespuesta(actualizar);
export const DELETE = manejarRespuesta(eliminar);