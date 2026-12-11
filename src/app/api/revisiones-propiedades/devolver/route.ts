import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { revisionPropiedadService } from "@/modulos/revisiones-propiedades/revision-propiedad.container";
import { DevolverPropiedadDto } from "@/modulos/revisiones-propiedades/dtos/devolver-propiedad.dto";

async function devolver(request: NextRequest) {

    await initializeDatabase();

    const body = await request.json();

    const validation = DevolverPropiedadDto.safeParse(body);

    if (!validation.success) {
        return RespuestaApi.error(
            "Datos de entrada inválidos",
            400,
            validation.error.flatten().fieldErrors
        );
    }

    const revision = await revisionPropiedadService.devolver(
        validation.data.propiedadId,
        validation.data.observacion
    );

    return RespuestaApi.exito(
        revision,
        "Propiedad devuelta correctamente"
    );
}

export const PATCH = manejarRespuesta(devolver);