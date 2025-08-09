import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTopic } from "../../services/topicService";
import { quizListTopic } from "../../services/questionsService";
import {Button} from "antd";
import { getCookie } from "../../helpers/cookie";
import { createAnswer } from "../../services/quizService";
function Quiz() {

    const params = useParams();
    const [dataTopic, setDataTopic] = useState([]);
    const [dataQuestions, setDataQuestions] = useState([]);
    const navigate=useNavigate();

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getTopic(params.id);
            setDataTopic(response);
        }
        fetchApi();
    }, [])

    useEffect(() => {
        const fetchApi = async () => {
            const response = await quizListTopic(params.id);
            setDataQuestions(response);
        }
        fetchApi();
    }, [])

    const handleSubmit = async(e)=>{
        e.preventDefault();
        console.log(e);

        let selectedAnswers = [];

        for(let i=0 ; i <e.target.elements.length;i++){
            if(e.target.elements[i].checked){
                 const name=e.target.elements[i].name;
                 const value=e.target.elements[i].value;

                 selectedAnswers.push({
                    questionId: parseInt(name),
                    yourAnswer: parseInt(value)
                 })
                 console.log(name,value); 
            }
        }

        let options = {
            userId: parseInt(getCookie("id")),
            topicId: parseInt(params.id),
            answers: selectedAnswers
        };

        const response= await createAnswer(options);

        if(response){
            navigate(`/result/${response.id}`);
        }
    }


    return (
        <>
            <h2> Bài Quiz có chủ đề : {dataTopic && (<>{dataTopic.value}</>)}</h2>


            <div className="form-quiz">
                <form onSubmit={handleSubmit}>
                    {dataQuestions.map((item, index) => (
                        <div className="form-quiz__item" key={item.id}>
                            <p>Câu {index + 1}: {item.question}</p>
                            {item.answers.map((itemAns, indexAns) => (
                                <div className="form-quiz__answer" key={indexAns}>
                                    <input type="radio" name={item.id} value={indexAns} id={`quiz-${item.id}-${indexAns}`} />
                                    <label htmlFor={`quiz-${item.id}-${indexAns}`}>{itemAns}</label>
                                </div>
                            ))}
                        </div>
                    ))}
                    <Button htmlType="submit" type="primary">Nộp bài</Button>
                </form>
            </div>


        </>
    )
}

export default Quiz;