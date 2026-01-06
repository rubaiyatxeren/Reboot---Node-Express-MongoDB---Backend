import chalk from "chalk";
import "dotenv/config";
import { connect } from "mongoose";

const dbConnect = () => {
  const url = process.env.DATABASE_URL;

  if (!url) {
    console.log("❌ DATABASE_URL is not defined");
    process.exit(1);
  }

  connect(url)
    .then(() => {
      console.log(`
${chalk.green("┌─────────────────────────────────────────────┐")}
${chalk.green("│")}  ${chalk.green.bold(
        "✅ DATABASE CONNECTED SUCCESSFULLY"
      )}    ${chalk.green("│")}
${chalk.green("└─────────────────────────────────────────────┘")}
`);
    })
    .catch((err) => {
      console.log("❌ Database connection failed", err);
      process.exit(1);
    });
};

export default dbConnect;
