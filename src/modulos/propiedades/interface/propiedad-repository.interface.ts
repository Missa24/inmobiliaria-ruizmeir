
import { Propiedad } from "../entidades/propiedad.entity";

export interface IPropiedadRepository {
    crear(data: Partial<Propiedad>): Promise<Propiedad>;

    listar(): Promise<Propiedad[]>;

    buscarPorId(id: string): Promise<Propiedad | null>;

    actualizar(
        id: string,
        data: Partial<Propiedad>
    ): Promise<Propiedad | null>;

    eliminar(id: string): Promise<void>;
}
