
import {
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
} from "typeorm";

export enum Estado {
    ACTIVO = "ACTIVO",
    INACTIVO = "INACTIVO",
}

export abstract class BaseEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({
        type: "enum",
        enum: Estado,
        default: Estado.ACTIVO,
    })
    estado!: Estado;

    @Column({ name: "user_created", type: "uuid", nullable: true })
    userCreated!: string | null;

    @Column({ name: "user_updated", type: "uuid", nullable: true })
    userUpdated!: string | null;

    @Column({ name: "user_deleted", type: "uuid", nullable: true })
    userDeleted!: string | null;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt!: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp" })
    updatedAt!: Date;

    @DeleteDateColumn({
        name: "deleted_at",
        type: "timestamp",
        nullable: true,
    })
    deletedAt!: Date | null;
}
