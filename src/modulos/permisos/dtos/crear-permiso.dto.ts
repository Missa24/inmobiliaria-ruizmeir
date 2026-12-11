import { z } from "zod";

export const CrearPermisoDto = z.object({
    nombre: z.string().min(1).max(100),
    descripcion: z.string().nullable().optional(),
});