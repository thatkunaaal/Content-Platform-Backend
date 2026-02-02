import express from "express";
import { getInfo } from "../../controller/index.js";

const router = express.Router();

router.get("/", getInfo);

export default router;
