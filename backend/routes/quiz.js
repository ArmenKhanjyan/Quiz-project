const express = require("express")
const quizRouter = express.Router()
const { Quiz, Questions, Answers, Attempts } = require("../models")
const authenticateToken = require("./middleware/middleware")

quizRouter.post("/", async (req, res) => {
    if (!req.body) {
        return res.status(400).send({ message: "missing fields..." })
    }

    const { name, description } = req.body

    if (!name.trim() || !description.trim()) {
        return res.status(400).send({ message: "Please fill all the fields" })
    }
    const found = await Quiz.findOne({ where: { name } })
    if (found) {
        return res.status(400).send({ message: "please use another name for the quiz" })
    }

    const quiz = await Quiz.create({ name, description })
    res.status(201).send( quiz )

})

quizRouter.get("/", async (req, res) => {
    const quizes = await Quiz.findAll()
    if (!quizes) {
        return res.status(404).send({ message: "quiz not a found" })
    }
    res.send({quizes})
})

quizRouter.post("/:id/question", async (req, res) => {
    if (!req.body) {
        return res.status(400).send({ message: "Missing Fields..." })
    }
    const { id } = req.params
    const { text, answers = [] } = req.body

    const found = await Quiz.findByPk(id)
    if (!found) {
        return res.status(404).send({ message: "Quiz not found" })
    }
    if (!text || !text.trim()) {
        return res.status(400).send({ message: "Please fill the content of the question" })
    }
    const questions = await Questions.create({ text, quiz_id: id })

    for (let answer of answers) {
        await Answers.create({
            text: answer.text,
            correct: answer.correct,
            question_id: questions.id
        })
    }
    res.status(201).send({ message: "question has been added successfully" })
})

quizRouter.get("/:id", async (req, res) => {
    const { id } = req.params

    const quiz = await Quiz.findByPk(id, {
        include: [
            {
                model: Questions,
                as: "questions",
                include: {
                    model: Answers,
                    as: "answers",
                    attributes: { exclude: ['is_correct'] }
                }

            }
        ]
    })
    if (!quiz) {
        return res.status(401).send({ message: "quiz nota found" })
    }

    return res.send({ quiz })

})

quizRouter.delete("/:id",async(req,res) => {
    const { id } = req.params
    if(!id) {
        return res.status(404).send({message:"not a id"})
    }
    const deleteQuiz = await Quiz.destroy({where:{id}})
    if(!deleteQuiz) {
         return res.status(404).send({message:"Quiz not found or already deleted"})
    }
    res.status(201).send({message:"success"})
})

quizRouter.post("/:id/attempt", authenticateToken, async (req, res) => {
    const { id } = req.params
    const quiz = await Quiz.findByPk(id)
    if (!quiz) {
        return res.status(404).send({ message: "quiz not a found" })
    }
    const user_id = req.user.id
    const attempt = await Attempts.create({
        user_id,
        quiz_id: id
    })
    res.status(201).send({ message: "Attempt started successfully", attempt })

})

module.exports = quizRouter