import express  from "express";
import {createContest} from "../controller/contest-controller.js"
import {decodeToken} from "../middleware/auth-middleware.js"

const router = express.Router();

router.post("/",decodeToken,createContest);


export default router;