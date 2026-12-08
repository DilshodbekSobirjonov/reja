const http = require("http");
const mongodb = require("mongodb");

// Move this string to a .env file in production
const connectionString =
  "mongodb+srv://dilshodbeksobirjonov2_db_user:nErhZtngVfLDI28m@elyyxs.zcwkz5n.mongodb.net/Reja";

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR on connection MongoDB");
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3004;
      server.listen(PORT, function () {
        console.log(
          `The server is running successfully on port: ${PORT}, http://localhost:${PORT}`
        );
      });
    }
  }
);