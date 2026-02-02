import express from "express";
import v1Routes from "./v1/index.js";
import authRoutes from "./auth-routes.js";

const app = express();
const router = express.Router();

router.use("/v1", v1Routes);
router.use("/auth",authRoutes);

export default router;
