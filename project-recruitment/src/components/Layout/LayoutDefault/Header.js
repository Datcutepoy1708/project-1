import { Button } from "antd";
import {  NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
function Header() {
    const isLogin=useSelector(state=>state.loginReducer);
    return (
        <>
            <header className="layout-default__header">
                <div className="layout-default__logo">IT JOBS</div>
                <div className="layout-default__account">
                    <ul>
                        {isLogin ? (<>
                            <li><NavLink to="/admin"><Button>Quản lý</Button></NavLink></li>
                            <li><NavLink to="/logout"><Button>Đăng xuất</Button></NavLink></li>

                        </>) : (<>
                            <li><NavLink to="/login"><Button>Đăng nhập</Button></NavLink></li>
                            <li><NavLink to="/register"><Button>Đăng kí</Button></NavLink></li>
                        </>)}
                    </ul>
                </div>
            </header>
        </>
    )
}
export default Header;