import { getCookie } from "../helpers/cookie"
import { get } from "../utils"

export const getAnswersByUserId = async()=> {
     
    const userId= getCookie("id");
    const result = await get(`answers?userId=${userId}`);
    return result;
}

export const getAnswer= async (id)=> {
    const result= await get(`answers/${id}`);
    return result;
}