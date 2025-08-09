import { message, Row, Col, Card, Form, Input, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { rules } from "../../contants/rules";
import { generateToken } from "../../helpers/generateToken";
import { checkExits, createCompany } from "../../services/companyService";

function Register() {
    const [messageApi, ContextHolder] = message.useMessage();
    const navigate = useNavigate();

    const onFinish = async (values) => {
        values.token = generateToken();
        const checkExitsEmail = await checkExits("email", values.email);
        const checkExitsPhone = await checkExits("phone", values.phone);
        if (checkExitsEmail.length > 0) {
            messageApi.error("Email đã tồn tại");
        } else if (checkExitsPhone.length > 0) {
            messageApi.error("Số điện thoại đã tồn tại");
        } else {
            const results = await createCompany(values);
            if (results) {
                navigate("/login");
            }
        }
    }

    return (
        <>
            {ContextHolder}
            <Row justify="center">
                <Col span={12}>
                    <Card title="Đăng kí tài khoản"  style={{ maxWidth: 400 }} >
                        <Form onFinish={onFinish} layout="vertical" initialValues={{ remember: true }}
                            style={{ maxWidth: 360 }}
                        >
                            <Form.Item label="Tên công ty" name="companyName" rules={rules}>
                                <Input />
                            </Form.Item>

                            <Form.Item label="Email" name="email" rules={rules}>
                                <Input />
                            </Form.Item>

                            <Form.Item label="Số điện thoại" name="phone" rules={rules}>
                                <Input />
                            </Form.Item>

                            <Form.Item label="Mật khẩu" name="password" rules={rules}>
                                <Input.Password />
                            </Form.Item>

                            <Form.Item>
                                <Button type="primary" htmlType="submit">Đăng kí</Button>
                            </Form.Item>

                        </Form>
                    </Card>
                </Col>
            </Row>
        </>
    )
}

export default Register;