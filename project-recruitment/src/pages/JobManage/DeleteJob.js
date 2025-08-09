import { Button, Popconfirm, Tooltip } from "antd";
import { deleteJobs } from "../../services/jobService";
import { DeleteOutlined } from '@ant-design/icons';

function DeleteJob(props) {
    const { record, onReload } = props;
    const handleDelete = async () => {
        const response = await deleteJobs(record.id);
        if (response) {
            onReload();
            alert("Xóa bản ghi thành công");
        } else {
            alert("Xóa bản ghi không thành công")
        }
    }
    return (
        <>
            <Tooltip title="Xóa bản ghi">
                <Popconfirm title="Bạn có muốn xóa job này" onConfirm={handleDelete}>
                    <Button danger className="ml-5" icon={<DeleteOutlined />} />
                </Popconfirm>
            </Tooltip>
        </>
    )
}

export default DeleteJob;