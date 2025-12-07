import { QuizModel, QuestionModel, AttemptModel } from "./model.js";

export default function QuizzesDao() {
  // Quizzes CRUD
  const findQuizzesForCourse = (courseId) => QuizModel.find({ course: courseId });

  const createQuiz = (quiz) => {
    delete quiz._id;
    return QuizModel.create(quiz);
  };

  const deleteQuiz = async (quizId) => {
    await QuizModel.deleteOne({ _id: quizId });
    await QuestionModel.deleteMany({ quiz: quizId });
    await AttemptModel.deleteMany({ quiz: quizId });
  };

  const updateQuiz = (quizId, quizUpdates) => 
    QuizModel.updateOne({ _id: quizId }, { $set: quizUpdates });

  const findQuizById = (quizId) => QuizModel.findById(quizId);

  const publishQuiz = async (quizId) => {
    const quiz = await QuizModel.findById(quizId);
    quiz.published = !quiz.published;
    await quiz.save();
    return quiz;
  };

  // Questions CRUD
  const findQuestionsForQuiz = (quizId) => QuestionModel.find({ quiz: quizId });

  const createQuestion = (question) => {
    delete question._id;
    return QuestionModel.create(question);
  };

  const deleteQuestion = (questionId) => QuestionModel.deleteOne({ _id: questionId });

  const updateQuestion = (questionId, questionUpdates) =>
    QuestionModel.updateOne({ _id: questionId }, { $set: questionUpdates });

  // Quiz Attempts
  const findAttemptsForQuiz = (quizId, userId) =>
    AttemptModel.find({ quiz: quizId, user: userId });

  const createAttempt = (attempt) => {
    delete attempt._id;
    return AttemptModel.create(attempt);
  };

  const findLatestAttempt = async (quizId, userId) => {
    const attempts = await AttemptModel.find({ quiz: quizId, user: userId }).sort({ attempt: -1 }).limit(1);
    return attempts[0];
  };

  return {
    findQuizzesForCourse,
    createQuiz,
    deleteQuiz,
    updateQuiz,
    findQuizById,
    publishQuiz,
    findQuestionsForQuiz,
    createQuestion,
    deleteQuestion,
    updateQuestion,
    findAttemptsForQuiz,
    createAttempt,
    findLatestAttempt,
  };
}