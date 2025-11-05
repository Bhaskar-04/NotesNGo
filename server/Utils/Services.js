import * as pdfParse from "pdf-parse";
import fs from "fs";
import gTTS from "gtts"
import { exec } from "child_process";
import path from "path";
import { promisify } from "util";

const execPromise = promisify(exec);

export const mergerVideo = async (gameplayPath, audioPath, outputPath) => {
  try {
    // Ensure all paths are absolute
    const absGameplay = path.resolve(gameplayPath);
    const absAudio = path.resolve(audioPath);
    const absOutput = path.resolve(outputPath);

    // Your tested FFmpeg command
    const command = `ffmpeg -y -i "${absGameplay}" -i "${absAudio}" -map 0:v -map 1:a -vf "scale=1280:720" -c:v libx264 -preset veryfast -c:a aac -shortest "${absOutput}"`;

    console.log("🧠 Running Command:", command);

    // Execute from the server directory
    const { stdout, stderr } = await execPromise(command, {
      cwd: path.resolve("C:/Projects/NotesNGo/server"), // 💪 crucial fix
    });

    console.log("✅ FFmpeg output:", stdout || stderr);
    return absOutput;
  } catch (err) {
    console.error("❌ FFmpeg merge failed:", err);
    throw err;
  }
};



export const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text.trim();
  } catch (error) {
    console.error("Error extracting text from PDF:", error);
    throw new Error("Failed to extract text from PDF");
  }
};

export const generateSpeech = async(text,outputFileName = "speech.mp3") => {
  const gtts = new gTTS(text,"en")
  const outputPath = `Output/${outputFileName}`
  await new Promise((resolve,reject)=>{
    gtts.save(outputPath, (err) => (err ? reject(err) : resolve()))
  })
  return outputPath
}
