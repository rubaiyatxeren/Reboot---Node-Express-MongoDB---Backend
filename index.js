import chalk from "chalk";
import "dotenv/config";
import express from "express";
import dbConnect from "./config/database.js";
import todoRoutes from "./routes/todo.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.use("/api/v1", todoRoutes);

app.get("/", (req, res) => {
  res.send(`<h1>This is homepage!</h1>`);
});

app.listen(PORT, () => {
  console.log(
    chalk.cyan.bold(`
╔══════════════════════════════════════════════════════╗
║                                                      ║
║        🚀  T O D O   A P I   S E R V E R             ║
║                                                      ║
╠══════════════════════════════════════════════════════╣
║                                                      ║
║   ✅  ${chalk.green.bold("Status:")}    ${chalk.white.bold(
      "Running..."
    )}                  ║
║   🌐  ${chalk.blue.bold("Port:")}      ${chalk.white.bold(
      PORT
    )}                      ║
║   📍  ${chalk.yellow.bold("Local:")}    ${chalk.white(
      `http://localhost:${PORT}`
    )}   ║
║   📚  ${chalk.magenta.bold("API:")}      ${chalk.white(
      `/api/v1`
    )}                   ║
║   ⏰  ${chalk.cyan.bold("Time:")}      ${chalk.white(
      new Date().toLocaleTimeString()
    )} ║
║                                                      ║
╚══════════════════════════════════════════════════════╝
  `)
  );
});

dbConnect();
