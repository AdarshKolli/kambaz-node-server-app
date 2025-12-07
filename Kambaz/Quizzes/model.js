import mongoose from "mongoose";
import quizSchema from "./schema.js";
import questionSchema from "./questionSchema.js";
import attemptSchema from "./attemptSchema.js";

export const QuizModel = mongoose.model("QuizModel", quizSchema);
export const QuestionModel = mongoose.model("QuestionModel", questionSchema);
export const AttemptModel = mongoose.model("AttemptModel", attemptSchema);