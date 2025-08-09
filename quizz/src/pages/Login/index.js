import { Form, Input, Checkbox, Button, Flex } from "antd";
import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { NavLink, useNavigate } from "react-router-dom";
import { login } from "../../services/usersService";
import { setCookie } from "../../helpers/cookie";
import {useDispatch} from "react-redux";
import { checkLogin } from "../../actions/login";
function Login() {
    const navigate=useNavigate();
    const dispatch=useDispatch();

    const handleSubmit = async (e) => {
        const email = e.email;
        const password = e.password;
        const response = await login(email, password);
        if (response && response.length > 0 && response[0]) {
            setCookie("id", response[0].id,1);
            setCookie("email",response[0].email,1);
            setCookie("fullName",response[0].fullName,1);
            setCookie("token",response[0].token,1);
            dispatch(checkLogin(true));
            navigate("/");
        }else{
            alert("Sai tài khoản hoặc mật khẩu");
        }
    }
    return (
        <>
            {/* <form>
            <h2>Login Quiz</h2>
            <div>
                <input type="email" placeholder="Nhập email của bạn"/>
            </div>
            <div>
                <input type="password" placeholder="Nhập mật khẩu của bạn" />
            </div>
            <button>Login</button>
        </form> */}
            <div className="login-page">
                <div className="login-page__form">

                    <Form
                        name="login"
                        initialValues={{ remember: true }}
                        style={{ maxWidth: 360 }}
                        onFinish={handleSubmit}
                    >
                        <Form.Item
                            name="email"
                            rules={[{ required: true, message: 'Please input your Username!' }]}
                        >
                            <Input prefix={<UserOutlined />} placeholder="Email" type="email" />
                        </Form.Item>
                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: 'Please input your Password!' }]}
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
                            <Button block type="primary" htmlType="submit" >
                                Login
                            </Button>
                            or <NavLink to="/register">Register now</NavLink>
                        </Form.Item>
                    </Form>
                </div>
            </div>
        </>
    )
}
export default Login;