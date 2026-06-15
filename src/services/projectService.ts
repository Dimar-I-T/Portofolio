import { Pool } from "pg";
import { ProjectRaw, Project } from "@/utils/types";
import { removeRN, separateAndClean, cleanDate } from "@/utils/functions";

const pool = new Pool({
    connectionString: process.env.DB_URL,
});

export async function getProjects(category: string = '') {
    try {
        let text = `
            select * from semua_project
        `

        let queryList = [];
        text += ' where judul_category ILIKE $1'
        queryList.push(`%${category}%`);

        const result = await pool.query(text, queryList);
        let dataRaw: ProjectRaw[] = result.rows;
        let dataClean: Project[] = [];
        for (let x = 0; x < dataRaw.length; x++) {
            const kontribusiCleanStr: string = removeRN(dataRaw[x].kontribusi);
            let kontribusiArr: string[] = separateAndClean(kontribusiCleanStr, / -|- /g);
            let imageUrlArr: string[] = separateAndClean(dataRaw[x].image_url, ',');
            let toolUrlArr: string[] = separateAndClean(dataRaw[x].tool_logo, ',');
            dataClean.push({
                project_id: dataRaw[x].project_id,
                s_id: dataRaw[x].s_id,
                judul: dataRaw[x].judul,
                link_code: dataRaw[x].link_code,
                deskripsi: dataRaw[x].deskripsi,
                tanggalNum: dataRaw[x].tanggal as unknown as Date,
                tanggal: cleanDate(dataRaw[x].tanggal as unknown as Date),
                link_production: dataRaw[x].link_production,
                kontribusi: kontribusiArr,
                relevance_rate: dataRaw[x].relevance_rate,
                image_url: imageUrlArr,
                tool_logo_url: toolUrlArr
            });
        }

        return dataClean;
    } catch (error: any) {
        throw error;
    }
}