import { AppDataSource } from "@/database/data-source";
import { IAuthRepository } from "../interface/auth-repository.interface";
import { Usuario } from "@/modulos/usuarios/entidades/usuario.entity";

export class AuthRepository implements IAuthRepository {

    private repository = AppDataSource.getRepository(Usuario);

    async findByEmail(
        correoElectronico: string
    ): Promise<Usuario | null> {

        return this.repository
            .createQueryBuilder("usuario")
            .addSelect("usuario.contrasena")
            .leftJoinAndSelect("usuario.rol", "rol")
            .where(
                "usuario.correoElectronico = :correoElectronico",
                { correoElectronico }
            )
            .getOne();
    }

    async findById(id: string): Promise<Usuario | null> {

        return this.repository
            .createQueryBuilder("usuario")
            .leftJoinAndSelect("usuario.rol", "rol")
            .where("usuario.id = :id", { id })
            .getOne();
    }
}