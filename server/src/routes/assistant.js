import { Router } from 'express';
import { SEED_PROJECTS } from '../data/seedProjects.js';

const router = Router();

const PORTFOLIO_CONTEXT = `
Developer: Oshan Vijayvargiya
Role: Aspiring Full-Stack Web Developer & Computer Science and Engineering (CSE) Student
Location: Bhopal, India
WhatsApp Chat: https://wa.me/919713696555
Open for opportunities: Yes (Full-Time Roles, Internships, Freelance & Collaborative Projects)
About: Oshan is a Computer Science and Engineering student from Bhopal, India, passionate about transforming ideas into functional, interactive, and visually appealing full-stack websites and AI-powered web tools.
Objective: Continuously learn, build real-world scalable products, and collaborate with innovative startups, businesses, and creative teams.
Core Stack: HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, MongoDB, MySQL, REST APIs, CRUD Operations, JWT User Authentication, Google Gemini API, Three.js, Git, GitHub, VS Code.
Projects:
${SEED_PROJECTS.map((p) => `- ${p.title} (${p.category}): ${p.tagline}. Tech: ${p.techStack.join(', ')}. Live: ${p.liveUrl}`).join('\n')}
Socials:
- GitHub: https://github.com/oshanvijayvargiya-crypto
- LinkedIn: https://www.linkedin.com/in/oshin-vijayvargiya-4b4356375
- Instagram: https://www.instagram.com/theonlyoshan.vj
`;

function localFallbackReply(question) {
  const q = question.toLowerCase();
  if (q.includes('where') || q.includes('location') || q.includes('city') || q.includes('bhopal')) {
    return 'Oshan Vijayvargiya is based in Bhopal, India, where he is pursuing Computer Science and Engineering and building full-stack web applications.';
  }
  if (q.includes('stack') || q.includes('tech') || q.includes('skill') || q.includes('mern')) {
    return 'Oshan builds full-stack apps using the MERN stack (MongoDB, Express.js, React.js, Node.js) along with MySQL, REST APIs, CRUD operations, JWT authentication, Three.js, and Google Gemini API.';
  }
  if (q.includes('project') || q.includes('work') || q.includes('built')) {
    return 'His live Vercel deployments include CodeInsight (code quality analysis tool), VoteMitra (AI election education assistant), Stranger Things Pop-Up, Crescent The Fern Budhni, Udai Vilas Hotel & Suites, and Last Min Life Saver.';
  }
  if (q.includes('hire') || q.includes('contact') || q.includes('job') || q.includes('opportun')) {
    return 'Yes! Oshan is open for full-stack developer roles, internships, and freelance collaborations. You can reach out using the contact form below or connect via LinkedIn and GitHub.';
  }
  if (q.includes('ai') || q.includes('gemini')) {
    return 'Oshan integrates the Google Gemini API into practical web applications such as VoteMitra and this portfolio’s Express-backed AI assistant.';
  }
  return 'Hi! I am Oshan’s Portfolio AI Assistant. Oshan is a CSE student & Full-Stack Web Developer from Bhopal, India. Ask me about his MERN stack skills, live projects, or availability!';
}

router.post('/', async (req, res) => {
  const { question } = req.body || {};
  if (!question?.trim()) {
    return res.status(400).json({ error: 'Question is required.' });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.json({
      mode: 'local-assistant',
      answer: localFallbackReply(question.trim()),
    });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a concise, helpful AI portfolio assistant for Full Stack Developer Oshan Vijayvargiya from Bhopal, India. Answer in 2-4 crisp sentences using ONLY these facts:\n${PORTFOLIO_CONTEXT}\n\nVisitor question: ${question.trim()}`,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      return res.json({ mode: 'local-assistant', answer: localFallbackReply(question.trim()) });
    }

    const data = await response.json();
    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text || localFallbackReply(question.trim());
    return res.json({ mode: 'gemini', answer });
  } catch {
    return res.json({ mode: 'local-assistant', answer: localFallbackReply(question.trim()) });
  }
});

export default router;
