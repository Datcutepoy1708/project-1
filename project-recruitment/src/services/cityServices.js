import { get } from "../utils"

export const getListCity = async()=> {
    const result = await get(`city`);
    return result;
}