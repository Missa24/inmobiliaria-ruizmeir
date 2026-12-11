
import { PropiedadRevision } from "../entidades/revision-propiedad.entity";

export interface IRevisionPropiedadRepository {

    crear(data: Partial<PropiedadRevision>): Promise<PropiedadRevision>;

    listar(): Promise<PropiedadRevision[]>;

    buscarPorPropiedad(propiedadId: string): Promise<PropiedadRevision[]>;

}
