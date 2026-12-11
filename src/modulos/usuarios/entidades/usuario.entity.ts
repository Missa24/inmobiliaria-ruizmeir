
import { BaseEntity } from "@/comunes/entity/BaseEntity";
import { Rol } from "@/modulos/roles/entidades/rol.entity";
import {
    Entity,
    Column,
    ManyToOne,
    JoinColumn,
} from "typeorm";


@Entity("usuarios")
export class Usuario extends BaseEntity {

    @Column({ type: "varchar", length: 100 })
    nombre!: string;

    @Column({ type: "varchar", length: 100 })
    apellido!: string;

    @Column({
        name: "nro_documento",
        type: "varchar",
        length: 30,
        unique: true,
    })
    nroDocumento!: string;

    @Column({
        name: "correo_electronico",
        type: "varchar",
        length: 150,
        unique: true,
    })
    correoElectronico!: string;

    @Column({
        name: "contrasena",
        type: "varchar",
        length: 255,
        select: false,
    })
    contrasena!: string;

    @Column({
        type: "varchar",
        length: 50,
        unique: true,
    })
    username!: string;

    @ManyToOne(() => Rol)
    @JoinColumn({ name: "rol_id" })
    rol!: Rol;

    @Column({ name: "rol_id", type: "uuid" })
    rolId!: string;
}
