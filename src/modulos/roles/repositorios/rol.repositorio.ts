import { AppDataSource } from "@/database/data-source";
import { Rol } from "../entidades/rol.entity";
import { IRolRepository } from "../interface/rol-repository.interface";

export class RolRepository implements IRolRepository {

    private get repository() {
        return AppDataSource.getRepository(Rol);
    }

    async crear(data: Partial<Rol>): Promise<Rol> {

        const rol = this.repository.create(data);

        return await this.repository.save(rol);
    }

    async listar(): Promise<Rol[]> {

        return await this.repository.find({
            order: {
                createdAt: "DESC",
            },
        });
    }

    async buscarPorId(id: string): Promise<Rol | null> {

        return await this.repository.findOne({
            where: { id },
        });
    }

    async actualizar(
        id: string,
        data: Partial<Rol>
    ): Promise<Rol> {

        await this.repository.update(id, data);

        const rol = await this.buscarPorId(id);

        if (!rol) {
            throw new Error("Rol no encontrado");
        }

        return rol;
    }

    async eliminar(id: string): Promise<void> {

        await this.repository.softDelete(id);
    }
}