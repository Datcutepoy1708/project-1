import { del, edit, get, post } from "../utils";

export const createCV = async(options)=> {
   const result = await post(`cvs`,options);
   return result;
}
export const getListCV= async(id)=> {
   const result = await get(`cvs?idCompany=${id}`);
   return result;
}

export const deleteCV= async(id)=> {
   const result = await del(`cvs/${id}`);
   return result;
}

export const getDetailCV= async(id)=> {
   const result = await get(`cvs/${id}`);
   return result;
}
export const changeStatusCV= async (id,options)=> {
   const result =await edit(`cvs/${id}`,options);
   return result;
}