// Drizzle ORM Helpers
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

// Dependent Schema
import { users } from "./users.model.js";

// Url Table
export const urls = pgTable('urls', {
    // Unique id for the URL
    id: uuid().primaryKey().defaultRandom(),

    // URL data columns
    shortenedCode: text({ length: 155 }).notNull().unique(),
    targetURL: text().notNull().unique(),

    // URL Owner Column (Foreign Key ref to User)
    userId: uuid().references(() => users.id).notNull(),

    // Timestamp columns
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().$onUpdate(() => new Date())
})