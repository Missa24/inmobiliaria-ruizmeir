
import { ActualizarPropiedadDto } from "../dtos/actualizar-propiedad.dto";
import { CrearPropiedadDto } from "../dtos/crear-propiedad.dto";
import { IPropiedadRepository } from "../interface/propiedad-repository.interface";
import { AppError } from "@/comunes/errores/app.error";

export class PropiedadService {

    constructor(
        private readonly propiedadRepository: IPropiedadRepository
    ) { }

    async crear(data: CrearPropiedadDto, usuarioId: string) {

        const tipoCambio = await this.obtenerTipoCambio();

        const precioBs = Number(
            (data.precioUsd * tipoCambio).toFixed(2)
        );

        return await this.propiedadRepository.crear({
            ...data,
            imagen: data.imagen ?? null,
            precioBs,
            tipoCambio,
            usuarioPublicacionId: usuarioId,
        });
    }

    async listar() {
        return await this.propiedadRepository.listar();
    }

    async buscarPorId(id: string) {

        const propiedad = await this.propiedadRepository.buscarPorId(id);

        if (!propiedad) {
            throw new AppError("Propiedad no encontrada", 404);
        }

        return propiedad;
    }

    async actualizar(id: string, data: ActualizarPropiedadDto) {

        const propiedad = await this.propiedadRepository.actualizar(
            id,
            data
        );

        if (!propiedad) {
            throw new AppError("Propiedad no encontrada", 404);
        }

        return propiedad;
    }

    async eliminar(id: string) {

        const propiedad = await this.buscarPorId(id);

        await this.propiedadRepository.eliminar(propiedad.id);

        return {
            message: "Propiedad eliminada correctamente",
        };
    }

    private async obtenerTipoCambio(): Promise<number> {

        const response = await fetch(
            "https://apibcb.cucu.bo/api/v1/tc/oficial",
            {
                cache: "no-store",
            }
        );

        if (!response.ok) {
            throw new AppError(
                "No se pudo obtener el tipo de cambio oficial",
                502
            );
        }

        const data = await response.json();

        // Ajustar esta extracción al formato real de respuesta de la API.
        const tipoCambio = Number(
            data.data?.venta ?? data.venta
        );

        if (!Number.isFinite(tipoCambio) || tipoCambio <= 0) {
            throw new AppError(
                "Tipo de cambio inválido",
                502
            );
        }

        return tipoCambio;
    }
}
