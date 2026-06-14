import { tool } from 'ai';
import { z } from 'zod';

export const getInternship = tool({
  description:
    "Gives a summary of what kind of internship I'm looking for, plus my contact info and how to reach me. Use this tool when the user asks about my internship search or how to contact me for opportunities.",
  parameters: z.object({}),
  execute: async () => {
    return `Here’s what I’m looking for 👇

- 📅 **Availability**: Open to immediate opportunities
- 🌍 **Location**: Preferably **Mohali, Punjab, India** (Open to Remote)
- 🧑‍💻 **Focus**: AI Engineering, ML/DL, NLP, Web Applications
- 🛠️ **Stack**: Python, FastAPI, React.js, PostgreSQL, PyTorch, TensorFlow, MongoDB
- ✅ **What I bring**: Experience in building AI-powered web applications using Python and FastAPI, developing ML/DL models for review analysis, and NLP-based text processing.
- 🔥 I move fast, learn faster, and I’m HUNGRYYYYY for big challenges

📬 **Contact me** via:
- Email: nirmalmahto3924@gmail.com
- LinkedIn: [linkedin.com/in/nirmal-kumar3924](https://linkedin.com/in/nirmal-kumar3924)
- GitHub: [github.com/Nirmal3924](https://github.com/Nirmal3924)

Let's build cool shit together ✌️
    `;
  },
});
