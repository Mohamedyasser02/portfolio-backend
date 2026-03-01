import Skill from "../model/Skills.js";

function createSkill(skillRequest){
    return Skill.create(skillRequest);
}

function getAllSkills(){
    return Skill.find();
}

function getSkillById(id){
    return Skill.findById(id); 
}
function deleteSkill(id){
    return Skill.findByIdAndDelete(id);
}

export default {
    createSkill,
    getAllSkills,
    getSkillById,
    deleteSkill
}
