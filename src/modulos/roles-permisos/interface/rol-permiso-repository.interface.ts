import { RolPermiso } from "../entidades/rol-permiso.entity";

export interface IRolPermisoRepository {

    crear(data: Partial<RolPermiso>): Promise<RolPermiso>;

    listar(): Promise<RolPermiso[]>;

    buscarPorId(id: string): Promise<RolPermiso | null>;

    buscarPorRol(rolId: string): Promise<RolPermiso[]>;

    eliminar(id: string): Promise<void>;
}