import { NextRequest } from "next/server";

import { initializeDatabase } from "@/database/initialize-database";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

import { revisionPropiedadService } from "@/modulos/revisiones-propiedades/revision-propiedad.container";
import { AprobarPropiedadDto } from "@/modulos/revisiones-propiedades/dtos/aprobar-propiedad.dto";

async function aprobar(request: NextRequest) {

    await initializeDatabase();

    const body = await request.json();

    const validation = AprobarPropiedadDto.safeParse(body);

    if (!validation.success) {
        return RespuestaApi.error(
            "Datos de entrada inválidos",
            400,
            validation.error.flatten().fieldErrors
        );
    }

    const revision = await revisionPropiedadService.aprobar(
        validation.data.propiedadId
    );

    return RespuestaApi.exito(
        revision,
        "Propiedad aprobada correctamente"
    );
}

export const PATCH = manejarRespuesta(aprobar);