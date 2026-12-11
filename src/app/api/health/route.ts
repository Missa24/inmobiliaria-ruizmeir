
import { NextResponse } from "next/server";
import { connectDB } from "@/database/connection";

export async function GET() {
    try {
        const db = await connectDB();

        const result = await db.query(
            "SELECT NOW() AS current_time"
        );

        return NextResponse.json({
            success: true,
            message: "Conexión exitosa con Neon",
            database: result[0].current_time,
        });
    } catch (error) {
        console.error("Database error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Error al conectar con Neon",
            },
            { status: 500 }
        );
    }
}
