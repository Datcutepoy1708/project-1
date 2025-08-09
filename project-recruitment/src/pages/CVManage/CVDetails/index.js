import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { changeStatusCV, getDetailCV } from "../../../services/createService";
import { getDetailsJob } from "../../../services/jobService";
import GoBack from "../../../components/GoBack";
import { Card, Tag } from "antd";

function CVDetails() {
    const params = useParams();
    const [cv, setCV] = useState();
    const [job, setJob] = useState();
    useEffect(() => {
        const fetchApi = async () => {
            const response = await getDetailCV(params.id);
            if (response) {
                const responseJob = await getDetailsJob(response.idJob);
                if (responseJob) {
                    setCV(response);
                    setJob(responseJob);
                }
            };

            changeStatusCV(params.id, { statusRead: true });
        };
        fetchApi();
    }, [])

    return (
        <>
            <GoBack />
            {cv && (
                <Card title={"Ứng viên: " + cv.name} size="small" className="mb-20" style={{
                    width: '100%',
                    marginBottom: '20px',
                    minWidth: '0'  // Quan trọng!
                }}>
                    <div>
                        Ngày gửi : <strong>{cv.createdAt}</strong>
                    </div>
                    <div>
                        Số điện thoại : <strong>{cv.phone}</strong>
                    </div>
                    <div>
                        Email : <strong>{cv.email}</strong>
                    </div>
                    <div>
                        {cv.city}
                    </div>
                    <div>
                        Giới thiệu bản thân:
                    </div>
                    <div>{cv.description}</div>
                    <div>Link project : </div>
                    <div>{cv.linkProject}</div>
                </Card>
            )}

            {job && (
                <Card title={"Thông tin job: " + job.name} size="small" className="mb-20" style={{
                    width: '100%',
                    marginBottom: '20px',
                    minWidth: '0'  // Quan trọng!
                }}>
                    <div>
                        <span>Tags: </span>
                        {job.tags.map((item, index) => (
                            <Tag color="blue" key={index}>{item}</Tag>
                        ))}
                    </div>
                    <div>
                        Mức lương: <strong>{job.salary}</strong>
                    </div>
                    <div>Mô tả: </div>
                    <div>
                        {job.description}
                    </div>
                </Card>
            )}

        </>
    )
}

export default CVDetails;