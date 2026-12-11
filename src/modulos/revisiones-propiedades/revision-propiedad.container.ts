import { PropiedadRepository } from "../propiedades/repositorios/propiedad.repositorio";
import { RevisionPropiedadRepository } from "./repositorios/revision-propiedad.repositorio";
import { RevisionPropiedadService } from "./servicios/revision-propiedad.servicio";

const revisionRepository = new RevisionPropiedadRepository();

const propiedadRepository = new PropiedadRepository();

export const revisionPropiedadService =
    new RevisionPropiedadService(revisionRepository, propiedadRepository);
