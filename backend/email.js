const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    secure: true,
    host: "smtp.gmail.com",
    port: 465,  // for smtps - 465, for smtp - 5
    auth:{
        user:"snehas.guggari@gmail.com",
        pass:""
    }
});

function sendMail(to, sub, msg){
    transporter.sendMail({
        to:to,
        subject:sub,
        html:msg,
    });
}

sendMail("snehasguggari2040@gmail.com", "This is subject", "This is test msg");