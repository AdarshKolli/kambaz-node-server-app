import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({
  title: String,
  course: { type: String, ref: "CourseModel" },
  quizType: String,
  points: Number,
  assignmentGroup: String,
  shuffleAnswers: Boolean,
  timeLimit: Number,
  multipleAttempts: Boolean,
  howManyAttempts: Number,
  showCorrectAnswers: String,
  accessCode: String,
  oneQuestionAtTime: Boolean,
  webcamRequired: Boolean,
  lockQuestionsAfterAnswering: Boolean,
  dueDate: String,
  availableDate: String,
  untilDate: String,
  published: { type: Boolean, default: false },
  description: String,
},
{ collection: "quizzes" }
);

export default quizSchema;