import express from "express";
import infoRoutes from "./info-routes.js";
const router = express.Router();

router.use("/info", infoRoutes);

export default router;
