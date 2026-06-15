import { Pool } from "pg";
import { separateAndClean } from "@/utils/functions";
import { ExperienceRaw, ExperienceParent, ExperienceClean } from "@/utils/types";

const pool = new Pool({
    connectionString: process.env.DB_URL,
});

function getData(data: any[], x: number, ...by: string[]): any {
    let hasilChild: any = {};
    let hasilParent: any = {};
    Object.entries(data[x]).forEach(([key, value]) => {
        if (!(by.includes(key))) {
            hasilChild[key] = value;
        } else {
            hasilParent[key] = value;
        }
    })

    return {
        child: hasilChild,
        parent: hasilParent
    };
}

function groupBy(data: any[], ...by: string[]): any {
    let children: any[] = [];
    let parent: any[] = [];
    let pertama: any = getData(data, 0, ...by);
    children.push(pertama.child);
    parent.push(pertama.parent);
    let k = 0;
    for (let x = 0; x < data.length - 1; x++) {
        let childParent: any = getData(data, x+1, ...by);
        if (data[x][by[0]] === data[x + 1][by[0]]) {
            children.push(childParent.child);
        } else {
            if (!parent[k]) {
                parent[k] = {};
            }

            parent[k].experiences = [...children];
            k++;
            children.length = 0;
            parent.push(childParent.parent);
            children.push(childParent.child);
        }
    }

    parent[k].experiences = [...children];
    return parent;
}

export async function getExperience() {
    try {
        const text = 'select * from semua_experience';
        const result = await pool.query(text);
        const data: ExperienceRaw[] = result.rows;
        const dataClean: ExperienceClean[] = [];
        for (let x = 0; x < data.length; x++) {
            const project_name_arr: string[] = separateAndClean(data[x].project_name, ',');
            const cleanData: ExperienceClean = {
                organization_id: data[x].organization_id,
                main_organization_name: data[x].main_organization_name,
                icon_url: data[x].icon_url,
                role_name: data[x].role_name,
                organization_name: data[x].organization_name,
                start_date: data[x].start_date,
                end_date: data[x].end_date,
                description: data[x].description,
                project_name: project_name_arr
            };

            dataClean.push(cleanData);
        }

        const dataToSend: ExperienceParent[] = groupBy(dataClean, 'organization_id', 'main_organization_name', 'icon_url');
        return dataToSend;
    } catch (error: any) {
        throw error;
    }
}