const express = require("express")
const attemptsRouter = express.Router()


const { Quiz, Questions, Answers, Attempts,Users } = require("../models")
const authenticateToken = require("./middleware/middleware")


attemptsRouter.post("/:id/answers", async (req, res) => {
    const { id } = req.params

    const quiz = await Quiz.findByPk(id, {
        include: {
            model: Questions,
            as: "questions",
            include: { model: Answers, as: "answers" }
        }
    })
    if (!quiz) {
        if (!quiz) {
            return res.status(404).send({ message: "Quiz not found" });
        }
    }
    res.send({ quiz })

})

attemptsRouter.post("/:id/submit", authenticateToken, async (req, res) => {
    const { id } = req.params
    const user_id = req.user.id

    if (!req.body || !req.body.length) {
        res.status(401).send({ message: "please fill the fields..." })
    }

    const userAnswers = req.body

    if (!userAnswers || !userAnswers.length) {
        return res.status(400).send({ message: "Please fill the fields..." });
    }

    const quiz = await Quiz.findByPk(id, {
        include: {
            model: Questions,
            as: 'questions',
            include: {
                model: Answers,
                as: 'answers'
            }
        }
    })

    if (!quiz) {
        return res.status(404).send({ message: "quiz not a found" })
    }

    let TrueScore = 0
    let AllScore = 0

    for (let ua of userAnswers) {
        const question = quiz.questions.find(q => q.id === ua.question_id)
        if (!question) continue

        const correctAnswers = question.answers.filter(a => a.correct).map(a => a.id)

        const is_Correct =
        ua.answers_id.length === correctAnswers.length &&
        ua.answers_id.every((id) => correctAnswers.includes(id))
        AllScore++;

        if (is_Correct) {
            TrueScore++
        }

    }
    TrueScore = TrueScore  * 10
    AllScore = AllScore * 10
    const newAttempts = await Attempts.create({
        user_id,
        quiz_id: id,
        AllScore,
        TrueScore
    })
    res.status(201).send({ message: "success",attempt_id:newAttempts.id})

})

attemptsRouter.get("/:id", async (req, res) => {
    const { id } = req.params
    if (!id) {
        return res.status(404).send({ message: "not a id" })
    }

    const found = await Attempts.findByPk(id)
    if (!found) {
        return res.status(404).send({ message: "quiz not a found" })
    }
    res.send({ found })
})

module.exports = attemptsRouter
