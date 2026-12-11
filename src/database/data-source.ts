import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { Rol } from "@/modulos/roles/entidades/rol.entity";
import { Usuario } from "@/modulos/usuarios/entidades/usuario.entity";
import { Permiso } from "@/modulos/permisos/entidades/permiso.entity";
import { RolPermiso } from "@/modulos/roles-permisos/entidades/rol-permiso.entity";
import { Propiedad } from "@/modulos/propiedades/entidades/propiedad.entity";
import { PropiedadRevision } from "@/modulos/revisiones-propiedades/entidades/revision-propiedad.entity";
import { BaseEntity } from "@/comunes/entity/BaseEntity";

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL no está configurada");
}

export const AppDataSource = new DataSource({
    type: "postgres",
    url: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false,
    },

    synchronize: false,
    migrationsRun: false,

    entities: [
        Rol,
        Usuario,
        Permiso,
        RolPermiso,
        Propiedad,
        PropiedadRevision,
    ],
    migrations: ["src/migrations/*.ts"],
});