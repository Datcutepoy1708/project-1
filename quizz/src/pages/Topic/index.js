import { Link } from "react-router-dom";
import { Button } from "antd";
import "./topic.scss";
import { useEffect, useState } from "react";
import { getListTopic } from "../../services/topicService";
function Topic() {
    const [topics, setTopics] = useState([]);

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getListTopic();
            setTopics(response);
        }
        fetchApi()
    }, [])

    return (
        <>
            <h2>Danh sách các chủ đề</h2>

            {topics.length > 0 && (
                <table>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Tên chủ đề</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {topics.map(item => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.value}</td>
                                <td>
                                    <Link to={"/quiz/" + item.id}  ><Button>Làm bài</Button></Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

        </>
    )
}

export default Topic;