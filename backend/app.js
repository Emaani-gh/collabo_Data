var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var cors = require("cors");

var indexRouter = require("./routes/index");
var authRouter = require("./routes/authRoutes");
var protectedRouter = require("./routes/protectedRoutes");

var app = express();

app.use(logger("dev"));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, // if you plan to use cookies or sessions
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/api/auth", authRouter);
app.use("/api", protectedRouter);

module.exports = app;
