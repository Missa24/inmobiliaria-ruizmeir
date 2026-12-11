
import { BaseEntity } from "@/comunes/entity/BaseEntity";
import { Usuario } from "@/modulos/usuarios/entidades/usuario.entity";
import {
    Entity,
    Column,
    ManyToOne,
    JoinColumn,
} from "typeorm";


export enum EstadoPublicacion {
    APROBADO = "APROBADO",
    REPROBADO = "REPROBADO",
    PENDIENTE = "PENDIENTE",
}

@Entity("propiedades")
export class Propiedad extends BaseEntity {

    @Column({ type: "varchar", length: 200 })
    titulo!: string;

    @Column({ type: "text", nullable: true })
    imagen!: string | null;

    @Column({ type: "varchar", length: 255 })
    ubicacion!: string;

    @Column({ type: "text" })
    descripcion!: string;

    @Column({ type: "varchar", length: 100 })
    categoria!: string;

    @Column({
        name: "precio_usd",
        type: "decimal",
        precision: 12,
        scale: 2,
    })
    precioUsd!: number;

    @Column({
        name: "precio_bs",
        type: "decimal",
        precision: 12,
        scale: 2,
    })
    precioBs!: number;

    @Column({
        name: "tipo_cambio",
        type: "decimal",
        precision: 10,
        scale: 4,
    })
    tipoCambio!: number;

    @Column({
        name: "fecha_publicacion",
        type: "timestamp",
        nullable: true,
    })
    fechaPublicacion!: Date | null;

    @Column({
        name: "estado_publicacion",
        type: "enum",
        enum: EstadoPublicacion,
        default: EstadoPublicacion.PENDIENTE,
    })
    estadoPublicacion!: EstadoPublicacion;

    @Column({ name: "usuario_publicacion", type: "uuid" })
    usuarioPublicacionId!: string;

    @ManyToOne(() => Usuario)
    @JoinColumn({ name: "usuario_publicacion" })
    usuarioPublicacion!: Usuario;
}
