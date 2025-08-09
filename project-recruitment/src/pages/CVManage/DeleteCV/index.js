import { Button, Popconfirm, Tooltip } from "antd";
import { deleteCV } from "../../../services/createService";
import {DeleteOutlined} from  '@ant-design/icons';
function DeleteCV(props) {
     
    const {record, onReload}=props;
    const handleDelete= async()=> {
        const response = await deleteCV(record.id);
        if(response){
            onReload();
            alert("Đã xóa thành công CV");
        }else{
            alert("Xóa thất bại . Vui lòng thử lại");
        }
    }

    return (
        <>
        <Tooltip title="Xóa CV">
         <Popconfirm title="Bạn có muốn xóa bản ghi này không?" onConfirm={handleDelete}>
           <Button danger className="ml-5" icon={<DeleteOutlined/>}/>
         </Popconfirm>
        </Tooltip>
        </>
    )
}

export default DeleteCV;