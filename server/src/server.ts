import "dotenv/config";
import app from "./app.js";
import { connectToDB } from "../config/db.js";

const port = process.env.PORT || 3000

for (const name of ["JWT_SECRET", "REFRESH_TOKEN_SECRET"]) {
    if (!process.env[name]) throw new Error(`${name} is not defined`);
}

await connectToDB()
app.listen(port, () => {
    console.log(`Refill Server started, Listening at port ${port}`)
})

