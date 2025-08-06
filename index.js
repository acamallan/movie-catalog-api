import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import movieRoutes from './routes/movieRoutes.js'
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

app.use("/api/movies", movieRoutes);

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});