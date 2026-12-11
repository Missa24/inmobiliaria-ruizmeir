export interface AuthResponseDto {
    id: string;
    nombre: string;
    apellido: string;
    correoElectronico: string;
    username: string;
    rol: {
        id: string;
        nombre: string;
    };
}