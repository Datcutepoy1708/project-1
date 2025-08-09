import { useEffect, useState } from "react";
import { getCookie } from "../../../helpers";
import { getDetailsCompany } from "../../../services/companyService";
import { Card } from "antd";

function InfoCompany() {
   const idCompany = getCookie("id");
   const [data,setData]=useState();
   useEffect(()=> {
    const fetchApi = async()=> {
        const response= await getDetailsCompany(idCompany);
        if(response){
            setData(response);
        }
    };
    fetchApi();
   },[])

    return (
        <>
        {data && (
            <Card size="small" className="mb-20" title="Thông tin công ty"> 
             <div>
                Tên công ty: <strong>{data.companyName}</strong>
             </div>
             <div>
                Email: <strong>{data.email}</strong>
             </div>
             <div>
                Số điện thoại: <strong>{data.phone}</strong>
             </div>
             <div>
                Số lượng nhân viên: <strong>{data.quantityPeople}</strong>
             </div>
            </Card>
        )}
        </>
    )
}

export default InfoCompany;