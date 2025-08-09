import { Button, Card, Col, Form, Input, message, Row } from "antd";
import { rules } from "../../contants/rules";
import { getCookie } from "../../helpers";
import { useEffect, useState } from "react";
import { editCompany, getDetailsCompany } from "../../services/companyService";
const {TextArea}=Input;
function InfoCompany() {
    const idCompany = getCookie("id");
    const [info, setInfo] = useState();
    const [edit, setEdit] = useState(false);
    const [form] = Form.useForm();
    const [mess, contextHolder] = message.useMessage();
    const fetchApi = async () => {
        const response = await getDetailsCompany(idCompany);
        if (response) {
            setInfo(response);
        }
    }
    useEffect(() => {
        fetchApi();
    }, []);

    const handleFinish = async (values) => {
        const response = await editCompany(idCompany, values);
        if (response) {
            mess.success("Cập nhật thành công");
            fetchApi();
            setEdit(false);
        }
    }

    const handleCancel = () => {
        setEdit(false);
        form.resetFields();
    }

    const handleEdit = () => {
        setEdit(true);
    }


    return (
        <>
            {contextHolder}
            {info && (
                <Card title="Thông tin công ty" extra={!edit ? (<Button onClick={handleEdit}>Chỉnh sửa</Button>) : (<Button onClick={handleCancel}>Hủy</Button>)}>
                    <Form
                        layout="vertical"
                        onFinish={handleFinish}
                        initialValues={info}
                        form={form}
                        disabled={!edit}>
                        <Row gutter={[20, 20]}>
                            <Col span={24}>
                                <Form.Item label="Tên công ty" name="companyName">
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item label="Email" name="email" rules={rules}>
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item label="Số điện thoại" name="phone">
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item label="Đỉa chỉ" name="address">
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Mô tả ngắn" name="description">
                                    <TextArea rows={4} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Mô tả chi tiết" name="detail">
                                    <TextArea span={16} />
                                </Form.Item>
                            </Col>
                            {edit && (
                                <Col span={24}>
                                    <Form.Item>
                                        <Button type="primary" htmlType="submit">
                                            Cập nhật
                                        </Button>
                                        <Button onClick={handleCancel} className="ml-10">
                                            Hủy
                                        </Button>
                                    </Form.Item>
                                </Col>
                            )}
                        </Row>
                    </Form>
                </Card>
            )}
        </>
    )
}

export default InfoCompany;