// Modules
import express from 'express';

// Environment variable config
import dotenv from 'dotenv';

// Route handlers
import { urlRouter, userRouter } from "./routes/index.js";

dotenv.config();

const app = express(); // initialized express app
const PORT = process.env.PORT ?? 8000; // assigned a PORT for the server

// Middlewares
app.use(express.json());

// Routing middlewares
app.use('/users', userRouter);
app.use('/urls', urlRouter);

// Default/Entry GET Route
app.get('/', (req, res) => {
    res.json({ status: 'OK' });
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
})