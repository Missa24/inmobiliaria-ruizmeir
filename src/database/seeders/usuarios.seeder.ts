
import { DataSource } from "typeorm";
import * as bcrypt from "bcrypt";
import { Usuario } from "@/modulos/usuarios/entidades/usuario.entity";
import { Rol } from "@/modulos/roles/entidades/rol.entity";

export async function seedUsuarios(dataSource: DataSource) {
    const usuarioRepository = dataSource.getRepository(Usuario);
    const rolRepository = dataSource.getRepository(Rol);

    const usuarios = [
        {
            nombre: "Administrador",
            apellido: "Sistema",
            nroDocumento: "1000001",
            correoElectronico: "admin@inmobiliaria.com",
            username: "admin",
            contrasena: "Admin123*",
            rol: "ADMIN",
        },
        {
            nombre: "Agente",
            apellido: "Prueba",
            nroDocumento: "1000002",
            correoElectronico: "agente@inmobiliaria.com",
            username: "agente",
            contrasena: "Agente123*",
            rol: "AGENTE",
        },
        {
            nombre: "Supervisor",
            apellido: "Prueba",
            nroDocumento: "1000003",
            correoElectronico: "supervisor@inmobiliaria.com",
            username: "supervisor",
            contrasena: "Supervisor123*",
            rol: "SUPERVISOR",
        },
    ];

    for (const data of usuarios) {
        const exists = await usuarioRepository.findOne({
            where: { correoElectronico: data.correoElectronico },
        });

        if (exists) continue;

        const rol = await rolRepository.findOne({
            where: { nombre: data.rol },
        });

        if (!rol) {
            throw new Error(`No existe el rol ${data.rol}`);
        }

        const contrasena = await bcrypt.hash(data.contrasena, 12);

        const usuario = usuarioRepository.create({
            nombre: data.nombre,
            apellido: data.apellido,
            nroDocumento: data.nroDocumento,
            correoElectronico: data.correoElectronico,
            username: data.username,
            contrasena,
            rolId: rol.id,
        });

        await usuarioRepository.save(usuario);
    }

    console.log("Usuarios creados correctamente");
}
