import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAnswer, getAnswersByUserId } from "../../services/answersService";
import { quizListTopic } from "../../services/questionsService";
import { Button } from "antd";
import "./result.scss";
import { getTopic } from "../../services/topicService";

function Result() {
    const params = useParams();
    const [dataResult, setDataResult] = useState([]);
    const count = dataResult.filter(item => item.yourAnswer === item.correctAnswer).length;
    const percenTage = ((count / dataResult.length) * 100).toFixed(2);
    const navigate = useNavigate();
    const handleClick = async () => {
        const dataAnswer = await getAnswer(params.id);
        navigate(`/quiz/${dataAnswer.topicId}`);
    }

    useEffect(() => {
        const fetchApi = async () => {
            const dataAnswer = await getAnswer(params.id);
            const dataQuestions = await quizListTopic(dataAnswer.topicId);

            console.log(dataAnswer);
            console.log(dataQuestions);

            let resultFinal = [];
            for (let i = 0; i < dataQuestions.length; i++) {
                resultFinal.push({
                    ...dataQuestions[i],
                    ...dataAnswer.answers.find(item => String(item.questionId) === String(dataQuestions[i].id))
                });
            }
            setDataResult(resultFinal);
        }
        fetchApi();


    }, [])

    console.log(dataResult);



    return (
        <>
            <h1>Kết quả : </h1>
            <p>Số câu đúng : <strong>{count} / {dataResult.length}</strong></p>
            <p>Tỷ lệ số câu đúng : <strong>{percenTage}</strong>%</p>
            <Button type="primary" onClick={handleClick}>Làm lại</Button>
            <h3> Đáp án chi tiết: </h3>
            <div className="result__list">
                {dataResult.map((item, index) => (
                    <div className="result__item" key={item.id}>
                        <p>Câu {index + 1}: {item.question}</p>

                        {parseInt(item.correctAnswer) === parseInt(item.yourAnswer) ? (<span className="result__tag result__tag--true">
                            Đúng
                        </span>) : (<span className="result__tag result__tag--false">
                            Sai
                        </span>)}


                        {item.answers.map((itemAns, indexAns) => {

                            let checked = false;
                            let className = "";
                            if (item.yourAnswer === indexAns) {
                                checked = true;
                                className += "result__item--selected"
                            }

                            if (item.correctAnswer === indexAns
                            ) {
                                className += " result__item--result"
                            }

                            return (
                                <div className="result__answer" key={indexAns}>
                                    <input type="radio" checked={checked} disabled />
                                    <label className={className} >{itemAns}</label>
                                </div>
                            )
                        })}
                    </div>
                ))}
            </div>
        </>
    )
}

export default Result;