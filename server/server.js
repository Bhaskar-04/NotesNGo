import express from "express"
import dotenv from "dotenv"
import textToVideoRoutes from "./Routes/textToVideoRoutes.js"

dotenv.config()

const app = express()

const PORT = process.env.PORT || 5000
app.use(express.json())

app.use("/api", textToVideoRoutes);

app.listen(PORT, ()=>{
    console.log("server running on", PORT )
})