import { useEffect, useState } from "react";
import { getAllTag } from "../../services/tagsService";
import { Link } from "react-router-dom";
import { Tag } from "antd";

function SkillList()  {

    const [tags, setTag]=useState([]);

    useEffect(()=> {
        const fetchApi = async()=> {
           const response = await getAllTag();
           if(response){
            setTag(response);
           }
        };
        fetchApi();
    },[])

    return (
        <>
        <div className="mb-20">
            {tags.map((item)=> (
                <Link to={`/search?keyword=${item.value|| ""}`} key={item.key}>
                    <Tag color="blue" className="mb-5">
                       {item.value}
                    </Tag>
                </Link>
            ))}

        </div>
        </>
    )
}

export default SkillList;