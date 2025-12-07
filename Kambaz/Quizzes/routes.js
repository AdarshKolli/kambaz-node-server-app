import * as dao from "./dao.js";

export default function QuizzesRoutes(app) {
  const quizzesDao = dao.default();

  // Get quizzes for a course
  app.get("/api/courses/:courseId/quizzes", async (req, res) => {
    const { courseId } = req.params;
    const quizzes = await quizzesDao.findQuizzesForCourse(courseId);
    res.json(quizzes);
  });

  // Create a quiz
  app.post("/api/courses/:courseId/quizzes", async (req, res) => {
    const { courseId } = req.params;
    const quiz = { ...req.body, course: courseId, published: false };
    const newQuiz = await quizzesDao.createQuiz(quiz);
    res.json(newQuiz);
  });

  // Get a specific quiz
  app.get("/api/quizzes/:quizId", async (req, res) => {
    const { quizId } = req.params;
    const quiz = await quizzesDao.findQuizById(quizId);
    res.json(quiz);
  });

  // Update a quiz
  app.put("/api/quizzes/:quizId", async (req, res) => {
    const { quizId } = req.params;
    const status = await quizzesDao.updateQuiz(quizId, req.body);
    res.json(status);
  });

  // Delete a quiz
  app.delete("/api/quizzes/:quizId", async (req, res) => {
    const { quizId } = req.params;
    await quizzesDao.deleteQuiz(quizId);
    res.sendStatus(204);
  });

  // Publish/Unpublish a quiz
  app.put("/api/quizzes/:quizId/publish", async (req, res) => {
    const { quizId } = req.params;
    const quiz = await quizzesDao.publishQuiz(quizId);
    res.json(quiz);
  });

  // Questions routes
  app.get("/api/quizzes/:quizId/questions", async (req, res) => {
    const { quizId } = req.params;
    const questions = await quizzesDao.findQuestionsForQuiz(quizId);
    res.json(questions);
  });

  app.post("/api/quizzes/:quizId/questions", async (req, res) => {
    const { quizId } = req.params;
    const question = { ...req.body, quiz: quizId };
    const newQuestion = await quizzesDao.createQuestion(question);
    res.json(newQuestion);
  });

  app.put("/api/questions/:questionId", async (req, res) => {
    const { questionId } = req.params;
    const status = await quizzesDao.updateQuestion(questionId, req.body);
    res.json(status);
  });

  app.delete("/api/questions/:questionId", async (req, res) => {
    const { questionId } = req.params;
    await quizzesDao.deleteQuestion(questionId);
    res.sendStatus(204);
  });

  // Quiz Attempts routes
  app.get("/api/quizzes/:quizId/attempts", async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await quizzesDao.findAttemptsForQuiz(quizId, currentUser._id);
    res.json(attempts);
  });

  app.post("/api/quizzes/:quizId/attempts", async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempt = { ...req.body, quiz: quizId, user: currentUser._id };
    const newAttempt = await quizzesDao.createAttempt(attempt);
    res.json(newAttempt);
  });

  app.get("/api/quizzes/:quizId/attempts/latest", async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempt = await quizzesDao.findLatestAttempt(quizId, currentUser._id);
    if (attempt) {
      res.json(attempt);
    } else {
      res.sendStatus(404);
    }
  });
}