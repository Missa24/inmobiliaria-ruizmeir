import { PropiedadRepository } from "./repositorios/propiedad.repositorio";
import { PropiedadService } from "./servicios/propiedad.servicio";


const propiedadRepository = new PropiedadRepository();

export const propiedadService = new PropiedadService(propiedadRepository);
