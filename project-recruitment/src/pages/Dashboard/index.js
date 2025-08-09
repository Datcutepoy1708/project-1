import { Col, Row } from "antd";
import JobStatistic from "./JobStatistic";
import InfoCompany from "./InfoCompany";
import CVStatic from "./CVStatistic";


function Dashboard() {
    return (
        <>
            <h1> Tổng quan</h1>
            <Row gutter={[20, 20]}>
                <Col span={8}>
                    <JobStatistic />
                </Col>
                <Col span={8}>
                    <InfoCompany />
                </Col>
                <Col span={8}>
                    <CVStatic/>
                </Col>
            </Row>
        </>
    )
}

export default Dashboard;