import express from 'express';
import cors from 'cors';
import routes from './routes';
import "dotenv/config";
import connectDB from './database';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: "http://localhost:3000",
}))
app.use(express.json());

connectDB();

app.use('/api', routes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})