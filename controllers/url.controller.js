// Helper functions
import { responseError, responseSuccess } from "../utils/helper.js";

// Validations
import { urlValidationSchema } from "../validations/request.validations.js";

// Services
import {
    createAShortUrl,
    deleteSingleURL,
    generateShortCode,
    getAllURL,
    getURLByShortCode
} from "../services/url.services.js";

// Function to create a short url for target URL
export async function shortenURL(req, res) {
    // Extracting user details from the custom req field
    const user = req.user;

    // Validating request
    const validationResult = await urlValidationSchema.safeParseAsync(req.body);

    // If request validation fails, return with an error
    if (validationResult.error) return responseError(res, 400, '', { reason: validationResult.error });

    // Extract validated fields
    const { url } = validationResult.data;

    try {
        // Generate a Short Code using the desired service
        const shortCode = generateShortCode(6);

        // Create an entry of Shortened URL in the database with a desired service
        const shortenedURL = await createAShortUrl(shortCode, user.id, url);

        // Return with shortened url data
        return responseSuccess(res, 201, shortenedURL);
    } catch (error) {
        console.error("Error generating a URL ::", error);
        return responseError(res, 500, 'Internal Server Error!');
    }
}

// Function to redirect to the Target URL
export async function redirectToTarget(req, res) {
    // Extracting short code from the route parameters
    const { shortCode } = req.params;

    try {
        // Fetching the Target URL with the desired service
        const result = await getURLByShortCode(shortCode);

        // If not found, return with an error
        if (!result) return responseError(res, 404, "The requested URL wasn't found. Please try again!");

        // Redirect to the target URL
        return res.redirect(result.targetURL);
    } catch (error) {
        console.error("Error redirecting ::", error);
        return responseError(res, 500, 'Internal Server Error!');
    }
}

// Function to fetch all the URLs for a user
export async function fetchAllURLForAnUser(req, res) {
    // Extracting user id from the route parameters
    const { userId } = req.params;

    try {
        // Fetching URL List with the desired service
        const urls = await getAllURL(userId);

        // Return URL list
        return responseSuccess(res, 200, urls);
    } catch (error) {
        console.error("Error fetching URLs ::", error);
        return responseError(res, 500, 'Internal Server Error!');
    }
}

// Function to delete a URL using id
export async function deleteURLById(req, res) {
    // Extracting url ID from parameters
    const { urlId } = req.params;

    // Extracting user details from the custom req field
    const user = req.user;

    try {
        // Deleting url using desired service
        await deleteSingleURL(user.id, urlId);

        // Return with a success message
        return responseSuccess(res, 200, { message: 'URL deleted successfully!' });
    } catch (error) {
        console.error("Error deleting an URL ::", error);
        return responseError(res, 500, 'Internal Server Error!');
    }
}