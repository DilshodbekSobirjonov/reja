const http = require('http');
const port = 3000;
const { MongoClient } = require("mongodb");

// Move this string to a .env file in production
const connectionString = "mongodb+srv://dilshodbeksobirjonov2_db_user:nErhZtngVfLDI28m@elyyxs.zcwkz5n.mongodb.net/Reja";

const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);


const client = new MongoClient(connectionString);

async function startServer() {
  try {
    await client.connect();
    console.log("MongoDB connection succeed");

    const app = require("./app");
    const server = http.createServer(app);
    const PORT = 3004;

    server.listen(PORT, () => {
      console.log(`The server is running successfully on port: ${PORT}, http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("ERROR on connection MongoDB:", err);
  }
}

startServer();

// Export the client instance immediately so other files can import it cleanly
module.exports = client;
