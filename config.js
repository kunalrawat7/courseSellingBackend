// config.js is created to avoid circular dependency
const JWT_user_secret = process.env.JWT_user_secret;

// Use different string to sign for admin and user because both can have same id and also middleware can't differentitate
const JWT_ADMIN_SECRET = process.env.JWT_ADMIN_SECRET;

module.exports = {
    JWT_user_secret:JWT_user_secret,
    JWT_ADMIN_SECRET:JWT_ADMIN_SECRET
}