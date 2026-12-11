
import { AppDataSource } from "@/database/data-source";
import { Propiedad } from "../entidades/propiedad.entity";
import { IPropiedadRepository } from "../interface/propiedad-repository.interface";

export class PropiedadRepository implements IPropiedadRepository {

    private get repository() {
        return AppDataSource.getRepository(Propiedad);
    }

    async crear(data: Partial<Propiedad>): Promise<Propiedad> {
        const propiedad = this.repository.create(data);
        return await this.repository.save(propiedad);
    }

    async listar(): Promise<Propiedad[]> {
        return await this.repository.find({
            relations: {
                usuarioPublicacion: true,
            },
            order: {
                createdAt: "DESC",
            },
        });
    }

    async buscarPorId(id: string): Promise<Propiedad | null> {
        return await this.repository.findOne({
            where: { id },
            relations: {
                usuarioPublicacion: true,
            },
        });
    }

    async actualizar(
        id: string,
        data: Partial<Propiedad>
    ): Promise<Propiedad | null> {

        const propiedad = await this.buscarPorId(id);

        if (!propiedad) return null;

        Object.assign(propiedad, data);

        return await this.repository.save(propiedad);
    }

    async eliminar(id: string): Promise<void> {
        await this.repository.softDelete(id);
    }
}
