import express from 'express';
import {serverLogger} from './midleware/midleware.js';
import router from './routes/test.routes.js';
import movieRoute from './routes/movies.routes.js';
import cors from "cors";
import "dotenv/config";
import { connectMongoose } from "./db/mongoose.js";
import { Movie } from "./models/Movie.js";

const app = express();

app.use(cors())


await connectMongoose();

app.use(express.json()); //middleware
app.use(serverLogger);

app.get('/', (req, res) => {
    res.send("Hello world");
});

app.use("/", router)
app.use("/", movieRoute)

app.listen(3030, () => {
    console.log("Server run on http://localhost:3030");
});