
import { z } from "zod";

export const CrearPropiedadDto = z.object({
    titulo: z.string().min(3, "El título debe tener al menos 3 caracteres").max(200, "El título no puede superar los 200 caracteres"),
    imagen: z.string().url("La imagen debe ser una URL válida").nullable().optional(),
    ubicacion: z.string().min(3, "La ubicación es obligatoria").max(255),
    descripcion: z.string().min(10, "La descripción debe tener al menos 10 caracteres"),
    categoria: z.string().min(3, "La categoría es obligatoria").max(100),
    precioUsd: z.number().positive("El precio debe ser mayor a cero"),
});

export type CrearPropiedadDto = z.infer<typeof CrearPropiedadDto>;
