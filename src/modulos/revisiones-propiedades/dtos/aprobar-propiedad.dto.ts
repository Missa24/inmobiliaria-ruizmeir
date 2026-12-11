
import { z } from "zod";

export const AprobarPropiedadDto = z.object({
    propiedadId: z.string().uuid("ID de propiedad inválido"),
});

export type AprobarPropiedadDto = z.infer<typeof AprobarPropiedadDto>;
