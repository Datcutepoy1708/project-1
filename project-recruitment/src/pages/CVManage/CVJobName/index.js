
import { useEffect, useState } from "react";
import { getListJob } from "../../../services/jobService";
import { getCookie } from "../../../helpers";

function CVJobName(props) {
    const { record } = props;
    const [jobName, setJobName] = useState("");
    const idCompany = getCookie("id");

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getListJob(idCompany); // Truyền idCompany vào
            if (response) {
                // Tìm job có id trùng với record.idJob
                const foundJob = response.find(job => job.id === record.idJob);
                if (foundJob) {
                    setJobName(foundJob.name);
                } else {
                    setJobName("Job không tồn tại");
                }
            }
        };
        fetchApi();
    }, [record.idJob, idCompany])

    return (
        <>
            {jobName}
        </>
    )
}

export default CVJobName;