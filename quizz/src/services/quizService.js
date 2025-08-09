import { post } from "../utils";

export const createAnswer = async (options)=> {
    const result= await post(`answers`,options);
    return result;
}