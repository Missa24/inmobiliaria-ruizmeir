import { AppError } from "@/comunes/errores/app.error";
import { IRolRepository } from "../interface/rol-repository.interface";

export class RolService {

    constructor(
        private readonly rolRepository: IRolRepository
    ) { }

    async crear(data: {
        nombre: string;
        descripcion?: string | null;
    }) {

        const existente = await this.rolRepository.listar();

        const nombreExiste = existente.some(
            rol => rol.nombre.toLowerCase() === data.nombre.toLowerCase()
        );

        if (nombreExiste) {
            throw new AppError("El nombre del rol ya existe", 400);
        }

        return await this.rolRepository.crear(data);
    }

    async listar() {

        return await this.rolRepository.listar();
    }

    async buscarPorId(id: string) {

        const rol = await this.rolRepository.buscarPorId(id);

        if (!rol) {
            throw new AppError("Rol no encontrado", 404);
        }

        return rol;
    }

    async actualizar(id: string, data: {
        nombre?: string;
        descripcion?: string | null;
    }) {

        await this.buscarPorId(id);

        return await this.rolRepository.actualizar(id, data);
    }

    async eliminar(id: string) {

        await this.buscarPorId(id);

        await this.rolRepository.eliminar(id);

        return {
            message: "Rol eliminado correctamente",
        };
    }
}