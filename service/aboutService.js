import About from "../model/About.js";

function getAbout() {
    return About.findOne();
}

function createAbout(aboutReq){
    return About.create(aboutReq);
}

function updateAbout(aboutReq){
    return About.findOneAndUpdate({}, aboutReq, { returnDocument: "after" });
}

export default {
    getAbout,
    createAbout,
    updateAbout 
};