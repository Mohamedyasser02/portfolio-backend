import Project from "../model/Project.js";

function createProject(requestBody, file) {
    const project = new Project({
        title: requestBody.title,
        description: requestBody.description,
        gitHubUrl: requestBody.github,
        liveUrl: requestBody.link,
        technologies: requestBody.technologies.split(',').map(tech => tech.trim()),
        imageUrl: file ? file.filename : undefined
    });
    return project.save();
}


function getAllProjects() {
    return Project.find();
}

function getProjectById(projectId) {
    return Project.findById(projectId);
}

function updateProject(projectId, requestBody, file) {
    const updateData = {
        title: requestBody.title,
        description: requestBody.description,
        gitHubUrl: requestBody.github,
        liveUrl: requestBody.link,
        technologies: requestBody.technologies.split(',').map(tech => tech.trim()),
        imageUrl: file ? file.filename : undefined
    };
    return Project.findByIdAndUpdate(projectId, updateData, { new: true });
}

function deleteProject(projectId) {
    return Project.findByIdAndDelete(projectId);
}

export default {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject,
};