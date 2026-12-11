import { CrearPropiedadDto } from "./crear-propiedad.dto";

export const ActualizarPropiedadDto = CrearPropiedadDto.partial();
export type ActualizarPropiedadDto = import("zod").infer<typeof ActualizarPropiedadDto>;