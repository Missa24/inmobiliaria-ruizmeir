
import { z } from "zod";

export const DevolverPropiedadDto = z.object({
    propiedadId: z.string().uuid("ID de propiedad inválido"),

    observacion: z.string().min(5, "La observación debe tener al menos 5 caracteres"),
});

export type DevolverPropiedadDto = z.infer<typeof DevolverPropiedadDto>;
