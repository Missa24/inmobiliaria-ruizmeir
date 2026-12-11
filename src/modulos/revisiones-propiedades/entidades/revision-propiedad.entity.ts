
import { BaseEntity } from "@/comunes/entity/BaseEntity";
import { EstadoPublicacion, Propiedad } from "@/modulos/propiedades/entidades/propiedad.entity";
import {
    Entity,
    Column,
    ManyToOne,
    JoinColumn,
} from "typeorm";


@Entity("propiedad_revision")
export class PropiedadRevision extends BaseEntity {

    @Column({ name: "propiedad_id", type: "uuid" })
    propiedadId!: string;

    @ManyToOne(() => Propiedad)
    @JoinColumn({ name: "propiedad_id" })
    propiedad!: Propiedad;

    @Column({
        type: "enum",
        enum: EstadoPublicacion,
    })
    decision!: EstadoPublicacion;

    @Column({ type: "text", nullable: true })
    observacion!: string | null;
}
