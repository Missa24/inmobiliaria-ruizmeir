import { AppError } from "@/comunes/errores/app.error";

import { RolRepository } from "@/modulos/roles/repositorios/rol.repositorio";
import { PermisoRepository } from "@/modulos/permisos/repositorios/permiso.repositorio";

import { IRolPermisoRepository } from "../interface/rol-permiso-repository.interface";

export class RolPermisoService {

    constructor(
        private readonly rolPermisoRepository: IRolPermisoRepository,
        private readonly rolRepository: RolRepository,
        private readonly permisoRepository: PermisoRepository
    ) { }

    async listar() {
        return await this.rolPermisoRepository.listar();
    }

    async buscarPorRol(rolId: string) {
        const rol = await this.rolRepository.buscarPorId(rolId);

        if (!rol) {
            throw new AppError("Rol no encontrado", 404);
        }

        return await this.rolPermisoRepository.buscarPorRol(rolId);
    }

    async asignar(data: { rolId: string; permisoId: string }) {

        const rol = await this.rolRepository.buscarPorId(data.rolId);

        if (!rol) {
            throw new AppError("Rol no encontrado", 404);
        }

        const permiso = await this.permisoRepository.buscarPorId(
            data.permisoId
        );

        if (!permiso) {
            throw new AppError("Permiso no encontrado", 404);
        }

        const existentes = await this.rolPermisoRepository.buscarPorRol(
            data.rolId
        );

        if (existentes.some(item => item.permisoId === data.permisoId)) {
            throw new AppError("El permiso ya está asignado al rol", 409);
        }

        return await this.rolPermisoRepository.crear(data);
    }

    async eliminar(id: string) {

        const relacion = await this.rolPermisoRepository.buscarPorId(id);

        if (!relacion) {
            throw new AppError("Asignación no encontrada", 404);
        }

        await this.rolPermisoRepository.eliminar(id);

        return {
            message: "Permiso desasignado correctamente",
        };
    }
}