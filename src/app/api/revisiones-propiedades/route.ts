import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { revisionPropiedadService } from "@/modulos/revisiones-propiedades/revision-propiedad.container";

async function listar(_request: NextRequest) {

    await initializeDatabase();

    const revisiones = await revisionPropiedadService.listar();

    return RespuestaApi.exito(
        revisiones,
        "Revisiones obtenidas correctamente"
    );
}

export const GET = manejarRespuesta(listar);