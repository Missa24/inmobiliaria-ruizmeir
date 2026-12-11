
import { BaseEntity } from "@/comunes/entity/BaseEntity";
import { Permiso } from "@/modulos/permisos/entidades/permiso.entity";
import { Rol } from "@/modulos/roles/entidades/rol.entity";
import {
    Entity,
    ManyToOne,
    JoinColumn,
    Column,
    Unique,
} from "typeorm";

@Entity("rol_permiso")
@Unique(["rolId", "permisoId"])
export class RolPermiso extends BaseEntity {

    @Column({ name: "rol_id", type: "uuid" })
    rolId!: string;

    @Column({ name: "permiso_id", type: "uuid" })
    permisoId!: string;

    @ManyToOne(() => Rol)
    @JoinColumn({ name: "rol_id" })
    rol!: Rol;

    @ManyToOne(() => Permiso)
    @JoinColumn({ name: "permiso_id" })
    permiso!: Permiso;
}
