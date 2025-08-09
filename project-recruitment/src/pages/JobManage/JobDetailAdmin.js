import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDetailsJob } from "../../services/jobService";
import GoBack from "../../components/GoBack";
import { Tag } from "antd";

function JobDetailsAdmin() {
    const params=useParams();
    const [data,setData]=useState();
    useEffect(()=> {
        const fetchApi = async()=> {
            const response  = await getDetailsJob(params.id);
            if(response){
                setData(response);
            }
        };
        fetchApi();
    },[])
    return (
        <>
        <GoBack/>
        {data && (
          <>
          <h1>Tên job: {data.name}</h1>
          <div className="mb-20">
           <span>Trạng thái: </span>
            {data.status ? (
                <Tag color="green">Đang bật</Tag>
            ):(
                <Tag color="red">Đang tắt</Tag>
            )}
          </div>
          <div className="mb-20">
             <span>Tags: </span>
             {data.tags.map((item,index)=>(
                <Tag color="blue" key={index}>{item}</Tag>
             ))}
          </div>
          <div className="mb-20">Mức lương: <strong>{data.salary}</strong></div>
          <div className="mb-20">Ngày tạo: <strong>{data.createdAt}</strong></div>
          <div className="mb-20">Cập nhật: <strong>{data.updatedAt}</strong></div>
          <div className="mb-20">
             <span>Thành phố: </span>
             {data.city.map((item)=> (
                <Tag color="yellow">{item}</Tag>
             ))}
          </div>
          <div className="mb-20">
           <span>Mô tả: </span>
           <div>{data.description}</div>
          </div>
          </>
        )}
        </>
    )
}

export default JobDetailsAdmin;