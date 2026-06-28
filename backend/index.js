import app from "./app.js";

import { PORT } from "./utils/dotenv.js";

app.listen(PORT, () => {
  console.log("Server is listening on PORT", PORT);
});
