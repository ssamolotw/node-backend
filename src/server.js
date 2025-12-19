
import express  from 'express';
import { serverLogger } from '../src/midleware/midleware.js';
import router from './routes/test.routes.js';
import movieRoute from './routes/movies.routes.js';
const app = express();
app.use(express.json());//midleware

app.use(serverLogger);

app.get("/", (req, res) => {
    res.send( "HEllo WOrld");
});

app.use("/", router)
app.use("/", movieRoute)



app.listen(3000, () => {
    console.log("Server run on http://localhost:3000");
});


