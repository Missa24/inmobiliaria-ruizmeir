
import { AppError } from "@/comunes/errores/app.error";

import {
    EstadoPublicacion,
} from "@/modulos/propiedades/entidades/propiedad.entity";

import { IPropiedadRepository } from "@/modulos/propiedades/interface/propiedad-repository.interface";

import { IRevisionPropiedadRepository } from "../interface/revision-propiedad-repository.interface";

export class RevisionPropiedadService {

    constructor(
        private readonly revisionRepository: IRevisionPropiedadRepository,
        private readonly propiedadRepository: IPropiedadRepository
    ) { }

    async listar() {
        return await this.revisionRepository.listar();
    }

    async buscarPorPropiedad(propiedadId: string) {
        return await this.revisionRepository.buscarPorPropiedad(
            propiedadId
        );
    }

    async aprobar(propiedadId: string) {
        const propiedad = await this.propiedadRepository.buscarPorId(
            propiedadId
        );

        if (!propiedad) {
            throw new AppError("Propiedad no encontrada", 404);
        }

        if (
            propiedad.estadoPublicacion !== EstadoPublicacion.PENDIENTE
        ) {
            throw new AppError(
                "La propiedad no está pendiente de revisión",
                400
            );
        }

        propiedad.estadoPublicacion = EstadoPublicacion.APROBADO;
        propiedad.fechaPublicacion = new Date();

        await this.propiedadRepository.actualizar(propiedadId, propiedad);

        return await this.revisionRepository.crear({
            propiedadId,
            decision: EstadoPublicacion.APROBADO,
            observacion: null,
        });
    }

    async devolver(propiedadId: string, observacion: string) {

        const propiedad = await this.propiedadRepository.buscarPorId(
            propiedadId
        );

        if (!propiedad) {
            throw new AppError("Propiedad no encontrada", 404);
        }

        if (
            propiedad.estadoPublicacion !== EstadoPublicacion.PENDIENTE
        ) {
            throw new AppError(
                "La propiedad no está pendiente de revisión",
                400
            );
        }

        propiedad.estadoPublicacion = EstadoPublicacion.REPROBADO;

        await this.propiedadRepository.actualizar(
            propiedadId,
            propiedad
        );

        return await this.revisionRepository.crear({
            propiedadId,
            decision: EstadoPublicacion.REPROBADO,
            observacion,
        });
    }
}
