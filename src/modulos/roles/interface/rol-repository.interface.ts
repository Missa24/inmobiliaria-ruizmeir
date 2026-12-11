import { Rol } from "../entidades/rol.entity";

export interface IRolRepository {

    crear(data: Partial<Rol>): Promise<Rol>;

    listar(): Promise<Rol[]>;

    buscarPorId(id: string): Promise<Rol | null>;

    actualizar(id: string, data: Partial<Rol>): Promise<Rol>;

    eliminar(id: string): Promise<void>;
}