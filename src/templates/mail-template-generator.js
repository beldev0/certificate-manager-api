const createPasswordTemplate = (code) => {
    return `
        <div style="font-family: Arial, sans-serif; padding:20px;">
            <h2>Welcome 👋</h2>
            <p>Your account has been created successfully.</p>
            <p>This is your verification code valid for just 1 hour ${code}</p>
        </div>
    `
}

module.exports = {
    createPasswordTemplate
}