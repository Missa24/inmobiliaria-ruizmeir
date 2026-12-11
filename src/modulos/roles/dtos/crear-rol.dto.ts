import { z } from "zod";

export const CrearRolDto = z.object({
    nombre: z.string().min(1).max(100),
    descripcion: z.string().nullable().optional(),
});