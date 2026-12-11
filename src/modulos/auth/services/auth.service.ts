import bcrypt from "bcryptjs";

import { LoginDto } from "../dto/login.dto";
import { AuthResponseDto } from "../dto/auth-response.dto";

import { generateToken } from "@/lib/jwt";
import { AuthRepository } from "../repository/auth.repository";
import { AppError } from "@/comunes/errores/app.error";
export class AuthService {

    constructor(
        private readonly authRepository: AuthRepository
    ) { }

    async login(data: LoginDto) {

        const usuario = await this.authRepository.findByEmail(
            data.correoElectronico
        );
        if (!usuario) {
            throw new AppError("Credenciales incorrectas", 401);
        }
        if (usuario.estado !== "ACTIVO" || usuario.deletedAt !== null) {
            throw new AppError("Usuario inactivo", 401);
        }

        const passwordValid = await bcrypt.compare(data.contrasena, usuario.contrasena);

        if (!passwordValid) {
            throw new AppError("Usuario inactivo", 401);
        }

        const token = await generateToken(usuario.id);

        const user: AuthResponseDto = {
            id: usuario.id,
            nombre: usuario.nombre,
            apellido: usuario.apellido,
            correoElectronico: usuario.correoElectronico,
            username: usuario.username,
            rol: {
                id: usuario.rol.id,
                nombre: usuario.rol.nombre,
            },
        };

        return { token, user, };
    }

    async me(userId: string): Promise<AuthResponseDto> {

        const usuario = await this.authRepository.findById(userId);

        if (!usuario || usuario.estado !== "ACTIVO" || usuario.deletedAt !== null) {
            throw new Error("Usuario no encontrado o inactivo");
        }

        return {
            id: usuario.id,
            nombre: usuario.nombre,
            apellido: usuario.apellido,
            correoElectronico: usuario.correoElectronico,
            username: usuario.username,
            rol: {
                id: usuario.rol.id,
                nombre: usuario.rol.nombre,
            },
        };
    }
}