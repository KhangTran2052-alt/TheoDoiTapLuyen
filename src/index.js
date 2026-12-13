// @ts-check
import "dotenv/config";
import http from "node:http";
import { validateBuoiTap } from "./validateWorkout.js";
import { themBuoiTap } from "./workoutRepository.js";

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (req, res) => {
  if (req.method !== "POST" || req.url !== "/workouts") {
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ message: "Khong tim thay duong dan nay" }));
    return;
  }

  try {
    let rawBody = "";
    for await (const chunk of req) {
      rawBody = rawBody + chunk;
    }

    const data = JSON.parse(rawBody);
    const errorMessage = validateBuoiTap(data);

    if (errorMessage !== null) {
      res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: errorMessage }));
    } else {
      const maBuoiMoi = await themBuoiTap(data);

      res.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
      res.end(
        JSON.stringify({
          message: "Them Buoi tap thanh cong!",
          maBuoi: maBuoiMoi,
          buoiTap: data,
        }),
      );
    }
  } catch (error) {
    console.error("Loi xu ly request:", error);
    let status = 500;
    let message = "Loi he thong, vui long thu lai sao";

    if (error instanceof SyntaxError) {
      status = 400;
      message = "Du lieu JSON gui len bi sai cu phap";
    }

    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify({ error: message }));
  }
});

server.listen(PORT, () => {
  console.log("Server dang chay tai http://localhost:" + PORT);
});
