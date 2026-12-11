import { AuthResponseDto } from "../dto/auth-response.dto";

export interface AuthResult {
    token: string;
    user: AuthResponseDto;
}

export interface JwtPayload {
    sub: string;
}