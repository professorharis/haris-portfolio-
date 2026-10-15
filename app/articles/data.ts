export type Block =
  | { t: "h2"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "code"; code: string; caption?: string }
  | { t: "prompt"; label?: string; code: string }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }
  | { t: "callout"; text: string }
  | { t: "diagram"; id: DiagramId; caption: string }
  | { t: "checklist"; storageKey: string; items: string[] }
  | { t: "img"; src: string; alt: string; caption?: string };

export type DiagramId =
  | "privacy-vs-security"
  | "mfa-flow"
  | "assistant-vs-agent"
  | "secure-api-flow"
  | "roadmap";

export type Reference = { text: string; url?: string };

export type ArticleDoc = {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  level: string;
  read: string;
  cover: string;
  coverAlt: string;
  tags: string[];
  pdf: string;
  blocks: Block[];
  references: Reference[];
};

const AUTHOR_NOTE =
  "Educational technical article for beginners. This is not a research paper and has not been published in a journal.";

/* ------------------------------------------------------------------ */
/*  ARTICLE 1: DIGITAL PRIVACY                                         */
/* ------------------------------------------------------------------ */

const privacy: ArticleDoc = {
  slug: "digital-privacy",
  title: "How to Protect Your Personal Information Online",
  subtitle:
    "A Beginner's Guide to Digital Privacy. A practical guide for students and everyday internet users. It uses official guidance and avoids fear: small habits, repeated, make a big difference.",
  date: "October 2026",
  level: "Beginner",
  read: "10 min read",
  cover:
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=70",
  coverAlt: "Padlock on a laptop keyboard representing online privacy",
  tags: ["Privacy", "Cybersecurity", "Beginner Guide"],
  pdf: "/articles/Haris_Technical_Article_Digital_Privacy.pdf",
  blocks: [
    { t: "callout", text: AUTHOR_NOTE },
    { t: "h2", text: "1. Introduction" },
    {
      t: "p",
      text:
        "We use the internet for study, entertainment, shopping and friends. Each time, we share some information about ourselves. Most of this sharing is normal and useful, but a little care can keep your personal information away from people who should not have it. This guide explains the main ideas in simple English and ends with a checklist that you can use today.",
    },
    { t: "h2", text: "2. What Is Digital Privacy?" },
    {
      t: "p",
      text:
        "Digital privacy is about control over your personal information: who can collect it, see it and use it. Security is about protecting your accounts and devices from people who should not get into them. They are connected but not the same. For example, a strong password is a security step. Choosing not to share your phone number publicly is a privacy step. Good security helps protect privacy, because a hacked account can reveal private information.",
    },
    {
      t: "diagram",
      id: "privacy-vs-security",
      caption: "Figure 1. Privacy and security are different, but they overlap.",
    },
    { t: "h2", text: "3. Personal Information Shared Online" },
    {
      t: "p",
      text:
        "Personal information includes your full name, date of birth, address, phone number, email address, ID numbers, school, photos and your location. Some of it is shared on purpose, such as a profile photo. Some is shared without much thought, such as a photo that includes a house number, a school uniform or a boarding pass. Photos can also carry hidden data. The Exif standard used by cameras includes tags for date, time and location information [1], so a photo from a phone may contain more than you can see.",
    },
    {
      t: "callout",
      text:
        "A good habit is to ask: \"Would I be comfortable if a stranger saw this?\" If not, do not post it publicly.",
    },
    { t: "h2", text: "4. Strong Passwords and Password Managers" },
    {
      t: "p",
      text:
        "Passwords are the first line of defence. Two official sources give simple advice that is slightly different. The UK National Cyber Security Centre (NCSC) suggests protecting your email with a strong password made from three random words, and says that your email password should be different from your other passwords [2], [3]. CISA, a US agency, recommends passwords that are long, random and unique to each account, and its tip sheet suggests at least 16 characters, with a password manager to create and save them [4], [5]. The common point is clear: long and different for each account.",
    },
    {
      t: "p",
      text:
        "A password manager is a program that creates and stores your passwords, so you only remember one strong main password. NCSC notes that your browser can also save passwords [2]. Do not use words that others can guess, such as a pet's name or details from your social media [6].",
    },
    { t: "h2", text: "5. Multi-Factor Authentication" },
    {
      t: "p",
      text:
        "Multi-factor authentication (MFA), also called two-step verification (2SV), adds a second step after the password. NCSC explains that even if criminals have your password, they still cannot get into your account without the second step [2]. The second step is often a one-time code sent by text or email, or created by an authentication app. CISA recommends MFA on all accounts that offer it, especially email, social media and financial accounts [4]. If an app-based option is available, it is a good choice, and any second step is better than none. Start with your email account, because other accounts can be reset through it.",
    },
    {
      t: "diagram",
      id: "mfa-flow",
      caption:
        "Figure 2. With MFA, a stolen password alone is not enough to open your account.",
    },
    { t: "h2", text: "6. Privacy Settings on Websites and Social Media" },
    {
      t: "p",
      text:
        "Most platforms have privacy settings that you can change. Check these every few months:",
    },
    {
      t: "ul",
      items: [
        "Who can see your posts, profile photo, friends list and phone number.",
        "Who can tag you.",
        "Whether your location is shared.",
        "Whether your profile appears in search results.",
      ],
    },
    {
      t: "p",
      text:
        "If you are not sure, choose the more private option first and open it up later if you need to. Remember that anything you post can be copied or shared by others, even if you delete it later.",
    },
    { t: "h2", text: "7. App Permissions and Data Collection" },
    {
      t: "p",
      text:
        "Apps ask for permissions, such as access to your camera, microphone, contacts or location. Ask yourself whether the app really needs that permission to do its job. A flashlight app does not need your contacts. Choose the \"only while using the app\" option for location when it is offered, remove apps you no longer use, and read the short summary of what data an app collects before installing it. Download apps only from official app stores.",
    },
    { t: "h2", text: "8. Public Wi-Fi and Device Security" },
    {
      t: "p",
      text:
        "Public Wi-Fi in cafes, airports or hotels is shared with many people. Guidance from the US Federal Trade Commission explains that you should only send personal information to websites that use encryption (look for https in the address), log out when you finish, and consider a VPN (virtual private network) if you use public Wi-Fi regularly [7]. The FTC also says that, because encryption is now widely used, connecting through public Wi-Fi is usually safe, but it is still wise to be careful with sensitive accounts such as banking.",
    },
    {
      t: "p",
      text:
        "For your device: turn on automatic updates, because updates include security fixes [2], [4]; set a screen lock; and back up important photos and documents, for example to an external drive or the cloud [2].",
    },
    { t: "h2", text: "9. Safe File Sharing and Cloud Storage" },
    {
      t: "ul",
      items: [
        "Share files with specific people, and avoid the setting \"anyone with the link\" for private documents.",
        "Remove access when it is no longer needed, and set an expiry date if the service allows it.",
        "Protect your cloud account with a strong, unique password and MFA, because it may contain many private files.",
        "Avoid sending ID cards, certificates or bank details in open chats. If you must send them, send them only to a person you have confirmed, and delete them afterwards if possible.",
        "Keep a separate backup of important files, so that losing one account does not mean losing everything [2].",
      ],
    },
    { t: "h2", text: "10. Browser Tracking and Cookies" },
    {
      t: "p",
      text:
        "A cookie is a small piece of data that a website stores in your browser, for example to keep you logged in [8]. Third-party cookies are set by a website other than the one you are visiting. Trackers use them to recognise you across different websites, which is called cross-site tracking [9]. Some browsers, such as Firefox, now block cross-site tracking cookies by default [9], but settings differ between browsers.",
    },
    {
      t: "p",
      text:
        "You can improve your privacy by checking your browser's tracking-protection setting, blocking third-party cookies, clearing cookies from time to time, and choosing \"reject\" or \"necessary only\" on cookie banners. Private browsing mainly stops your own browser from saving your history on that device. It does not make you invisible online.",
    },
    { t: "h2", text: "11. Protecting Personal Information When Using AI Tools" },
    {
      t: "p",
      text:
        "AI chatbots are useful for study and for ideas. The NCSC advises not to include sensitive information in queries to public language models, and to understand the terms of use and privacy policy before asking sensitive questions [10]. It explains that queries are stored and may be visible to the company that runs the service, and that stored queries could be hacked, leaked or accidentally made public [10]. In practice:",
    },
    {
      t: "ul",
      items: [
        "Do not paste passwords, one-time codes, ID numbers, bank details or private documents.",
        "Remove names, phone numbers and addresses before you paste text or code.",
        "Do not ask anything that would cause problems if it became public.",
        "Check the privacy or data settings of the tool, such as chat history options.",
      ],
    },
    { t: "h2", text: "12. Common Privacy Mistakes" },
    {
      t: "table",
      head: ["Mistake", "Better habit"],
      rows: [
        ["Using one password everywhere", "Use a different long password for each account."],
        ["Skipping MFA", "Turn on MFA, starting with email."],
        ["Posting photos with address or school details", "Check the background before posting."],
        ["Accepting every app permission", "Allow only what the app needs."],
        ["Public sharing links for private files", "Share with named people only."],
        ["Ignoring updates", "Turn on automatic updates."],
        ["Pasting private data into AI tools", "Remove personal details first."],
      ],
    },
    { t: "h2", text: "13. A Practical Digital Privacy Checklist" },
    {
      t: "p",
      text:
        "Tick each item when you have done it. Start with the first three today. Your ticks are saved in this browser only.",
    },
    {
      t: "checklist",
      storageKey: "checklist-digital-privacy",
      items: [
        "My email account has a strong, unique password.",
        "MFA / 2-step verification is on for my email and social media accounts.",
        "I use a password manager, or I have a safe way to keep different passwords.",
        "I checked the privacy settings of my main social media accounts.",
        "I removed app permissions that apps do not need (camera, microphone, contacts, location).",
        "Automatic updates are on for my phone and computer.",
        "I have a screen lock on my phone.",
        "I have a backup of my important photos and documents.",
        "I do not share private files with \"anyone with the link\".",
        "My browser blocks third-party tracking cookies, or I clear cookies sometimes.",
        "I do not paste passwords, ID numbers or private documents into AI tools.",
        "I think before I post photos that show my address, school or location.",
      ],
    },
    { t: "h2", text: "14. Conclusion" },
    {
      t: "p",
      text:
        "Digital privacy is not about hiding from the internet. It is about choosing what you share, with whom, and protecting the accounts that hold your information. The official guidance agrees on a few simple habits: long and different passwords, a second step to log in, regular updates, careful sharing and caution with sensitive data. You do not need to do everything at once. Start with your email account and work down the checklist.",
    },
  ],
  references: [
    {
      text:
        "Camera & Imaging Products Association (CIPA), \"Exchangeable image file format for digital still cameras: Exif Version 3.0,\" CIPA DC-008-Translation-2023, 2023.",
    },
    {
      text: "National Cyber Security Centre (UK), \"Top tips for staying secure online.\"",
      url: "https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online",
    },
    {
      text: "National Cyber Security Centre (UK), \"Three random words.\"",
      url: "https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/three-random-words",
    },
    {
      text: "Cybersecurity and Infrastructure Security Agency (CISA), \"Secure Our World.\"",
      url: "https://www.cisa.gov/secure-our-world",
    },
    {
      text: "CISA, \"Secure Our World: 4 easy ways to stay safe online\" (tip sheet).",
      url: "https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf",
    },
    {
      text:
        "National Cyber Security Centre (UK), \"Cyber Action Plan\" (three random words advice about guessable words).",
      url: "https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online",
    },
    {
      text: "U.S. Federal Trade Commission, \"Using public Wi-Fi networks.\"",
      url: "https://consumer.ftc.gov/articles/using-public-wi-fi-networks",
    },
    {
      text: "MDN Web Docs, \"Using HTTP cookies.\"",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies",
    },
    {
      text: "Mozilla Support, \"Third-party cookies and Firefox tracking protection.\"",
      url: "https://support.mozilla.org/en-US/kb/third-party-cookies-firefox-tracking-protection",
    },
    {
      text:
        "National Cyber Security Centre (UK), \"ChatGPT and large language models: what's the risk?\" blog post, 2023.",
      url: "https://www.ncsc.gov.uk/blog-post/chatgpt-and-large-language-models-whats-the-risk",
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  ARTICLE 2: AI TRANSFORMING DEVELOPERS                              */
/* ------------------------------------------------------------------ */

const ai: ArticleDoc = {
  slug: "ai-transforming-developers",
  title: "How AI Is Transforming Developers",
  subtitle:
    "A beginner-friendly guide to how artificial intelligence is changing the daily work of software developers: which tools exist, what they do well, where they fail, and how to use them safely while you learn.",
  date: "October 2026",
  level: "Beginner",
  read: "8 min read",
  cover:
    "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1600&q=70",
  coverAlt: "Lines of source code on a dark screen",
  tags: ["AI", "Web Development", "Learning"],
  pdf: "/articles/Haris_Technical_Article_AI_Transforming_Developers.pdf",
  blocks: [
    { t: "callout", text: AUTHOR_NOTE },
    { t: "h2", text: "1. Introduction" },
    {
      t: "p",
      text:
        "A few years ago, a developer wrote almost every line of code by hand and searched the internet when stuck. Today, many developers work with AI tools that suggest code, explain errors, write tests and even complete small tasks on their own. This does not mean developers are no longer needed. It means the job is changing: less time on repeated typing, more time on planning, checking and decision making.",
    },
    {
      t: "p",
      text:
        "This article explains the main ideas in simple English, with small code examples. The examples are generic practice examples. They are not code from my own projects.",
    },
    { t: "h2", text: "2. What AI Means for Developers" },
    {
      t: "p",
      text:
        "Most AI tools for developers are built on a large language model (LLM). An LLM is trained on a very large amount of text and code, and it predicts a useful answer for the text you give it. This text is called a prompt. The tool can be a chat window, a plugin inside your code editor, or a program that works in your project folder. GitHub Copilot is a well-known example of a coding assistant [1].",
    },
    {
      t: "table",
      head: ["Term", "Simple meaning"],
      rows: [
        ["LLM", "A model that reads a prompt and predicts a helpful text or code answer."],
        ["Code assistant", "A tool in the editor that suggests code while you type."],
        ["AI agent", "A tool that can plan steps, edit files and run commands to finish a task."],
        ["Prompt", "The instruction and context you give to the AI."],
      ],
      caption: "Table 1. The basic terms of AI-assisted development.",
    },
    { t: "h2", text: "3. How AI Code Assistants Work" },
    {
      t: "p",
      text:
        "A code assistant reads the code around your cursor, your comments and sometimes other files in the project. It sends this context to a model, and the model returns a suggestion. You can accept it, change it or reject it. The suggestion is only a prediction, so you are still the person responsible for the code. Here is a comment used as a prompt, followed by a typical suggestion:",
    },
    {
      t: "code",
      code: `// Write a function that returns the average of an array of numbers.
// Return 0 if the array is empty.
function average(numbers) {
  if (numbers.length === 0) return 0;
  const total = numbers.reduce((sum, n) => sum + n, 0);
  return total / numbers.length;
}`,
    },
    {
      t: "p",
      text:
        "What this code does: the two comment lines tell the assistant what is needed. The function first handles the empty array case, then adds all numbers with reduce and divides by the length. A good habit is to test such code with a few inputs, for example [], [5] and [2, 4, 6], before you trust it.",
    },
    { t: "h2", text: "4. AI for Understanding and Learning Code" },
    {
      t: "p",
      text:
        "One of the best uses of AI for a beginner is explanation. You can paste a small piece of code and ask what each line does, why an error appears, or how two approaches are different. This is like having a patient tutor available at any time. However, an explanation can sound confident and still be wrong, so compare it with official documentation such as MDN [2]. Try to explain the code back in your own words. If you cannot, you have not learned it yet.",
    },
    {
      t: "prompt",
      label: "Example prompt",
      code: `Explain this code to a beginner, line by line.
Then give one example input and the output.

const total = items.filter((i) => i.paid).length;`,
    },
    { t: "h2", text: "5. AI for Debugging and Testing" },
    {
      t: "p",
      text:
        "When a program fails, an AI tool can read the error message, look at the code and suggest a cause. It can also write tests, which are small programs that check that your code works. Writing tests is slow and boring for many people, so this is a very practical use. Here is a function and a small test written with the Jest library:",
    },
    {
      t: "code",
      code: `function isValidEmail(email) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
}

test("accepts a normal email", () => {
  expect(isValidEmail("name@example.com")).toBe(true);
});

test("rejects an email without @", () => {
  expect(isValidEmail("name.example.com")).toBe(false);
});`,
    },
    {
      t: "p",
      text:
        "The first test checks a correct email and the second checks a wrong one. AI can suggest more cases, such as an empty string or spaces, but you must decide if each case is really correct. A test that was written wrongly can give false confidence.",
    },
    { t: "h2", text: "6. AI Agents and Automated Workflows" },
    {
      t: "p",
      text:
        "The newest change is the AI agent. A chat assistant answers one question at a time. An agent can take a goal such as \"add a search box to this page\", read the project files, edit several files, run the tests and report what it did. Tools such as Claude Code work in this way from the command line [3]. Standards such as the Model Context Protocol (MCP) let agents connect to other tools and data sources in a common way [4].",
    },
    {
      t: "diagram",
      id: "assistant-vs-agent",
      caption: "Figure 1. A chat assistant answers once. An agent repeats a loop until the task is done.",
    },
    {
      t: "p",
      text:
        "Agents save time, but they also make more changes at once, so careful review becomes more important. Good habits are: give small tasks, work on a Git branch, read the full list of changes, and run the tests yourself.",
    },
    { t: "h2", text: "7. Writing Good Prompts" },
    {
      t: "p",
      text:
        "The quality of the answer depends on the quality of the prompt. A clear prompt says what you want, which tools you use, what the limits are, and what a correct result looks like. Compare these two prompts:",
    },
    { t: "prompt", label: "Weak prompt", code: "Make a login page." },
    {
      t: "prompt",
      label: "Better prompt",
      code: `Create a login form in plain HTML and CSS for a mobile screen.
Fields: email and password, with label elements.
Use semantic elements, keyboard-friendly buttons and enough
colour contrast. Do not add any JavaScript libraries.`,
    },
    {
      t: "p",
      text:
        "The second prompt gives the format, the fields and the accessibility needs. If the first answer is not right, do not start again from zero. Reply with a short correction, for example \"make the button full width on phones\".",
    },
    { t: "h2", text: "8. Adding AI Features to Websites" },
    {
      t: "p",
      text:
        "AI does not only help you write code. You can also add AI features to the websites you build, for example a text summary button. The frontend sends the text to your backend, and your backend calls the AI provider. The reason is security: the secret API key must stay on the server, never in frontend code. This uses the same frontend, backend and API ideas from web development [2].",
    },
    {
      t: "diagram",
      id: "secure-api-flow",
      caption: "Figure 2. The secret API key lives only on your server, never in the browser.",
    },
    {
      t: "p",
      text:
        "Here is a small Express route (callAiModel is a helper function that you would write for your chosen provider):",
    },
    {
      t: "code",
      code: `const express = require("express");
const app = express();
app.use(express.json());

app.post("/api/summary", async (req, res) => {
  const { text } = req.body;
  if (typeof text !== "string" || text.length === 0 || text.length > 5000) {
    return res.status(400).json({ error: "Invalid text" });
  }
  try {
    // The key is read from process.env inside this helper.
    const summary = await callAiModel(text);
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ error: "AI request failed" });
  }
});

app.listen(3000);`,
    },
    {
      t: "p",
      text:
        "The route checks the input on the server, calls the AI helper, and returns JSON. It also handles errors, so the page does not break if the AI service is slow or not available.",
    },
    { t: "h2", text: "9. How the Developer Role Is Changing" },
    {
      t: "p",
      text:
        "When code becomes faster to produce, other skills become more valuable. Developers spend relatively more time on these tasks:",
    },
    {
      t: "ul",
      items: [
        "Understanding the problem and deciding what should be built.",
        "Reviewing code that was written by a tool, and finding mistakes.",
        "Designing the structure of an application and choosing safe, simple solutions.",
        "Testing and checking that the result works for real users.",
        "Communicating with teammates, users and clients.",
      ],
    },
    {
      t: "callout",
      text:
        "Basic knowledge remains important. A person who does not understand HTML, CSS, JavaScript and how the web works cannot judge if the AI answer is good. AI is a strong assistant, but it is not a replacement for understanding.",
    },
    { t: "h2", text: "10. Risks and Safe Habits" },
    {
      t: "p",
      text:
        "AI tools can make mistakes. They may invent functions that do not exist (often called hallucinations), use old methods, or write insecure code. Organisations such as OWASP publish guides about the security risks of AI applications [5]. Start with these habits:",
    },
    {
      t: "ul",
      items: [
        "Read and understand every line before you use it.",
        "Never paste passwords, API keys or private user data into an AI tool.",
        "Test the code and check the official documentation.",
        "Check the licence and the rules of your school or workplace for AI use.",
        "Be honest when AI helped you, especially in assignments.",
      ],
    },
    {
      t: "p",
      text:
        "Here is an example of a common security mistake. A tool might build a database query by joining text, which can allow SQL injection. The safer way uses a parameter:",
    },
    {
      t: "code",
      code: `// Risky: user input becomes part of the query text
db.query("SELECT * FROM users WHERE email = '" + email + "'");

// Safer: the input is sent as a separate parameter
db.query("SELECT * FROM users WHERE email = $1", [email]);`,
    },
    {
      t: "p",
      text:
        "The second version is a parameterised query (shown in the style of the Node.js pg library). OWASP gives beginner-friendly explanations of this problem [6].",
    },
    { t: "h2", text: "11. A Small Example of an AI-Assisted Workflow" },
    {
      t: "p",
      text:
        "Imagine that you want to add a \"dark theme\" button to your portfolio. A practical workflow is:",
    },
    {
      t: "ul",
      items: [
        "Plan. Write what you want in your own words before you ask the AI.",
        "Ask. Give a clear prompt with your HTML and CSS, and ask for a small change only.",
        "Read. Understand the suggested code. Ask the AI to explain any line you do not know.",
        "Test. Try it on a phone and a computer, and with the keyboard.",
        "Save. Commit the change with Git, so you can go back if something breaks.",
        "Improve. Fix problems yourself first, then ask for help with what remains.",
      ],
    },
    { t: "h2", text: "12. Common Beginner Mistakes" },
    {
      t: "ul",
      items: [
        "Copying AI code without understanding it.",
        "Using AI before learning HTML, CSS and JavaScript basics.",
        "Believing that every answer is correct and up to date.",
        "Writing very short prompts and giving no context.",
        "Pasting secret keys, passwords or private data into a chat.",
        "Never testing the code or reading the official documentation.",
        "Asking for a whole project at once instead of small steps.",
      ],
    },
    { t: "h2", text: "13. Practical Learning Roadmap" },
    {
      t: "diagram",
      id: "roadmap",
      caption: "Figure 3. A seven-stage path for learning with AI.",
    },
    {
      t: "table",
      head: ["Stage", "What to learn", "Practice project"],
      rows: [
        ["1", "HTML, CSS and JavaScript basics (without AI first)", "A one-page profile"],
        ["2", "Using AI to explain code and errors", "Explain 5 code snippets in your own words"],
        ["3", "Writing clear prompts", "Improve a weak prompt step by step"],
        ["4", "Testing and debugging with AI help", "Write tests for a small function"],
        ["5", "Git and safe review of AI changes", "Use a branch and read every change"],
        ["6", "Calling an AI API from a backend", "A summary button with a safe server route"],
        ["7", "Security and responsible AI use", "Check a project against an OWASP list"],
      ],
      caption: "Table 2. A step-by-step path for learning with AI.",
    },
    {
      t: "p",
      text:
        "The MDN \"Learn web development\" course is a good base before you depend on AI tools [2], and the documentation of your AI tool shows its current features and limits [1], [3].",
    },
    { t: "h2", text: "14. Conclusion" },
    {
      t: "p",
      text:
        "AI is changing developers by making routine work faster and by moving the focus to thinking, reviewing and testing. The developers who gain the most are not the ones who trust AI blindly, but the ones who understand the basics, ask clear questions and check every result. Start small, keep learning the fundamentals, and use AI as a helper that you control.",
    },
  ],
  references: [
    { text: "GitHub Docs, \"GitHub Copilot documentation.\"", url: "https://docs.github.com/en/copilot" },
    {
      text: "MDN Web Docs, \"Learn web development.\"",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    },
    {
      text: "Anthropic, \"Claude Code overview.\"",
      url: "https://docs.claude.com/en/docs/claude-code/overview",
    },
    { text: "Model Context Protocol, \"Introduction.\"", url: "https://modelcontextprotocol.io" },
    {
      text: "OWASP, \"OWASP Top 10 for Large Language Model Applications.\"",
      url: "https://genai.owasp.org/llm-top-10/",
    },
    {
      text: "OWASP, \"SQL Injection Prevention Cheat Sheet.\"",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
    },
  ],
};

export const ARTICLE_DOCS: ArticleDoc[] = [privacy, ai];

export function getArticle(slug: string) {
  return ARTICLE_DOCS.find((a) => a.slug === slug);
}
