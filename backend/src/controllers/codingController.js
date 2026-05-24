import { CodingProblem } from '../models/CodingProblem.js';
import { Submission } from '../models/Submission.js';

export async function getProblems(req, res) {
  const { difficulty, tag, company } = req.query;
  const filter = {};
  if (difficulty) filter.difficulty = difficulty;
  if (tag) filter.tags = tag;
  if (company) filter.companies = company;
  const problems = await CodingProblem.find(filter).limit(100);
  res.json(problems);
}

export async function createProblem(req, res) {
  const problem = await CodingProblem.create(req.body);
  res.status(201).json(problem);
}

export async function submitSolution(req, res) {
  const { problemId, language, code } = req.body;
  const status = code.includes('return') ? 'Accepted' : 'Wrong Answer';
  const submission = await Submission.create({
    user: req.user._id,
    problem: problemId,
    language,
    code,
    status,
    score: status === 'Accepted' ? 100 : 20
  });
  res.status(201).json(submission);
}

export async function getMySubmissions(req, res) {
  const data = await Submission.find({ user: req.user._id }).populate('problem', 'title difficulty').sort({ createdAt: -1 });
  res.json(data);
}
