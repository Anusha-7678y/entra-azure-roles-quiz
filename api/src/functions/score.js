const { app } = require("@azure/functions");

app.http("score", {
  methods: ["POST"],
  authLevel: "anonymous",
  handler: async (request, context) => {
    try {
      const data = await request.json();
      const answers = data.answers;
      const correctAnswers = [1, 1, 0, 0, 1];

      if (!Array.isArray(answers) || answers.length !== correctAnswers.length) {
        return { status: 400, jsonBody: { error: "Please submit all five answers." } };
      }

      const correct = answers.filter((answer, index) =>
        Number(answer) === correctAnswers[index]
      ).length;

      return {
        jsonBody: {
          total: correctAnswers.length,
          correct,
          wrong: correctAnswers.length - correct,
          percentage: Math.round(correct / correctAnswers.length * 100)
        }
      };
    } catch (error) {
      context.error(error);
      return { status: 400, jsonBody: { error: "Invalid request." } };
    }
  }
});
