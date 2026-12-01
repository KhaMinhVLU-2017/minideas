// Jev: the idea and the words inside its drawings.
export default {
  ideas: {
    "jev": { title: "Jev: quick decisions for AI agents", gist: "A model that answers questions with probabilities instead of text, so an agent doesn’t need a big LLM call for every little choice.", panels: [
      ["Every small choice costs a big call", "An AI agent works in a loop: the LLM (a large language model, like Claude) decides, a tool runs, and around again, as in “[Workflows and agents](workflows-and-agents)”. Along the way it faces many small questions: is this message urgent, which model should handle it, is this command safe to run? Each one is another full LLM call that writes sentences when a word would do, so the loop gets slow and costly."],
      ["Answers as numbers, not words", "Jev, a model from TypeSafe AI, doesn’t write text. You give it the situation, here a customer’s message about order 418, plus a question in plain words, and it returns a probability: “urgent?” 99.9%. Your code can act on that number straight away, say by moving anything above 90% to the top of the queue."],
      ["Several questions at once", "A question can be yes or no, a pick from a few options or a score from low to high, and Jev answers several about the same message at once: is it urgent, is it about shipping, billing or a complaint, how upset is the customer? The same kind of yes/no question can sort a big pile of emails by urgency."],
      ["Does it replace an LLM? No", "Jev can’t write a reply, explain or plan: that’s still the LLM’s job. The agent asks Jev the small questions, which is much quicker and cheaper, and keeps the LLM for thinking and writing. Here Jev flags order 418 as urgent, then the LLM writes the reply."],
      ["Fast and slow thinking", "Its makers took the two kinds of thinking from psychologist Daniel Kahneman’s book “Thinking, Fast and Slow”, fast and intuitive “System 1” and slow and careful “System 2”, and call Jev a System 1 model. The LLM is System 2: slower, but it can reason and write."],
      ["Use 1: pick the right model", "Before the agent starts, Jev reads the request and picks a model: a fast, cheap one for a quick lookup like “Where’s order 418?”, a powerful one for hard, high-stakes work. It’s the same idea as routing in “[Workflows and agents](workflows-and-agents)”, with Jev doing the sorting instead of an LLM call."],
      ["Use 2: stop a risky command", "Before the agent runs a command, it asks Jev “is this risky?”. `npm test` goes ahead; a command that deletes files is stopped, and the agent gets an error message instead of a result. Coding agents already have a check like this, such as auto mode in “[Claude Code: rules it follows](claude-code-rules)”; Jev lets you add one to an agent you build."],
    ], links: {
      langchain: "How to put Jev inside an agent: model routing and blocking risky tool calls",
      intro: "Jev’s makers on what a System 1 model is, how it compares with an LLM, and where the name comes from",
      quickstart: "Setting up Jev and asking it a first question, from code or in the browser (early access; needs a TypeSafe account)",
      integration: "Using Jev from LangChain, with ready-made routing and safety steps for agents",
    }},
  },

  /* words inside the drawings (draw.js) */
  art: {
    jev: {
      qs: ["urgent?", "which model?", "safe to run?"], loopCap: "every small question is one more big LLM call",
      msg: "Order 418 still\nhasn’t come, and\nI fly tomorrow!", q: "urgent?", yes: "yes", pct: "99.9%", act: "over 90%:\nanswer first",
      many: [["urgent?", "yes 99.9%"], ["topic?", "shipping 92%"], ["how upset?", ""]], manyCap: "one message, several answers in one call",
      askCap: "a number your code can use, not a paragraph",
      sys2: "System 2\nslow, writes", sys1: "System 1\nfast, a number", reply: "Sorry! Let me\ncheck order 418…", jevDoes: "answers the\nsmall question", llmDoes: "writes the\nreply", pairCap: "Jev sorts it, the LLM writes back",
      where: "Where’s\norder 418?", fastM: "fast model", fastSub: "quick, cheap", bigM: "powerful model", bigSub: "slower, pricier", routeCap: "an easy lookup goes to the fast model",
      risky: "risky?", lowP: "2%", highP: "98%", run: "run", block: "blocked", rmNote: "deletes the whole folder", guardCap: "checked before anything runs",
    },
  },
};
