import { AppDataSource } from "./data-source";

export async function initializeDatabase() {
    if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize();
    }

    return AppDataSource;
}