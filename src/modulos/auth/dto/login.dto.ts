import { z } from "zod";

export const LoginDto = z.object({
    correoElectronico: z
        .string()
        .email("El correo electrónico no es válido")
        .max(150),

    contrasena: z
        .string()
        .min(1, "La contraseña es obligatoria")
        .max(100),
});

export type LoginDto = z.infer<typeof LoginDto>;