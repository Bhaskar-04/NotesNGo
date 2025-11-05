// Generate speech audio
    const audioPath = await generateSpeech(extractedText);

    // Generate subtitle file
    const subtitlePath = await createSubtitles(extractedText);

    // Merge gameplay + subtitles + audio
    const finalVideoPath = await mergeVideo({
      audioPath,
      subtitlePath,
      gameplayPath: "./assets/gameplay.mp4",
    });

    return successResponse(res, {
      message: "Video generated successfully",
      videoUrl: `${process.env.SERVER_URL}/videos/${finalVideoPath}`,
    });

    import { generateSpeech } from "../Services.js/ttsService.js";
import { createSubtitles } from "../Services.js/subtitleService.js";
import { mergeVideo } from "../Services.js/videoService.js";