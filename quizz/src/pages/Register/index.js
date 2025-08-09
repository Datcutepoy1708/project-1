import { Form, Button, Input } from "antd";
import { checkExits, register } from "../../services/usersService";
import { generateToken } from "../../helpers/generateToken";
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate= useNavigate();
    const handleSubmit = async (e) => {
        const fullName = e.fullName;
        const email = e.email;
        const password = e.password;
        
    console.log('Extracted:', { fullName, email, password });
        const checkExitsEmail = await checkExits("email", email);
        if (checkExitsEmail.length > 0) {
            alert("email  đã tồn tại")
        } else {
            const options = {
                fullName: fullName,
                email: email,
                password: password,
                token: generateToken(),
            }
            const response = await register(options);
            if(response){
                navigate("/login");
            }else{
                alert("Đăng kí thất bại");
            }
        }
    }
        // const handleSubmit = async (e) => {
        // console.log('=== START HANDLESUBMIT ===');
        
        // const fullName = e.fullName;
        // const email = e.email;
        // const password = e.password;

        // console.log('Extracted:', { fullName, email, password });

        // const checkExitsEmail = await checkExits("email", email);
        // console.log('Check result:', checkExitsEmail);
        
        // if (checkExitsEmail.length > 0) {
        //     alert("email đã tồn tại")
        // } else {
        //     const options = {
        //         fullName: fullName,
        //         email: email,
        //         password: password,
        //         token: generateToken(),
        //     }
            
        //     console.log('=== BEFORE REGISTER ===');
        //     console.log('Options:', options);
            
        //     const response = await register(options);
        //     console.log('=== AFTER REGISTER ==='); // ✅ Xem có chạy đến đây không
        //     console.log('Response:', response);
        //     console.log('Response type:', typeof response);
            
        //     if(response){
        //         console.log('=== BEFORE NAVIGATE ==='); // ✅ Xem có chạy đến đây không
        //         navigate("/login");
        //     } else {
        //         alert("Đăng kí thất bại");
        //     }
        // }

    return (
        <>
            <>
                <h2>Register</h2>
                <Form
                    name="register"
                    style={{ maxWidth: 600 }}
                    scrollToFirstError
                    onFinish={handleSubmit}
                >

                    <Form.Item
                        name="fullName"
                        label="Full Name"
                        tooltip="What do you want others to call you?"
                        rules={[{ required: true, message: 'Please input your fullname!', whitespace: true }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="email"
                        label="E-mail"
                        rules={[
                            {
                                type: 'email',
                                message: 'The input is not valid E-mail!',
                            },
                            {
                                required: true,
                                message: 'Please input your E-mail!',
                            },
                        ]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        label="Password"
                        rules={[
                            {
                                required: true,
                                message: 'Please input your password!',
                            },
                        ]}
                        hasFeedback
                    >
                        <Input.Password />
                    </Form.Item>

                    <Form.Item
                        name="confirm"
                        label="Confirm Password"
                        dependencies={['password']}
                        hasFeedback
                        rules={[
                            {
                                required: true,
                                message: 'Please confirm your password!',
                            },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('password') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('The new password that you entered do not match!'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit">
                            Register
                        </Button>
                    </Form.Item>
                </Form>
            </>
        </>
    )
}

export default Register;