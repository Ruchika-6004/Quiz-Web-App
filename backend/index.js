import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import quizRoutes from "./routes/quiz.js";

const app = express();
const PORT = 5000;

app.use(cors()); // frontend access allowed
app.use(bodyParser.json());

// Root test
app.get("/", (req, res) => res.send("Online Quiz Backend is running!"));

// Quiz routes
app.use("/api/quiz", quizRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
