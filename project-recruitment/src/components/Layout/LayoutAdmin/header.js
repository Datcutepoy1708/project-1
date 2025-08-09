import { NavLink } from "react-router-dom";
import { Button } from "antd";
import { useState } from "react";
import { UnorderedListOutlined } from '@ant-design/icons';
import "./layoutAdmin.scss";
function HeaderAdmin({ collapsed, setCollapsed }) {
    return (
        <header className="layout-admin__header">
            <div className="layout-admin__left">
                <div className="layout-admin__left--logo">IT ADMIN</div>
                <div className="layout-admin__left--nav">
                    <div className="layout-admin__collapse" onClick={() => setCollapsed(!collapsed)}>
                        <UnorderedListOutlined />
                    </div>
                </div>
            </div>

            <div className="layout-admin__right">
                <ul>
                    <li><NavLink to="/"><Button>Trang chủ</Button></NavLink></li>
                    <li><NavLink to="/logout"><Button>Đăng xuất</Button></NavLink></li>
                </ul>
            </div>
        </header>
    );
}

export default HeaderAdmin;