import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { urlShort, getOriginalUrl } from "./Controllers/url.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    app.listen(port, () => console.log(`Server is running on port ${port}`));
  } catch (error) {
    console.error("Could not connect to MongoDB:", error);
    process.exit(1); // Exit the process with an error code
  }
};

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs'); // Explicitly set the view engine

app.get('/', (req, res) => {
  res.render("server.ejs", { shortUrl: null });
});

// handle url submission
app.post("/shorten", urlShort);

// redirect to original url using short url
app.get("/:shortCode", getOriginalUrl);

startServer();