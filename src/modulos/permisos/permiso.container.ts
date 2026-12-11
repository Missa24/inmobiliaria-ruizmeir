import { PermisoRepository } from "./repositorios/permiso.repositorio";
import { PermisoService } from "./servicios/permiso.servicio";

const permisoRepository = new PermisoRepository();

export const permisoService = new PermisoService(
    permisoRepository
);