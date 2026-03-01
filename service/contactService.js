import Contact from "../model/Contact.js";


function createContact(contactReq){
    return Contact.create(contactReq);
}

function getAllContacts(){
    return Contact.find();
}

function getContactById(id){
    return Contact.findById(id);
}
function updateContact(id, contactReq){
    return Contact.findByIdAndUpdate(id, contactReq, { returnDocument: "after" });
}

function deleteContact(id){
    return Contact.findByIdAndDelete(id);
}

export default { 
    createContact,
    getAllContacts,
    getContactById,
    updateContact,
    deleteContact };