import Job from "../model/Jobs.js";
function createJob(jobReq){
    return Job.create(jobReq);
}

function getAllJobs(){
    return Job.find();
}
function getJobById(id){
    return Job.findById(id);
}
function updateJob(id, jobReq){
    return Job.findByIdAndUpdate(id, jobReq, { returnDocument: "after" });
}

function deleteJob(id){
    return Job.findByIdAndDelete(id);
}

export default{
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
}