
import type {
  MigrationInterface,
  QueryRunner,
} from "typeorm";

export class InitialSchema1730000000000
  implements MigrationInterface {

  name = "InitialSchema1730000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {

    // EXTENSION
    await queryRunner.query(`
            CREATE EXTENSION IF NOT EXISTS "uuid-ossp"
        `);

    // ENUMS
    await queryRunner.query(`
            CREATE TYPE "roles_nombre_enum" AS ENUM (
                'ADMIN',
                'AGENTE',
                'SUPERVISOR'
            )
        `);

    await queryRunner.query(`
            CREATE TYPE "estado_enum" AS ENUM (
                'ACTIVO',
                'INACTIVO'
            )
        `);

    await queryRunner.query(`
            CREATE TYPE "propiedades_estado_publicacion_enum" AS ENUM (
                'BORRADOR',
                'EN_REVISION',
                'DEVUELTA',
                'APROBADA'
            )
        `);

    await queryRunner.query(`
            CREATE TYPE "propiedad_revision_decision_enum" AS ENUM (
                'APROBADA',
                'DEVUELTA'
            )
        `);

    // ROLES
    await queryRunner.query(`
            CREATE TABLE "roles" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),

                "estado" "estado_enum" NOT NULL DEFAULT 'ACTIVO',

                "user_created" uuid,
                "user_updated" uuid,
                "user_deleted" uuid,

                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,

                "nombre" varchar(100) NOT NULL,
                "descripcion" text,

                CONSTRAINT "PK_roles" PRIMARY KEY ("id"),
                CONSTRAINT "UQ_roles_nombre" UNIQUE ("nombre")
            )
        `);

    // USUARIOS
    await queryRunner.query(`
            CREATE TABLE "usuarios" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),

                "estado" "estado_enum" NOT NULL DEFAULT 'ACTIVO',

                "user_created" uuid,
                "user_updated" uuid,
                "user_deleted" uuid,

                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,

                "nombre" varchar(100) NOT NULL,
                "apellido" varchar(100) NOT NULL,
                "nro_documento" varchar(30) NOT NULL,
                "correo_electronico" varchar(150) NOT NULL,
                "contrasena" varchar(255) NOT NULL,
                "username" varchar(50) NOT NULL,
                "rol_id" uuid NOT NULL,

                CONSTRAINT "PK_usuarios" PRIMARY KEY ("id"),

                CONSTRAINT "UQ_usuarios_documento"
                    UNIQUE ("nro_documento"),

                CONSTRAINT "UQ_usuarios_correo"
                    UNIQUE ("correo_electronico"),

                CONSTRAINT "UQ_usuarios_username"
                    UNIQUE ("username"),

                CONSTRAINT "FK_usuarios_rol"
                    FOREIGN KEY ("rol_id")
                    REFERENCES "roles"("id")
                    ON DELETE RESTRICT
            )
        `);

    // PROPIEDADES
    await queryRunner.query(`
            CREATE TABLE "propiedades" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),

                "estado" "estado_enum" NOT NULL DEFAULT 'ACTIVO',

                "user_created" uuid,
                "user_updated" uuid,
                "user_deleted" uuid,

                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,

                "titulo" varchar(200) NOT NULL,
                "imagen" text,
                "ubicacion" varchar(255) NOT NULL,
                "descripcion" text NOT NULL,
                "categoria" varchar(100) NOT NULL,

                "precio_usd" decimal(12,2) NOT NULL,
                "precio_bs" decimal(12,2) NOT NULL,
                "tipo_cambio" decimal(10,4) NOT NULL,

                "fecha_publicacion" TIMESTAMP,

                "estado_publicacion"
                    "propiedades_estado_publicacion_enum"
                    NOT NULL DEFAULT 'BORRADOR',

                "usuario_publicacion" uuid NOT NULL,

                CONSTRAINT "PK_propiedades" PRIMARY KEY ("id"),

                CONSTRAINT "FK_propiedades_usuario"
                    FOREIGN KEY ("usuario_publicacion")
                    REFERENCES "usuarios"("id")
                    ON DELETE RESTRICT
            )
        `);

    // PROPIEDAD REVISION
    await queryRunner.query(`
            CREATE TABLE "propiedad_revision" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),

                "estado" "estado_enum" NOT NULL DEFAULT 'ACTIVO',

                "user_created" uuid,
                "user_updated" uuid,
                "user_deleted" uuid,

                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,

                "propiedad_id" uuid NOT NULL,
                "supervisor_id" uuid NOT NULL,

                "decision" "propiedad_revision_decision_enum" NOT NULL,
                "observacion" text,

                CONSTRAINT "PK_propiedad_revision"
                    PRIMARY KEY ("id"),

                CONSTRAINT "FK_revision_propiedad"
                    FOREIGN KEY ("propiedad_id")
                    REFERENCES "propiedades"("id")
                    ON DELETE CASCADE,

                CONSTRAINT "FK_revision_supervisor"
                    FOREIGN KEY ("supervisor_id")
                    REFERENCES "usuarios"("id")
                    ON DELETE RESTRICT
            )
        `);

    // PERMISOS
    await queryRunner.query(`
            CREATE TABLE "permisos" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),

                "estado" "estado_enum" NOT NULL DEFAULT 'ACTIVO',

                "user_created" uuid,
                "user_updated" uuid,
                "user_deleted" uuid,

                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,

                "nombre" varchar(100) NOT NULL,
                "descripcion" text,

                CONSTRAINT "PK_permisos"
                    PRIMARY KEY ("id"),

                CONSTRAINT "UQ_permisos_nombre"
                    UNIQUE ("nombre")
            )
        `);

    // ROL PERMISO
    await queryRunner.query(`
            CREATE TABLE "rol_permiso" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),

                "estado" "estado_enum" NOT NULL DEFAULT 'ACTIVO',

                "user_created" uuid,
                "user_updated" uuid,
                "user_deleted" uuid,

                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,

                "rol_id" uuid NOT NULL,
                "permiso_id" uuid NOT NULL,

                CONSTRAINT "PK_rol_permiso"
                    PRIMARY KEY ("id"),

                CONSTRAINT "UQ_rol_permiso"
                    UNIQUE ("rol_id", "permiso_id"),

                CONSTRAINT "FK_rol_permiso_rol"
                    FOREIGN KEY ("rol_id")
                    REFERENCES "roles"("id")
                    ON DELETE CASCADE,

                CONSTRAINT "FK_rol_permiso_permiso"
                    FOREIGN KEY ("permiso_id")
                    REFERENCES "permisos"("id")
                    ON DELETE CASCADE
            )
        `);

    // INDICES
    await queryRunner.query(`
            CREATE INDEX "IDX_propiedades_estado"
            ON "propiedades" ("estado_publicacion")
        `);

    await queryRunner.query(`
            CREATE INDEX "IDX_propiedades_usuario"
            ON "propiedades" ("usuario_publicacion")
        `);

    await queryRunner.query(`
            CREATE INDEX "IDX_propiedad_revision_propiedad"
            ON "propiedad_revision" ("propiedad_id")
        `);

    await queryRunner.query(`
            CREATE INDEX "IDX_rol_permiso_rol"
            ON "rol_permiso" ("rol_id")
        `);

    await queryRunner.query(`
            CREATE INDEX "IDX_rol_permiso_permiso"
            ON "rol_permiso" ("permiso_id")
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {

    // ELIMINAR TABLAS
    await queryRunner.query(`
            DROP TABLE IF EXISTS "rol_permiso"
        `);

    await queryRunner.query(`
            DROP TABLE IF EXISTS "propiedad_revision"
        `);

    await queryRunner.query(`
            DROP TABLE IF EXISTS "propiedades"
        `);

    await queryRunner.query(`
            DROP TABLE IF EXISTS "permisos"
        `);

    await queryRunner.query(`
            DROP TABLE IF EXISTS "usuarios"
        `);

    await queryRunner.query(`
            DROP TABLE IF EXISTS "roles"
        `);

    // ELIMINAR ENUMS
    await queryRunner.query(`
            DROP TYPE IF EXISTS "propiedad_revision_decision_enum"
        `);

    await queryRunner.query(`
            DROP TYPE IF EXISTS "propiedades_estado_publicacion_enum"
        `);

    await queryRunner.query(`
            DROP TYPE IF EXISTS "roles_nombre_enum"
        `);

    await queryRunner.query(`
            DROP TYPE IF EXISTS "estado_enum"
        `);
  }
}
