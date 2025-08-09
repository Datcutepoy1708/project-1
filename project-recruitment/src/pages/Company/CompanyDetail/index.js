import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDetailsCompany } from "../../../services/companyService";
import { getAllJob, getListJob } from "../../../services/jobService";
import GoBack from "../../../components/GoBack";
import { Row, Col } from "antd";
import JobItem from "../../../components/JobItem";

function CompanyDetails() {
    const params = useParams();
    const [infoCompany, setInfoCompany] = useState();
    const [job, setJob] = useState([]);

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getDetailsCompany(params.id);
            if (response) {
                setInfoCompany(response);
            }
        };
        fetchApi();
    }, [])


    useEffect(() => {
        const fetchApi = async () => {
            const response = await getListJob(params.id);
            if (response) {
                setJob(response);
            }
        };
        fetchApi();
    }, [])

    console.log(job);

    return (
        <>
            <GoBack />

            {infoCompany && (
                <>
                    <h1>{infoCompany.companyName}</h1>
                    <div className="mb-20">
                        Địa chỉ: <strong>{infoCompany.address}</strong>
                    </div>
                    <div className="mb-20">
                        Số lượng nhận sự: <strong>{infoCompany.quantityPeople}</strong>
                    </div>
                    <div className="mb-20">
                        Thời gian làm việc: <strong>{infoCompany.workingTime}</strong>
                    </div>
                    <div className="mb-20">
                        Link Website: <strong>{infoCompany.email}</strong>
                    </div>
                    <div className="mb-20">
                        Mô tả ngắn:
                    </div>
                    <div className="mb-20">
                        {infoCompany.description}
                    </div>
                    <div className="mb-20">
                        Mô tả chi tiết:
                    </div>
                    <div className="mb-20">
                        {infoCompany.detail}
                    </div>
                    <div className="mb-20">
                        Danh sách các job:
                    </div>
                    <div className="mb-20">
                        <Row gutter={[20, 20]}>
                            {job.map((item) => (
                                <Col span={8} key={item.id}>
                                    <JobItem item={item} />
                                </Col>
                            ))}
                        </Row>
                    </div>
                </>
            )}
        </>
    )
}

export default CompanyDetails;