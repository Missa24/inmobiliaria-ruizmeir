
import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { propiedadService } from "@/modulos/propiedades/propiedad.container";
import { ActualizarPropiedadDto } from "@/modulos/propiedades/dtos/actualizar-propiedad.dto";

interface Contexto {
    params: Promise<{ id: string }>;
}

async function buscar(
    _request: NextRequest,
    context: Contexto
) {

    await initializeDatabase();

    const { id } = await context.params;

    const propiedad = await propiedadService.buscarPorId(id);

    return RespuestaApi.exito(
        propiedad,
        "Propiedad encontrada"
    );
}

async function actualizar(
    request: NextRequest,
    context: Contexto
) {

    await initializeDatabase();

    const { id } = await context.params;
    const body = await request.json();

    const validation = ActualizarPropiedadDto.safeParse(body);

    if (!validation.success) {
        return RespuestaApi.error(
            "Datos de entrada inválidos",
            400,
            validation.error.flatten().fieldErrors
        );
    }

    const propiedad = await propiedadService.actualizar(
        id,
        validation.data
    );

    return RespuestaApi.exito(
        propiedad,
        "Propiedad actualizada correctamente"
    );
}

async function eliminar(
    _request: NextRequest,
    context: Contexto
) {

    await initializeDatabase();

    const { id } = await context.params;

    const resultado = await propiedadService.eliminar(id);

    return RespuestaApi.exito(
        resultado,
        "Propiedad eliminada correctamente"
    );
}

export const GET = manejarRespuesta(buscar);
export const PATCH = manejarRespuesta(actualizar);
export const DELETE = manejarRespuesta(eliminar);
