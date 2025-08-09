import { get } from "../utils"

export const getAllTag = async()=> {
    const result= await get(`tags`);
    return result;
}