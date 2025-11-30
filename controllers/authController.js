const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  const { email, password } = req.body;

  console.log("Login request received:", { email });

  // Credenciais hardcoded para o admin offline
  const ADMIN_EMAIL = "admin@admin.com";
  const ADMIN_PASSWORD = "admin";

  try {
    // Verificar se as credenciais correspondem ao admin
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const token = jwt.sign({ id: "admin-offline", role: "admin" }, "seu_segredo", {
        expiresIn: "1h",
      });
      res.cookie("authToken", token, { httpOnly: true, maxAge: 3600000 }); // 1 hora
      console.log("Admin login bem-sucedido");
      return res.redirect("/");
    }

    // Se não corresponder às credenciais do admin
    return res.status(401).send("Email ou senha incorretos.");
  } catch (err) {
    console.error("Login handler error:", err && err.stack ? err.stack : err);
    const showStack = process.env.DEBUG === "true" || process.env.NODE_ENV !== "production";
    return res.status(500).send(showStack ? (err.stack || String(err)) : "Erro no servidor.");
  }
};

module.exports = { login };
