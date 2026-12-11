
import { DataSource } from "typeorm";
import { AppDataSource } from "./data-source";

let connectionPromise: Promise<DataSource> | null = null;

export async function connectDB() {
    if (AppDataSource.isInitialized) {
        return AppDataSource;
    }

    if (!connectionPromise) {
        connectionPromise = AppDataSource.initialize().catch((error) => {
            connectionPromise = null;
            throw error;
        });
    }

    return connectionPromise;
}
