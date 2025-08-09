import { Link } from "react-router-dom";
import {DashboardOutlined,UserOutlined,UnorderedListOutlined,FileDoneOutlined} from "@ant-design/icons"
import { Menu } from "antd";
function MenuSider() {
    const items = [
        {
        label: <Link to="/admin">Tổng quan</Link>,
        icon: <DashboardOutlined />,
        key:"menu-1"
        },
        {
           label: <Link to="/info-company">Thông tin công ty</Link>,
           icon: <UserOutlined />,
           key: "menu-2"
        },
        {
            label: <Link to="/job-manage">Quản lý việc làm</Link>,
            icon: <UnorderedListOutlined />,
            key: "menu-3"
        },
        {
            label : <Link to="/cv-manage">Quản lý CV</Link>,
            icon: <FileDoneOutlined />,
            key: "menu-4"
        }
    ]
    return (
        <>
        <Menu mode="inline" items={items} defaultSelectedKeys={["menu-1"]} defaultOpenKeys={["menu-1"]}/>
        </>
    )
}

export default MenuSider;