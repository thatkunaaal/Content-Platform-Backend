import express  from "express";
import {createContest} from "../controller/contest-controller.js"

const router = express.Router();

router.post("/",createContest);

export default router;