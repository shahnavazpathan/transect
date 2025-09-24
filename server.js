import express from "express";
import selectPlayerController from "./routes/selectPlayer.route.js";
import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();
const app = express();

mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then( console.log("MongoDB connected successfully"));
    
app.use(express.json());
 
app.use('/api',selectPlayerController);

app.listen(process.env.PORT || 1234, () => {
    console.log("Server is running.....");
}); 
 