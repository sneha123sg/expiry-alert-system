const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    secure: true,
    host: "smtp.gmail.com",
    service: "gmail",
    port: 465,  // for smtps - 465, for smtp - 5
    auth:{
        user:process.env.EMAIL,
        pass:process.env.APP_PASSWORD,
    }
});

// function sendMail(to, sub, msg){
//     transporter.sendMail({
//         to:to,
//         subject:sub,
//         html:msg,
//     });
// }

module.exports=transporter;
// sendMail("snehasguggari2040@gmail.com", "This is subject", "This is test msg");