import { getExperience } from "@/services/experienceService";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const result = await getExperience();
        return NextResponse.json({
            success: true,
            message: 'Berhasil mendapatkan semua experience',
            data: result
        });
    } catch (error: any) {
        return NextResponse.json({
            success: false,
            message: error.message
        }, {status: 500});
    }
}