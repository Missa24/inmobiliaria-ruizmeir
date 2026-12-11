import { RolRepository } from "./repositorios/rol.repositorio";
import { RolService } from "./servicios/rol.servicio";

const rolRepository = new RolRepository();

export const rolService = new RolService(rolRepository);