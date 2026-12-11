import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { revisionPropiedadService } from "@/modulos/revisiones-propiedades/revision-propiedad.container";

interface Contexto {
    params: Promise<{
        propiedadId: string;
    }>;
}

async function buscar(
    _request: NextRequest,
    context: Contexto
) {
    await initializeDatabase();

    const { propiedadId } = await context.params;

    const revisiones =
        await revisionPropiedadService.buscarPorPropiedad(propiedadId);

    return RespuestaApi.exito(
        revisiones,
        "Historial obtenido correctamente"
    );
}

export const GET = manejarRespuesta(buscar);