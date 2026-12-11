
import { AppDataSource } from "@/database/data-source";

import { PropiedadRevision } from "../entidades/revision-propiedad.entity";

import { IRevisionPropiedadRepository } from "../interface/revision-propiedad-repository.interface";

export class RevisionPropiedadRepository
    implements IRevisionPropiedadRepository {

    private get repository() {
        return AppDataSource.getRepository(PropiedadRevision);
    }

    async crear(
        data: Partial<PropiedadRevision>
    ): Promise<PropiedadRevision> {

        const revision = this.repository.create(data);

        return await this.repository.save(revision);
    }

    async listar(): Promise<PropiedadRevision[]> {

        return await this.repository.find({
            relations: {
                propiedad: true,
            },
            order: {
                createdAt: "DESC",
            },
        });
    }

    async buscarPorPropiedad(
        propiedadId: string
    ): Promise<PropiedadRevision[]> {

        return await this.repository.find({
            where: { propiedadId, },
            relations: {
                propiedad: true,
            },
            order: { createdAt: "DESC", },
        });
    }
}
