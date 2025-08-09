import { useEffect, useState } from "react";
import { getCookie } from "../../../helpers";
import { getListCV } from "../../../services/createService";
import { Card } from "antd";
function CVStatic() {
    const idCompany= getCookie("id");
    const [data,setData]=useState();
    useEffect(()=> {
        const fetchApi = async()=> {
            const response= await getListCV(idCompany);
            if(response){
                let obj = {
                    total: 0,
                    stautusTrue:0,
                    statusFalse:0
                };
                obj.length=response.length;
                response.forEach((item)=> {
                    item.statusRead ? obj.stautusTrue++ : obj.statusFalse++;
                })
                setData(obj);
            };
        };
        fetchApi();
    },[])
    return (
        <>
        {data && (
            <Card title="CV" size="small" className="mb-20"> 
               <div>Số lượng CV: <strong>{data.length}</strong></div>
               <div>CV chưa đọc: <strong>{data.statusFalse}</strong></div>
               <div>CV đã đọc: <strong>{data.stautusTrue}</strong></div>
            </Card>
        )}
        </>
    )
}

export default CVStatic;