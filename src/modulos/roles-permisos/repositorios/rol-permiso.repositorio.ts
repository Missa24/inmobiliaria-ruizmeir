import { AppDataSource } from "@/database/data-source";
import { RolPermiso } from "../entidades/rol-permiso.entity";
import { IRolPermisoRepository } from "../interface/rol-permiso-repository.interface";

export class RolPermisoRepository
    implements IRolPermisoRepository {

    private get repository() {
        return AppDataSource.getRepository(RolPermiso);
    }

    async crear(data: Partial<RolPermiso>): Promise<RolPermiso> {
        const rolPermiso = this.repository.create(data);

        return await this.repository.save(rolPermiso);
    }

    async listar(): Promise<RolPermiso[]> {
        return await this.repository.find({
            relations: {
                rol: true,
                permiso: true,
            },
            order: {
                createdAt: "DESC",
            },
        });
    }

    async buscarPorId(id: string): Promise<RolPermiso | null> {
        return await this.repository.findOne({
            where: { id },
            relations: {
                rol: true,
                permiso: true,
            },
        });
    }

    async buscarPorRol(rolId: string): Promise<RolPermiso[]> {
        return await this.repository.find({
            where: { rolId },
            relations: {
                rol: true,
                permiso: true,
            },
        });
    }

    async eliminar(id: string): Promise<void> {
        await this.repository.softDelete(id);
    }
}