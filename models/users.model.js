// ORM Helpers for Postgres
import { pgTable, uuid, varchar, text, timestamp } from 'drizzle-orm/pg-core';

// Users Table
export const users = pgTable('users', {
    // Unique id for the user
    id: uuid().primaryKey().defaultRandom(),

    // User data columns
    firstName: varchar({ length: 55 }).notNull(),
    lastName: varchar({ length: 55 }).notNull(),
    email: varchar({ length: 255 }).unique().notNull(),

    // Security and Hash columns
    password: text().notNull(),
    salt: text().notNull(),

    // Timestamp columns
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().$onUpdate(() => new Date())
});