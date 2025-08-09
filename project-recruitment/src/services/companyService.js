import { edit, get, post } from "../utils"

export const getAllCompany = async ()=> {
    const result= await get(`companies`);
    return result;
}


export const getDetailsCompany = async (id) => {
    const result = await get(`companies/${id}`);
    return result;
}

export const login = async(email , password="") => {
    let pass="";
    if(password !== ""){
        pass= `&password=${password}`;
    }
    const result = await get(`companies?email=${email}${pass}`);
    return result;
}

export const checkExits = async (type,value) => {
    const result= await get(`companies?${type}=${value}`);
    return result;
}
export const createCompany = async(options)=> {
    const result = await post(`companies`,options);
    return result;
}
export const editCompany = async(id, options)=> {
    const result = await edit(`companies/${id}`,options);
    return result;
}