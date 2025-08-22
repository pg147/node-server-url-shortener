// Helper functions
import { responseError, verifyAuthToken } from "../utils/helper.js";

// Services
import { getUserById } from "../services/user.services.js";

/**
 * Express middleware to verify and authenticate a user using JWT.
 *
 * Extracts the token from cookies or authorization headers, verifies it,
 * retrieves the corresponding user from the database, and attaches the
 * user object to the `req` object for further use in the request lifecycle.
 *
 * @async
 * @function verifyUser
 * @param {import("express").Request} req - The Express request object.
 * @param {import("express").Response} res - The Express response object.
 * @param {import("express").NextFunction} next - The next middleware function in the stack.
 * @returns {Promise<e.Response<any, Record<string, any>>>} - Sends an error response if verification fails,
 *   otherwise passes control to the next middleware.
 */
export async function verifyUser(req, res, next) {
    // Extracting token either from cookies or authorization headers
    const token = req.headers['authorization'].split(' ')[1];

    // If no token was found, return with a conflict error
    if (!token) return responseError(res, 409, 'Unauthorized Access!');

    // Verify token and get user id using desired function
    const userId = verifyAuthToken(token);

    try {
        // Fetch the user using extracted userid with the desired service
        const user = await getUserById(userId);

        // If no user was found, return with a conflict error
        if (!user) return responseError(res, 409, 'Invalid Token!');

        // Store user details in a custom req field
        req.user = user;

        // Pass on to the next function
        next();
    } catch (error) {
        console.error('Error verifying the user ::', error);
        return responseError(res, 500, 'Internal Server Error!');
    }
}