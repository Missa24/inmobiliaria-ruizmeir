import { z } from "zod";

export const ActualizarPermisoDto = z.object({
    nombre: z.string().min(1).max(100).optional(),
    descripcion: z.string().nullable().optional(),
});