import { extractTextFromPDF , generateSpeech, mergerVideo } from "../Utils/Services.js";

export const generateVideo = async (req, res) => {
  try {
    const { text } = req.body;
    const pdfFile = req.file;

    let extractedText = text;
    if (pdfFile) extractedText = await extractTextFromPDF(pdfFile.path);

   

     const audioPath = await generateSpeech(text);

     const finalVideoPath = await mergerVideo(
 "C:/Projects/NotesNGo/server/Assets/minecraft_parkour.mp4",
  "C:/Projects/NotesNGo/server/Output/speech.mp3",
  "C:/Projects/NotesNGo/server/public/videos/final_2004.mp4"
);

     return res.json({
      message : "done successfully"
     })

    
  } catch (err) {
    console.log(err);
  }
};
