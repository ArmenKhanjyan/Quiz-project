const express = require("express")
const { sequelize } = require("./models")
const quizRouter = require("./routes/quiz")
const authRouter = require("./routes/auth")
const attemptsRouter = require("./routes/attempts")
const cors = require("cors")
const swaggerUi = require("swagger-ui-express")
const YAML = require("yamljs")
require("dotenv").config()
const cookieParser = require("cookie-parser");

const app = express()

app.use(cookieParser())

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(cors({
  credentials:true,
  origin:["http://localhost:5173", "http://localhost:5174","http://localhost:5175"]
}))




const swaggerDocument = YAML.load("./api.yaml")
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument))


app.use("/quiz", quizRouter)
app.use("/auth", authRouter)
app.use("/attempts", attemptsRouter)


sequelize.sync({ alter: true }).then(() => {
  console.log("DB SYNC!")
})


app.listen(4002, () => console.log("http://localhost:4002/api-docs/"))
