
import { BaseEntity } from "@/comunes/entity/BaseEntity";
import { Entity, Column } from "typeorm";

@Entity("permisos")
export class Permiso extends BaseEntity {

    @Column({ type: "varchar", length: 100, unique: true })
    nombre!: string;

    @Column({ type: "text", nullable: true })
    descripcion!: string | null;
}
