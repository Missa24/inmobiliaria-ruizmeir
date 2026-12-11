import { NextRequest } from "next/server";
import { RespuestaApi } from "@/comunes/respuestas/respuesta.api";
import { UsuarioServicio } from "@/modulos/usuarios/servicios/usuario.servicio";
import { manejarRespuesta } from "@/comunes/interceptor/interceptor.api";

const servicio = new UsuarioServicio();

export const GET = manejarRespuesta(
    async (_request: NextRequest) => {
        const usuarios = await servicio.obtenerTodos();

        return RespuestaApi.exito(
            usuarios,
            "Usuarios obtenidos correctamente"
        );
    }
);