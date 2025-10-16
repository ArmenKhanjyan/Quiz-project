const express = require("express")
const authRouter = express.Router()
const { User } = require("../models")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const authenticateToken = require("./middleware/middleware")

authRouter.post("/signup", async (req, res) => {
  const { name, surname, login, password } = req.body;
  if (!name || !surname || !login || !password) {
    return res.status(404).send({ message: "Chka tvyalner" })
  }

  const found = await User.findOne({ where: { login } })
  if (found) {
    return res.status(400).send({ message: "ka tvyal loginic" })
  }
  const hashedPassword = await bcrypt.hash(password, 10)

  await User.create({ name, surname, login, password: hashedPassword });
  res.status(201).send({ message: "success" })

})


authRouter.post("/login", async (req, res) => {
  const { login, password } = req.body;
  const found = await User.findOne({ where: { login } });
  if (!found) return res.status(400).send({ message: "sxal login" });

  const pas = await bcrypt.compare(password, found.password);
  if (!pas) return res.status(400).send({ message: "sxal password" });

  const token = jwt.sign({ id: found.id }, process.env.SECRET_TOKEN, { expiresIn: "10h" });
   
  res.cookie("jwt", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 10 * 60 * 60 * 1000, 
  });

  return res.status(200).send({ message: "login success" });
});

authRouter.get("/user", authenticateToken, async (req, res) => {

  const user = await User.findByPk(req.user.id, {
    attributes: { exclude: ["password"] }
  })
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user)
})

module.exports = authRouter