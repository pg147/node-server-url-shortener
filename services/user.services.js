// DB Configuration
import { db } from "../lib/db.js";

// DB Schemas
import { users } from "../models/index.js";

// Drizzle ORM Helpers
import { eq } from "drizzle-orm";

/**
 * Retrieves a user from the database by their email address.
 *
 * @async
 * @function getUserByEmail
 * @param {string} email - The email address of the user to retrieve.
 * @returns {Promise<object|undefined>} - Returns the user object if found, otherwise `undefined`.
 *
 */
export async function getUserByEmail(email) {
    const [user] = await db.select({
        id: users.id,
        firstName: users.firstName,
        lastName: users.lastName,
        email: users.email,
        password: users.password,
        salt: users.salt
    }).from(users).where(eq(users.email, email));
    return user;
}

/**
 * Retrieves a user from the database by their unique user ID.
 *
 * @async
 * @function getUserById
 * @param {string} userId - The unique identifier of the user.
 * @returns {Promise<object|undefined>} - Returns the user object with
 *   `id`, `firstName`, `lastName`, and `email` if found, otherwise `undefined`.
 */
export async function getUserById(userId) {
    const [user] = await db.select({
        id: users.id,
        firstName: users.firstName,
        lastName: users.lastName,
        email: users.email
    }).from(users).where(eq(users.id, userId));

    return user;
}

/**
 * Creates a new user in the database.
 *
 * @async
 * @function createNewUser
 * @param {string} firstName - The first name of the new user.
 * @param {string} lastName - The last name of the new user.
 * @param {string} email - The email address of the new user.
 * @param {string} password - The hashed password of the new user.
 * @param {string} salt - The unique salt used when hashing the password.
 * @returns {Promise<{ id: number }>} - Returns the created user's ID inside an object.
 *
 * @example
 * const newUser = await createNewUser(
 *   "John",
 *   "Doe",
 *   "john@example.com",
 *   "hashed_password",
 *   "random_salt"
 * );
 * console.log(newUser.id); // Prints the newly created user's ID
 */
export async function createNewUser(firstName, lastName, email, password, salt) {
    const [user] = await db
        .insert(users)
        .values({ firstName, lastName, email, password, salt })
        .returning({ id: users.id });

    return user;
}
