import { get } from "../utils"

export const quizListTopic = async(topicId)=> {
    const result= await get(`questions?topicId=${topicId}`);
    return result;
}