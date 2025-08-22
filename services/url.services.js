// Helper functions
import { generateIndexAndCaseType, responseError } from "../utils/helper.js";

// Configurations
import { db } from "../lib/db.js";

// Drizzle ORM helpers
import { and, eq } from "drizzle-orm";

// Database Schemas/table
import { urls } from "../models/index.js";

// External services
import { getUserById } from "./user.services.js";

/**
 * Service to generate a random short code of specified length.
 *
 * @param {number} length - Desired length of the short code (default = 6).
 * @returns {string} Generated short code consisting of random
 *                   lowercase and uppercase letters.
 *
 * Logic:
 * - Loop until the required length is reached.
 * - For each iteration:
 *   - Randomly pick a character index from the alphabet string.
 *   - Randomly decide whether the character should be lowercase or uppercase.
 * - Append the processed character to the short code.
 */
export function generateShortCode(length = 6) {
    // String for looping
    const str = 'abcdefghijklmnopqrstuvwxyz';

    // Initialized a short code variable
    let shortCode = "";

    // Looping till short code length {e.g., Length = 6 -> 6 Times}
    for (let i = 0; i < length; i++) {
        // Extracting string index and character casing decision
        const { index, casing } = generateIndexAndCaseType(str.length, 2);

        // Append characters a/c to the character casing decision
        switch (casing) {
            // 0 -> lowercase
            case 0 : shortCode += str.charAt(index).toLowerCase()
                break;

            // 1 -> uppercase
            case 1 : shortCode += str.charAt(index).toUpperCase()
                break;
        }
    }

    // Return the generated short code
    return shortCode;
}

/**
 * Creates and stores a new shortened URL entry in the database.
 *
 * @async
 * @function createAShortUrl
 * @param {string} shortenedCode - The unique short code representing the URL.
 * @param {string} userId - The ID of the user who created the shortened URL.
 * @param {string} targetURL - The original target URL that the short code should redirect to.
 * @returns {Promise<{ id: number, shortenedCode: string, targetURL: string }>} -
 *   Returns the created shortened URL record with its ID, short code, and target URL.
 */
export async function createAShortUrl(shortenedCode, userId, targetURL) {
    // Create an entry of Shortened URL in the database
    const [shortenedURL] = await db.insert(urls).values({
        shortenedCode,
        userId,
        targetURL
    }).returning({ id: urls.id, shortenedCode: urls.shortenedCode, targetURL: urls.targetURL });

    return shortenedURL;
}

/**
 * Retrieves the original target URL from the database using its shortened code.
 *
 * @async
 * @function getURLByShortCode
 * @param {string} shortCode - The unique shortened code representing the URL.
 * @returns {Promise<{ targetURL: string }|undefined>} -
 *   Returns the target URL object if found, otherwise `undefined`.
 */
export async function getURLByShortCode(shortCode) {
    const [data] = await db.select({ targetURL: urls.targetURL }).from(urls).where(eq(urls.shortenedCode, shortCode));

    return data;
}

/**
 * Retrieves a shortened URL entry from the database by its unique ID.
 *
 * @async
 * @function getURLById
 * @param {string} urlId - The unique identifier of the shortened URL.
 * @returns {Promise<object|undefined>} - Returns the URL object if found, otherwise `undefined`.
 */
export async function getURLById(urlId) {
    const [url] = await db.select().from(urls).where(eq(urls.id, urlId));

    return url;
}

/**
 * Retrieves all shortened URLs created by a specific user.
 *
 * @async
 * @function getAllURL
 * @param {string} userId - The unique identifier of the user whose URLs are being fetched.
 * @returns {Promise<Array<{ id: number, shortenedCode: string, targetURL: string }>>}
 *   Returns a list of shortened URL objects belonging to the user.
 */
export async function getAllURL(userId) {
    const list = await db.select({
        id: urls.id,
        shortenedCode: urls.shortenedCode,
        targetURL: urls.targetURL
    }).from(urls).where(eq(urls.userId, userId));

    return list;
}

/**
 * Deletes a shortened URL if the requesting user is its owner.
 *
 * @async
 * @function deleteSingleURL
 * @param {number|string} userId - The ID of the user requesting deletion.
 * @param {number|string} urlId - The ID of the shortened URL to delete.
 * @returns {Promise<void|import("express").Response>} - Returns nothing if deletion succeeds,
 *   or an error response if the user is not the owner.
 *
 * @throws {Error} - Logs and returns a forbidden error if the user does not own the URL.
 */
export async function deleteSingleURL(userId, urlId) {
    await db.delete(urls).where(and(eq(urls.userId, userId), eq(urls.id, urlId)));
}