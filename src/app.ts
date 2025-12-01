import express from 'express';
import cors from 'cors';

import router from './routes/index.js';

const app: express.Application = express();
// Middleware
app.use(cors()); // Enable CORS for all routes'
app.use(express.json()); // Parse JSON request bodies

app.use('/api', router); // Use the imported routes with /api prefix

// Sample route
app.get('/', (req: express.Request, res: express.Response) => {
    res.status(200).send('Expense Tracker API is running');
});

export default app;



