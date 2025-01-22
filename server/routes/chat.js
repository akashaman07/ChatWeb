import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";

const app = express.Router(); //Router ke help se hum mini app bana sakte h


//After here user must be logged in to access the route

app.use(isAuthenticated);





export default app;