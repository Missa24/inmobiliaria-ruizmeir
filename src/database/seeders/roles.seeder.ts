
import { DataSource } from "typeorm";
import { Rol } from "@/modulos/roles/entidades/rol.entity";

export async function seedRoles(dataSource: DataSource) {
    const repository = dataSource.getRepository(Rol);

    const roles = [
        {
            nombre: "ADMIN",
            descripcion: "Administrador del sistema",
        },
        {
            nombre: "AGENTE",
            descripcion: "Gestiona y registra propiedades",
        },
        {
            nombre: "SUPERVISOR",
            descripcion: "Revisa y aprueba propiedades",
        },
    ];

    for (const data of roles) {
        const exists = await repository.findOne({
            where: { nombre: data.nombre },
        });

        if (!exists) {
            await repository.save(repository.create(data));
        }
    }

    console.log("Roles creados correctamente");
}
