
import { connectDB } from "@/database/connection";
import { Usuario } from "../entidades/usuario.entity";

export class UsuarioRepositorio {
    async obtenerTodos(): Promise<Usuario[]> {
        const conexion = await connectDB();

        return conexion.getRepository(Usuario).find();
    }

    async obtenerPorId(id: string): Promise<Usuario | null> {
        const conexion = await connectDB();

        return conexion.getRepository(Usuario).findOne({
            where: { id },
        });
    }

    async guardar(usuario: Partial<Usuario>): Promise<Usuario> {
        const conexion = await connectDB();
        const repositorio = conexion.getRepository(Usuario);

        const nuevoUsuario = repositorio.create(usuario);

        return repositorio.save(nuevoUsuario);
    }
}
