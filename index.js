import cors from "cors";
import express from "express";

const app = express();
const PORT = process.env.PORT || 5001;
const HOST = process.env.HOST || "127.0.0.1";

app.use(
  cors({
    origin(origin, callback) {
      const isLocalViteApp =
        !origin || /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin);

      callback(null, isLocalViteApp);
    }
  })
);
app.use(express.json());

function calculate(left, right, operator) {
  const first = Number(left);
  const second = Number(right);

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    throw new Error("Please enter valid numbers.");
  }

  switch (operator) {
    case "+":
      return first + second;
    case "-":
      return first - second;
    case "*":
      return first * second;
    case "/":
      if (second === 0) {
        throw new Error("Cannot divide by zero.");
      }
      return first / second;
    default:
      throw new Error("Choose a valid operator.");
  }
}

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/calculate", (request, response) => {
  const { left, right, operator } = request.body;

  try {
    const result = calculate(left, right, operator);
    response.json({ result });
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Calculator API running at http://${HOST}:${PORT}`);
});

server.on("error", (error) => {
  console.error("Calculator API failed to start:", error.message);
});
