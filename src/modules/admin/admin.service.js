const { sendCreatePasswordMail } = require("./../../lib/mailer.js");
const crypto = require("crypto");

const adminServiceFactory = (userRepo, verificationTokenRepo) => {
  return {
    async createAgent(email) {
      const user = await userRepo.createUser({ email });

      const code = crypto.randomInt(100000, 1000000).toString();

      await verificationTokenRepo.createVerificationToken(user.id, code);

      await sendCreatePasswordMail({ to: email, code });
      return true;
    },
  };
};


module.exports = adminServiceFactory