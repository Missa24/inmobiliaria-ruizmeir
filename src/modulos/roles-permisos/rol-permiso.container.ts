import { RolPermisoRepository } from "./repositorios/rol-permiso.repositorio";
import { RolPermisoService } from "./servicios/rol-permiso.servicio";

import { RolRepository } from "@/modulos/roles/repositorios/rol.repositorio";
import { PermisoRepository } from "@/modulos/permisos/repositorios/permiso.repositorio";

const rolPermisoRepository = new RolPermisoRepository();
const rolRepository = new RolRepository();
const permisoRepository = new PermisoRepository();

export const rolPermisoService = new RolPermisoService(
    rolPermisoRepository,
    rolRepository,
    permisoRepository
);