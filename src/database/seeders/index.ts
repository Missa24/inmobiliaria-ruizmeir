import "reflect-metadata";
import { seedUsuarios } from "./usuarios.seeder";
import { seedRoles } from "./roles.seeder";
import { AppDataSource } from "../data-source";

async function main() {
    try {
        await AppDataSource.initialize();

        console.log("Conectado a la base de datos");

        // Aquí ejecutarás los seeders
        await seedRoles(AppDataSource);
        await seedUsuarios(AppDataSource);

        console.log("Seeders ejecutados correctamente");

    } catch (error) {
        console.error("Error ejecutando seeders:", error);
        process.exitCode = 1;
    } finally {
        if (AppDataSource.isInitialized) {
            await AppDataSource.destroy();
        }
    }
}

main();