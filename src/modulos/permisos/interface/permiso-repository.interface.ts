import { Permiso } from "../entidades/permiso.entity";

export interface IPermisoRepository {

    crear(data: Partial<Permiso>): Promise<Permiso>;

    listar(): Promise<Permiso[]>;

    buscarPorId(id: string): Promise<Permiso | null>;

    actualizar(
        id: string,
        data: Partial<Permiso>
    ): Promise<Permiso>;

    eliminar(id: string): Promise<void>;
}