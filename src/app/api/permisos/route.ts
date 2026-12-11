import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { permisoService } from "@/modulos/permisos/permiso.container";
import { CrearPermisoDto } from "@/modulos/permisos/dtos/crear-permiso.dto";

async function listar(_request: NextRequest) {

    await initializeDatabase();

    const permisos = await permisoService.listar();

    return RespuestaApi.exito(
        permisos,
        "Permisos obtenidos correctamente"
    );
}

async function crear(request: NextRequest) {

    await initializeDatabase();

    const body = await request.json();

    const validation = CrearPermisoDto.safeParse(body);

    if (!validation.success) {
        return RespuestaApi.error(
            "Datos de entrada inválidos",
            400,
            validation.error.flatten().fieldErrors
        );
    }

    const permiso = await permisoService.crear(validation.data);

    return RespuestaApi.exito(
        permiso,
        "Permiso creado correctamente",
        201
    );
}

export const GET = manejarRespuesta(listar);
export const POST = manejarRespuesta(crear);