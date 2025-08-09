import { Button, Input, Flex, Form, Checkbox, Row, Col, Card, message } from "antd";
import { rules } from "../../contants/rules";
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {useDispatch} from "react-redux";
import {login} from "../../services/companyService"
import  {setCookie } from "../../helpers";
import { checkLogin } from "../../actions";
function Login() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [messageApi,contextHolder]=message.useMessage();
    const onFinish= async(values)=> {
        const data = await login(values.email,values.password);
         if(data.length > 0){
            const time=1;
            setCookie("id",data[0].id,time);
            setCookie("companyName",data[0].companyName,time);
            setCookie("email",data[0].email,time);
            setCookie("password",data[0].password,time);
            setCookie("token",data[0].token,time);
            dispatch(checkLogin(true));
            navigate("/");
         }else{
            messageApi.error("Tài khoản hoặc mật khẩu không chính xác");
         }
    }

    return (
        <>
        {contextHolder}
        <Row justify="center">
            <Col span={12}>
                <Card title="Đăng nhập tài khoản" style={{ maxWidth: 400 }}>
                    <Form
                        name="login"
                        initialValues={{ remember: true }}
                        style={{ maxWidth: 360 }}
                        onFinish={onFinish}
                        layout="vertical"
                    >
                        <Form.Item
                            name="email"
                            rules={rules}
                        >
                            <Input prefix={<UserOutlined />} placeholder="Email" />
                        </Form.Item>
                        <Form.Item
                            name="password"
                            rules={rules}
                        >
                            <Input.Password prefix={<LockOutlined />} type="password" placeholder="Password" />
                        </Form.Item>
                        <Form.Item>
                            <Flex justify="space-between" align="center">
                                <Form.Item name="remember" valuePropName="checked" noStyle>
                                    <Checkbox>Remember me</Checkbox>
                                </Form.Item>
                            </Flex>
                        </Form.Item>

                        <Form.Item>
                            <Button block type="primary" htmlType="submit">
                                Log in
                            </Button>
                            or <Link to="/register">Register Now</Link>
                        </Form.Item>
                    </Form>
                </Card>
            </Col>
        </Row>
        </>
    );
}

export default Login;