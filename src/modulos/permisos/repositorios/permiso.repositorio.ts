import { AppDataSource } from "@/database/data-source";

import { Permiso } from "../entidades/permiso.entity";
import { IPermisoRepository } from "../interface/permiso-repository.interface";

export class PermisoRepository implements IPermisoRepository {

    private get repository() {
        return AppDataSource.getRepository(Permiso);
    }

    async crear(data: Partial<Permiso>): Promise<Permiso> {

        const permiso = this.repository.create(data);

        return await this.repository.save(permiso);
    }

    async listar(): Promise<Permiso[]> {

        return await this.repository.find({
            order: {
                createdAt: "DESC",
            },
        });
    }

    async buscarPorId(id: string): Promise<Permiso | null> {

        return await this.repository.findOne({
            where: { id },
        });
    }

    async actualizar(
        id: string,
        data: Partial<Permiso>
    ): Promise<Permiso> {

        await this.repository.update(id, data);

        const permiso = await this.buscarPorId(id);

        if (!permiso) {
            throw new Error("Permiso no encontrado");
        }

        return permiso;
    }

    async eliminar(id: string): Promise<void> {

        await this.repository.softDelete(id);
    }
}