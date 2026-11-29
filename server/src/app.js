import express from "express"
import authRoutes from "./routes/auth.routes.js"
import photoRoutes from "./routes/photo.routes.js"
import contactRoutes from "./routes/contact.routes.js"
import blockRoutes from "./routes/block.routes.js"
import conversationRoutes from "./routes/conversation.routes.js"
import cookieParser from "cookie-parser"
import { ApiError } from "./utils/ApiError.js"
import { errorMiddleware } from "./middlewares/error.middleware.js"
import { env } from "./config/env.js"
import cors from "cors"

const allowedOrigins = [
    env.CLIENT_URL?.replace(/\/$/, ""),
].filter(Boolean);


const app = express()

app.use(
    cors({
        origin: (origin, callback) => {

            if (!origin) return callback(null, true);

            if (allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error(`CORS blocked: ${origin}`));
        },
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);


app.use(express.json())
app.use(cookieParser())
app.get("/api/health", (req, res) => {
    return res.status(200).json({
        status: "ok"
    })
})




app.use("/api/auth", authRoutes)
app.use("/api/user", photoRoutes)
app.use("/api/contact", contactRoutes)
app.use("/api/block", blockRoutes)
app.use("/api/conversation", conversationRoutes)

app.use((req, res, next) => {
    next(new ApiError({
        statusCode: 404,
        code: "ROUTE_NOT_FOUND",
        message: "Endpoint not found",
    }))
})

app.use(errorMiddleware)

export default app;
