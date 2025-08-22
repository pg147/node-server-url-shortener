// Drizzle Kit config
import { defineConfig } from "drizzle-kit";

// Setup and export drizzle config
export default defineConfig({
    dialect: 'postgresql',
    out: './drizzle',
    schema: './models/index.js',
    dbCredentials: {
        url: process.env.DATABASE_URL
    }
});