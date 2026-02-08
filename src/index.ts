import express, { urlencoded } from "express";
import { Server } from "./config/server-config.js";
import apiRoutes from "./routes/index.js";

const app = express();
const PORT = Server.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", apiRoutes);

app.listen(PORT, () => {
  console.log(`Server is up and running on ${PORT}`);
});
