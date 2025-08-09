import { useEffect, useState } from "react";
import { getAnswersByUserId } from "../../services/answersService";
import { getListTopic } from "../../services/topicService";
import { Link } from "react-router-dom";
import { Button } from "antd";
function Answer() {

    const [dataAnswer, setDataAnswers] = useState([]);

    useEffect(() => {
        const fetchApi = async () => {
            const answersByUserId = await getAnswersByUserId();
            const topics = await getListTopic();

            let result = [];
            for (let i = 0; i < answersByUserId.length; i++) {
                result.push({
                    ...topics.find(item => String(item.id) === String(answersByUserId[i].topicId)),
                    ...answersByUserId[i]
                });
            }
            setDataAnswers(result);
        }
        fetchApi();
    }, [])

    return (
        <>
            <h2>Danh sách các bài đã luyện tập: </h2>

            {dataAnswer.length > 0 && (
                <table>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Tên chủ đề</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {dataAnswer.map(item => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.value}</td>
                                <td>
                                    <Link to={"/result/" + item.id}  ><Button>Xem chi tiết</Button></Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

        </>
    )
}
export default Answer;