import { z } from "zod";

export const CrearRolPermisoDto = z.object({
    rolId: z.string().uuid("Rol inválido"),
    permisoId: z.string().uuid("Permiso inválido"),
});

export type CrearRolPermisoDto = z.infer<
    typeof CrearRolPermisoDto
>;