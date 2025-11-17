const Kafka = require("../Core/Kafka");
let admin = Kafka.admin();
let isAdminConnected = false; 

const getAdmin = async () => {
    console.log("Connecting to Admin!!");
    if(isAdminConnected) return admin;

    await admin.connect();
    isAdminConnected = true;
    
    return admin;
}

const disconnectAdmin = async() => {
    console.log("Disconnecting Admin!!");
    if(!isAdminConnected) return; 

    admin.disconnect(); 
    isAdminConnected = false; 
}


module.exports = {
    getAdmin, 
    disconnectAdmin
}