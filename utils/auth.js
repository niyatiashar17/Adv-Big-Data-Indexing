const { OAuth2Client } = require("google-auth-library");

//const CLIENT_ID =
("741450415839-429civ8lab7ue7bebjdjdnvmgc0bpuns.apps.googleusercontent.com");
const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const client = new OAuth2Client(CLIENT_ID);
console.log(CLIENT_ID);
//console.log(client);
const authenticateGoogle = async (req, res, next) => {
  console.log("checking auth");
  const authHeader = req.headers["authorization"];
  // console.log(authHeader);
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ error: "true", message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  // console.log(token);

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: CLIENT_ID,
    });

    const payload = ticket.getPayload();
    req.user = payload;
    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};

module.exports = authenticateGoogle;
