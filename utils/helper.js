// Crypto modules
import { createHmac, randomBytes } from "node:crypto";

// JWT modules
import jwt from 'jsonwebtoken';

/**
 * Sends a standardized success response for API calls.
 *
 * @function responseSuccess
 * @param {import("express").Response} res - Express response object.
 * @param {number} code - HTTP status code to send in the response.
 * @param {object} [data={}] - Optional data object to include in the response.
 * @param {string} [message=""] - Optional message to send instead of data.
 * @returns {import("express").Response} - Express response object with JSON payload.
 *
 * @example
 * // Send success response with data
 * responseSuccess(res, 200, { userId: 1 });
 *
 * @example
 * // Send success response with message
 * responseSuccess(res, 200, {}, "User created successfully");
 */
export function responseSuccess(res, code, data = {}, message = "") {
    if (!Object.keys(data) && message.length > 0) {
        return res.status(code).json({ success: true, message });
    } else return res.status(code).json({ success: true, data });
}

/**
 * Sends a standardized error response for API calls.
 *
 * @function responseError
 * @param {import("express").Response} res - Express response object.
 * @param {number} code - HTTP status code to send in the response.
 * @param {string} message - Error message describing the issue.
 * @param {Object} error - Optional error object describing the issue.
 * @returns {import("express").Response} - Express response object with JSON payload.
 *
 * @example
 * responseError(res, 400, "Invalid request parameters");
 */
export function responseError(res, code, message, error = {}) {
    if (!Object.keys(error) && message.length > 0) {
        return res.status(code).json({ success: false, error });
    } else res.status(code).json({ success: false, message });
}

/**
 * Generates a salted hash for a given password.
 *
 * @function generateHashedPassword
 * @param {string} password - The plain text password to be hashed.
 * @param {string} customSalt - Optional existing salt.
 * @returns {{ salt: string, hashedPassword: string }} - The generated salt and hashed password.
 *
 * @example
 * const { salt, hashedPassword } = generateHashedPassword("myPassword123");
 * console.log(salt, hashedPassword);
 */
export function generateHashedPassword(password, customSalt = "") {
    // Generate a random salt
    const salt = customSalt.length > 0 ? customSalt : randomBytes(256).toString('hex');

    // Creating a hash for password using the generated salt
    const hashedPassword = createHmac('sha256', salt).update(password).digest('hex');

    // Return generated salt and hashed password
    return { salt, hashedPassword };
}

/**
 * Verifies whether the provided password matches the stored hashed password.
 *
 * @function checkPassword
 * @param {string} inputPassword - The plain text password input from the user.
 * @param {string} storedHash - The hash password stored in the database.
 * @param {string} salt - The stored salt retrieved from the database.
 * @returns {boolean} - Returns `true` if the password is correct, otherwise `false`.
 *
 */
export function checkPassword(inputPassword, storedHash, salt) {
    // Generate a hash using the stored salt
    const { hashedPassword: newHash } = generateHashedPassword(inputPassword, salt);

    // Return true if new hash matches user input password, else false
    return newHash === storedHash;
}

/**
 * Generates a JSON Web Token (JWT) for authentication.
 *
 * @function generateAuthToken
 * @param {object} payload - The data to encode inside the JWT (e.g., user ID, email).
 * @returns {string} - A signed JWT token valid for 1 day.
 *
 * @example
 * const token = generateAuthToken({ id: 123, email: "john@example.com" });
 * console.log(token); // "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 */
export function generateAuthToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '1d' });
}

/**
 * Verifies and decodes a JSON Web Token (JWT).
 *
 * @function verifyAuthToken
 * @param {string} token - The JWT string to verify.
 * @returns {string} - The user ID extracted from the decoded token.
 * @throws {Error} - Throws an error if the token is invalid or expired.
 */
export function verifyAuthToken(token) {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);

    return decodedToken.id;
}

/**
 * Generates a random character index and casing flag.
 *
 * @param {number} indexM - The exclusive upper bound for the character index
 *                          (valid indices: 0 to indexM - 1).
 * @param {number} caseM - The exclusive upper bound for casing decision
 *                         (should be 2 → results: 0 = lowercase, 1 = uppercase).
 * @returns {{ index: number, casing: 0 | 1 }}
 *          An object containing:
 *            - index: Random integer between 0 and indexM - 1
 *            - casing: Either 0 (lowercase) or 1 (uppercase)
 * @example
 *  generateIndexAndCaseType(26, 2);
 *  => { index: 14, casing: 1 }
 */
export function generateIndexAndCaseType(indexM, caseM) {
    const index = Math.floor(Math.random() * indexM);
    const casing = Math.floor(Math.random() * caseM);

    return { index, casing };
}