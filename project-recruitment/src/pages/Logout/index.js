import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteAllCookie } from "../../helpers";
import { useEffect } from "react";
import { checkLogin } from "../../actions";

function Logout() {
    const navigate=useNavigate();
    const dispatch=useDispatch();
    deleteAllCookie();
    useEffect(()=>{
        dispatch(checkLogin(false));
        navigate("/login");
    },[])
    return (
        <>
        </>
    )
}
export default Logout;
