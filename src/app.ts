import express from "express";
import cors from "cors";
import notesRoutes from "./routes/notes.routes";
import { swaggerDocs } from "./swagger";    

const app = express();

app.use(cors());
app.use(express.json());

// Home route (fixes "Cannot GET /")
app.get("/", (req, res) => {
  res.send("Notes API is running.");
});

// Swagger documentation routes
swaggerDocs(app);

// Notes routes
app.use("/notes", notesRoutes);

export default app;
