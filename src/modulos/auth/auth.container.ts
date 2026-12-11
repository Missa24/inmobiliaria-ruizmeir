import { AuthRepository } from "./repository/auth.repository";
import { AuthService } from "./services/auth.service";

const authRepository = new AuthRepository();

export const authService = new AuthService(authRepository);