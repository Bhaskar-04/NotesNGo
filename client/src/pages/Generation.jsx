import React, { useState } from "react";
import { Upload, Play, FileText, Video, Loader2 } from "lucide-react";

const Study2Play = () => {
  const [inputType, setInputType] = useState("text");
  const [loading, setLoading] = useState(false);
  const [videoGenerated, setVideoGenerated] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setVideoGenerated(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 flex flex-col items-center justify-center px-6 py-10">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <Video className="w-7 h-7 text-[#FF6B3D]" />
          <h1 className="text-2xl font-bold text-gray-800">Study2Play</h1>
        </div>

        <p className="text-gray-600 mb-6">
          Transform your notes or PDFs into short, engaging gameplay videos that make studying fun 🎮
        </p>

        {/* Input type toggle */}
        <div className="flex gap-3 mb-5">
          <button
            onClick={() => setInputType("text")}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
              inputType === "text"
                ? "bg-[#FF6B3D] text-white border-[#FF6B3D]"
                : "border-gray-300 hover:bg-gray-100"
            }`}
          >
            Enter Text
          </button>
          <button
            onClick={() => setInputType("pdf")}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
              inputType === "pdf"
                ? "bg-[#FF6B3D] text-white border-[#FF6B3D]"
                : "border-gray-300 hover:bg-gray-100"
            }`}
          >
            Upload PDF
          </button>
        </div>

        {/* Input area */}
        <form onSubmit={handleGenerate} className="space-y-6">
          {inputType === "text" ? (
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Enter Your Notes
              </label>
              <textarea
                placeholder="Paste or type your notes here..."
                className="w-full p-3 mt-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B3D] focus:border-transparent outline-none min-h-32"
              ></textarea>
            </div>
          ) : (
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Upload PDF File
              </label>
              <div className="border-2 border-dashed border-gray-300 mt-3 rounded-lg flex flex-col items-center justify-center p-8 hover:border-[#FF6B3D] transition-all cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mb-2" />
                <p className="text-sm text-gray-500">
                  Drag & drop or click to upload your file
                </p>
                <input type="file" accept=".pdf" className="hidden" />
              </div>
            </div>
          )}

          {/* Generate button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F6AB41] to-[#FF4938] text-white py-3 rounded-lg text-sm font-medium hover:opacity-90 transition"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating Video...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Generate Video
              </>
            )}
          </button>
        </form>

        {/* Output area */}
        <div className="mt-8 border-t border-gray-200 pt-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Generated Video
          </h2>

          {!videoGenerated ? (
            <div className="flex flex-col items-center justify-center text-gray-400 gap-3 py-12">
              <FileText className="w-10 h-10" />
              <p className="text-sm">Your generated video will appear here</p>
            </div>
          ) : (
            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
              <video
                src="/sample-video.mp4"
                controls
                className="w-full h-full object-cover"
              ></video>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Study2Play;
