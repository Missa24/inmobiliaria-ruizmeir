
import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { propiedadService } from "@/modulos/propiedades/propiedad.container";
import { CrearPropiedadDto } from "@/modulos/propiedades/dtos/crear-propiedad.dto";

async function listar() {

    await initializeDatabase();

    const propiedades = await propiedadService.listar();

    return RespuestaApi.exito(
        propiedades,
        "Propiedades obtenidas correctamente"
    );
}

async function crear(request: NextRequest) {

    await initializeDatabase();

    const body = await request.json();

    const validation = CrearPropiedadDto.safeParse(body);

    if (!validation.success) {
        return RespuestaApi.error(
            "Datos de entrada inválidos",
            400,
            validation.error.flatten().fieldErrors
        );
    }

    // Temporalmente público: usuario de prueba.
    // Después se obtendrá desde el JWT.
    const usuarioId = body.usuarioPublicacionId;

    if (!usuarioId) {
        return RespuestaApi.error(
            "Debe indicar el usuario publicador",
            400
        );
    }

    const propiedad = await propiedadService.crear(
        validation.data,
        usuarioId
    );

    return RespuestaApi.exito(
        propiedad,
        "Propiedad creada correctamente",
        201
    );
}

export const GET = manejarRespuesta(listar);
export const POST = manejarRespuesta(crear);
