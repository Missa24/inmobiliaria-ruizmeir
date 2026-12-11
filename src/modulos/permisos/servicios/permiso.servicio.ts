import { AppError } from "@/comunes/errores/app.error";

import { IPermisoRepository } from "../interface/permiso-repository.interface";

export class PermisoService {

    constructor(
        private readonly permisoRepository: IPermisoRepository
    ) { }

    async crear(data: {
        nombre: string;
        descripcion?: string | null;
    }) {

        const permisos = await this.permisoRepository.listar();

        const existe = permisos.some(
            permiso =>
                permiso.nombre.toLowerCase() === data.nombre.toLowerCase()
        );

        if (existe) {
            throw new AppError("El nombre del permiso ya existe", 400);
        }

        return await this.permisoRepository.crear(data);
    }

    async listar() {

        return await this.permisoRepository.listar();
    }

    async buscarPorId(id: string) {

        const permiso = await this.permisoRepository.buscarPorId(id);

        if (!permiso) {
            throw new AppError("Permiso no encontrado", 404);
        }

        return permiso;
    }

    async actualizar(
        id: string,
        data: {
            nombre?: string;
            descripcion?: string | null;
        }
    ) {

        await this.buscarPorId(id);

        return await this.permisoRepository.actualizar(id, data);
    }

    async eliminar(id: string) {

        await this.buscarPorId(id);

        await this.permisoRepository.eliminar(id);

        return {
            message: "Permiso eliminado correctamente",
        };
    }
}