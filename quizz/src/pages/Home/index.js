import { getCookie } from "../../helpers/cookie";

function Home() {
    const token= getCookie("token");
    return (
        <>
        <h2>Trang web luyện tập trắc nghiệm về HTML, CSS, React</h2>
        {token ? (
            <>
            <h3>Trang web sẽ giúp cho các bạn nắm rõ hơn về các kiến thức HTML,CSS,React</h3>
            </>
        ):(
           <></>
        )}
        </>
    )
}

export default Home;