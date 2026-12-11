
import { UsuarioRepositorio } from "../repositorios/usuario.repositorio";

export class UsuarioServicio {
    private usuarioRepositorio = new UsuarioRepositorio();

    async obtenerTodos() {
        return this.usuarioRepositorio.obtenerTodos();
    }

    async obtenerPorId(id: string) {
        const usuario = await this.usuarioRepositorio.obtenerPorId(id);

        if (!usuario) {
            throw new Error("Usuario no encontrado");
        }

        return usuario;
    }
}
