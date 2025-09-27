import { Url } from "../Models/Url.js";
import { nanoid } from "nanoid";

export const urlShort = async (req, res) => {
  try {
    const { longUrl } = req.body;
    if (!longUrl) {
      return res.status(400).send("Missing longUrl in request body");
    }

    const shortCode = nanoid(8); // Generate an 8-character ID
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const shortUrl = `${baseUrl}/${shortCode}`;

    //save to db
    const newUrl = new Url({ shortCode, longUrl });
    await newUrl.save();

    console.log("url short successfully..", newUrl);

    res.render("server.ejs", { shortUrl });
  } catch (error) {
    console.error("Error shortening URL:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const getOriginalUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;
    //find on db
    const urlRecord = await Url.findOne({ shortCode });

    if (urlRecord) {
      return res.redirect(urlRecord.longUrl);
    }
    return res.status(404).send("URL not found");
  } catch (error) {
    console.error("Error retrieving URL:", error);
    res.status(500).send("Internal Server Error");
  }
};