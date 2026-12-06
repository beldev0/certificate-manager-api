const transporter = require('./../config/nodemailer.config.js')
const { createPasswordTemplate } = require('../templates/mail-template-generator.js')


const sendCreatePasswordMail = async ({ to, code }) => {
    const mailOptions = {
        from: process.env.FROM_EMAIL,
        to,
        subject : "Account verification link",
        html: createPasswordTemplate(code),
    };
    return await transporter.sendMail(mailOptions);
}

module.exports = {  
    sendCreatePasswordMail
}