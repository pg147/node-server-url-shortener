// Helper functions
import { checkPassword, generateAuthToken, generateHashedPassword, responseError, responseSuccess } from "../utils/helper.js";

// User Services
import { getUserByEmail, createNewUser } from "../services/user.services.js";

// Validations
import { signupValidationSchema } from "../validations/request.validations.js";

// Function to sign up a new user
export async function signup(req, res) {
    // Validating request
    const validationResult = await signupValidationSchema.safeParseAsync(req.body);

    // If request validation fails, return with an error
    if (validationResult.error) return responseError(res, 400, `${validationResult.error.message}`);

    // Extract validated fields
    const { firstName, lastName, email, password } = validationResult.data;

    try {
        // Checking if the user with the requested email exists already in the database
        const existingUser = await getUserByEmail(email);

        // If exists, return with a conflict error
        if (existingUser) return responseError(res, 409, `User with email [${email}] already exists!`);

        // Generate salt and hashed password
        const { salt, hashedPassword } = generateHashedPassword(password);

        // Create a user with the desired user service
        const user = await createNewUser(firstName, lastName, email, hashedPassword, salt);

        // Return the user data [id]
        return responseSuccess(res, 201, user);
    } catch (error) {
        console.error("Error in signing up the user ::", error);
        return responseError(res, 500, 'Internal Server Error!');
    }
}

// Function to log in a user
export async function login(req, res) {
    // Extract fields
    const { email, password: inputPassword } = req.body;

    try {
        // Fetching the user using email from the database
        const user = await getUserByEmail(email);

        // If no user was found, return with an error
        if (!user) return responseError(res, 404, `User with email [${email}] doesn't exist. Please Signup!`);

        // Validate the input password
        const validatePassword = checkPassword(inputPassword, user.password, user.salt);

        // If password validation fails, return with an error
        if (!validatePassword) return responseError(res, 400, 'Incorrect Password!');

        // Generate a token
        const token = generateAuthToken({ id: user.id });

        // Return with the generated token
        return responseSuccess(res, 200, token);
    } catch (error) {
        console.error("Error while logging in the user ::", error);
        return responseError(res, 500, 'Internal Server Error!');
    }
}