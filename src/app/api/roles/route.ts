import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { rolService } from "@/modulos/roles/rol.container";
import { CrearRolDto } from "@/modulos/roles/dtos/crear-rol.dto";

async function listar(_request: NextRequest) {

    await initializeDatabase();

    const roles = await rolService.listar();

    return RespuestaApi.exito(
        roles,
        "Roles obtenidos correctamente"
    );
}

async function crear(request: NextRequest) {

    await initializeDatabase();

    const body = await request.json();

    const validation = CrearRolDto.safeParse(body);

    if (!validation.success) {
        return RespuestaApi.error(
            "Datos de entrada inválidos",
            400,
            validation.error.flatten().fieldErrors
        );
    }

    const rol = await rolService.crear(validation.data);

    return RespuestaApi.exito(
        rol,
        "Rol creado correctamente",
        201
    );
}

export const GET = manejarRespuesta(listar);
export const POST = manejarRespuesta(crear);