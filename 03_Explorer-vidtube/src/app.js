import dotenv from "dotenv";
import express from "express";
import cors from "cors";


const app = express();




// common middle-ware
app.use(express.json({limit: '160000kb'}));
app.use(express.urlencoded({extended: true,limit: '1600000kb'}));
app.use(express.static("public"));

// Middle-wares
app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true
    })
)

// import routes
import healthcheckRouter from "./routes/healthcheck.routes.js"
import userRouter from "./routes/user.routes.js"
import { errorHandler } from "./middlewares/error.middleware.js";


// routes

app.use("/api/v1/healthcheck", healthcheckRouter)
app.use("/api/v1/users", userRouter)

/*

	•	app.use() is used to register middleware or routers.
	•	The base path /api/v1/healthcheck is a route prefix → all routes defined inside the router will automatically start from here.
	•	So:
	•	GET /api/v1/healthcheck → maps to router.route("/").get(healtcheck)
	•	GET /api/v1/healthcheck/test → maps to router.route("/test").get(healtcheck)

 */


//app.use(errorHandler)
export {app};