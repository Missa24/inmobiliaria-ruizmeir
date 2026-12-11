import { Usuario } from "@/modulos/usuarios/entidades/usuario.entity";

export interface IAuthRepository {
    findByEmail(
        correoElectronico: string
    ): Promise<Usuario | null>;

    findById(
        id: string
    ): Promise<Usuario | null>;
}