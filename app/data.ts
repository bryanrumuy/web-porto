export type Tone = "violet" | "pink" | "cyan" | "amber";

export const profile = {
  name: "Bryan Rumuy",
  role: "Web Developer · AI Automation · Data Scientist",
  tagline:
    "I build full-stack web systems and AI solutions that solve real business problems.",
  facts: [
    { label: "Based in", value: "Surabaya, Indonesia" },
    { label: "Experience", value: "8 projects, 3 of them for clients" },
    {
      label: "Open to",
      value: "Data Scientist, Web Developer and AI Automation roles",
    },
  ],
  location: "Surabaya, Indonesia",
  email: "rumuybryan@gmail.com",
  linkedinHref: "https://www.linkedin.com/in/bryanrumuy",
  githubHref: "https://github.com/bryanrumuy",
  summary:
    "Informatics Engineering graduate from Universitas Surabaya, specializing in Data Science and Artificial Intelligence. I design and build full-stack systems, from database design and workflow implementation to testing, and apply machine learning where it solves a real problem.",
  seeking: "Open to roles in data science, web development and AI automation.",
} as const;

export const education = {
  school: "Universitas Surabaya",
  period: "Aug 2022 - Aug 2026",
  degree:
    "Bachelor's Degree in Informatics Engineering, specialization in Data Science and Artificial Intelligence",
} as const;

export const projects = [
  {
    title: "HanziLearn: Mandarin Tutoring Management App",
    context: "Freelance, Oct 2026",
    tone: "pink",
    description:
      "A web app that runs a private Mandarin tutor's classes: students, lesson schedule, homework, invoices and self-study practice, with separate teacher and student logins. It installs on phones and sends push notifications. Demonstrated with fictional data.",
    points: [
      "Roles and security: the teacher manages students, schedule, homework and finance, while each student sees only their own lessons, homework and bills. Access is enforced in the database with PostgreSQL Row Level Security, and a new teacher account starts with a temporary password that must be changed on first login.",
      "Scheduling: weekly recurring lessons, editing or cancelling a lesson, a one-tap WhatsApp reminder, and an automatic reminder notification one hour before each lesson, sent by a scheduled database job.",
      "Homework and billing: the teacher sets homework, students submit text or a photo of their answer, and the teacher grades it. Finished lessons add up into a monthly invoice per student, with payment tracking and a ready-to-send WhatsApp message.",
      "Progress report: a monthly summary per student (lessons done, homework submitted and average score, practice) that the teacher can add a note to and send to the student or parent.",
      "Self-study: HSK 2.0 and 3.0 vocabulary with flashcards, quizzes, writing, listening and sentence practice, using spaced repetition. A review screen lets the teacher check and correct each word's Indonesian meaning.",
      "Installable on phones as a progressive web app, with push notifications for new homework, submissions and grades on iPhone and Android. The push service is written from scratch on Web Crypto (VAPID and RFC 8291 message encryption) instead of a push library.",
      "Quality: 216 automated tests, a 35-page user manual in Indonesian, a data backup script, and deployment on Cloudflare Workers with a Supabase backend.",
      "Limits: it is built for a single teacher, so serving several teachers would mean separate copies or a multi-teacher redesign. The live app and its code are private, and the screenshots use fictional demo data.",
    ],
  },
  {
    title: "Alter: AI Customer-Service Assistant",
    context: "Personal project, 2026 (proof of concept)",
    tone: "cyan",
    description:
      "An AI assistant that answers customer chats for a small business, takes pickup orders, and hands complaints and emergencies to staff, with a web dashboard to run it. Demonstrated on Telegram with a fictional cafe.",
    points: [
      "Answers from the business's own knowledge: hours, menu and policies come from an editable knowledge base. The assistant does not invent prices or promises, and replies in the customer's language (English or Indonesian).",
      'Takes orders end to end with function calling: it collects the items and pickup time, shows the total, and only after the customer confirms does a create_order function save the order. Item names are limited to the menu, the total is calculated by code instead of the model, and a repeated "yes" cannot create a duplicate order.',
      "Knows when to hand over: complaints, refunds, discounts and unanswered questions go to a follow-up queue, and emergencies are flagged urgent and sent to the owner at once.",
      "Staff dashboard (Node.js and SQLite): a kanban board of orders, a follow-up queue where staff reply to the customer, conversation history, and a knowledge editor. Moving an order to ready messages the customer automatically.",
      "Hardened after a security and a code review: password login with throttling, an anti-forgery header, a host check, parameterised SQL, safe rendering of customer text, per-customer order limits, and an order that was already saved is still confirmed if a later model call fails.",
      "Checked with 60 automated tests and scripted scenarios run against the real model (20 personal-assistant, 10 customer-service and 7 ordering scenarios). The data shown is fictional demo data.",
      "Limits: it runs locally. The same core also runs as an unofficial WhatsApp bot, but the demo uses Telegram's official API. A production version would use the WhatsApp Business Platform and a hosted server.",
    ],
  },
  {
    title: "BuildOffice AI: Virtual Office for Contractors",
    context: "Personal project, Oct - Nov 2026",
    tone: "violet",
    description:
      "A virtual office run by ten AI agents for a construction contractor. Upload a PDF, photo or text file, or type an instruction, and the agents read it, book it, remind you and prepare the work, while a person verifies every number. Demonstrated with fictional contractor documents.",
    points: [
      "Document intake: PDFs, photos and text are read by an AI model and turned into structured data (type, parties, amounts, due dates, payment terms, project progress). Invoices become open bills and receipts become draft cash entries, each waiting for a person to verify it.",
      "Ten agents with real posts: receptionist, document reader, archivist, treasurer, schedule reminder, project manager, daily assistant, report writer, system guardian and general staff. Each answers from its own data and tools and says so when a question belongs to a colleague.",
      "Contractor mode: contracts, addenda, purchase orders, retention, guarantees, site and safety reports are understood out of the box. Project health compares physical progress with plan and cost with progress (SPI and CPI), so a project falling behind shows up early.",
      "2.5D isometric office: the agents walk between rooms, hold meetings and react to what is happening. One click runs a team meeting from live data and produces minutes, decisions and follow-ups.",
      "Human in control: agents only propose. Nothing is paid, deleted or sent without a person's approval, and outgoing messages wait in an approval box. Figures an agent writes are checked against the source data, and uploaded text is treated as untrusted.",
      "Reports and operations: Word, Excel (with live formulas) and PDF files on request, optional Telegram reports and approval buttons, a monthly AI token cap, role-based accounts, rate-limited login, and settings encrypted with Windows DPAPI.",
      "Two languages: the interface and the AI prompts ship in Indonesian and English, translated at load time from one code base.",
      "Limits: it is a prototype that runs on one machine and is not exposed to the internet. The language layer has its own test, but a full regression suite for the rest is still to be written. The demo uses fictional contractor documents.",
    ],
  },
  {
    title: "Roast My Spending: AI Expense Tracker",
    context: "Personal project, May 2026 (prototype)",
    tone: "amber",
    description:
      "A mobile-first web app where you log daily spending and an AI roasts it with your real numbers, then gives one concrete tip to save money. Made for fun and sharing, in Indonesian.",
    points: [
      "Roast with real data: after each purchase, a Supabase Edge Function sends the new item, today's total, budget used, days left in the month and this week versus last week to an OpenAI model. The prompt forces it to name the item and amount, so the roast is not generic, and it returns a roast plus a saving tip as JSON.",
      "Three roast levels: Gentle, Nyelekit (deadpan) and Brutal, each with its own tone, length and model temperature. A rule-based engine with a spending persona, a chaos score and tips also produces roasts without the AI.",
      "Spending tracking: transactions by category, a budget, a monthly saving goal, history, charts and a monthly analysis, with Google sign-in and per-user data in Supabase.",
      "Built to be shared: a roast turns into an image card to post on social media, and the app installs on a phone as a progressive web app.",
      "Built with React, Vite, Zustand and Recharts.",
      "Limits: it is a prototype that has only run on my own machine, and it has not been published or deployed. The Pro plan and its payment screen are a simulation and charge nothing. There are no automated tests. The roast text is in Indonesian.",
    ],
  },
  {
    title: "Office Finance System",
    context: "Freelance, May 2026 - Oct 2026",
    tone: "violet",
    description:
      "A web-based financial management system that replaced manual office bookkeeping with one centralized digital workflow.",
    points: [
      "Transaction tracking: income and expense records with receipt uploads (photo or PDF, stored privately), auto-generated reference numbers, categories, departments, payee and payment method, and batch entry for expenses.",
      "Approval workflow: four roles (admin, finance, staff, executive) with separate permissions. Staff entries wait for approval and staff see only their own records, while entries by finance are approved straight away. Finance cannot approve its own entries. An admin can, but that is written to the activity log as a separate event so it is easy to find.",
      "Reporting: dashboard with cash-flow charts, a monthly cash book with carried-over opening balances, budgets per category or department with usage warnings, and period locking. Reports export to PDF and Excel (with real SUM formulas), and printable vouchers show the amount in words and carry a watermark until the transaction is approved.",
      "Security: mandatory two-factor authentication (authenticator app) for admin and finance, login and code attempts limited atomically, CSRF, XSS and SQL-injection protection, private receipt storage opened only through the app by authorised users, and an activity log of sign-ins, approvals and voucher views.",
      "Data integrity under simultaneous use: reference numbers come from an atomic counter so they never repeat, a transaction can be approved only once, edits and approvals made on stale data are refused (version check), and closing a period holds even while others are saving. Tested with 16 parallel processes on MariaDB.",
      "Quality: 840+ automated tests plus MySQL-specific tests, run in CI with a coverage threshold, a dependency security audit and a code-style check. Several self-audit rounds covered security, access control, calculations and fuzzing, and the findings were fixed with regression tests.",
      "Operations: encrypted daily backups (an unencrypted archive is refused in production) with a documented restore drill, plus operations, restore and user guides in Indonesian. In-app notifications are included, and receipt OCR and an n8n webhook are optional and off by default.",
    ],
  },
  {
    title: "FL Beauty: Sales & Purchase Information System",
    context: "Campus internship (Kerja Praktik) for FL Beauty, Dec 2025 - Jul 2026",
    tone: "pink",
    description:
      "Web-based system for a skincare retailer to manage products, inventory, sales, and purchasing. Built in a university internship program (Kerja Praktik), where students help a real business create the software it needs, together with a fellow student.",
    points: [
      "Built an admin module covering the product catalog, product variants (sizes and prices), suppliers, and sales and purchase notes, replacing manual record-keeping and reducing input errors. Notes have a pending or paid status and can be printed, and a company profile feeds the printed documents.",
      "Implemented batch-level inventory with expiry dates: every stock addition is a batch with its own quantity and expiry date, variant stock is recalculated from valid batches, and expired batches are left out. Marking a sales note as paid deducts stock from the batch nearest to expiry first.",
      "Near-expiry discounts: the admin sets a discount on a batch, and the storefront shows the reduced price with a percentage badge by itself for as long as that batch is valid.",
      "Developed a customer-facing storefront with a searchable and filterable catalog, product detail pages with multi-image galleries, a shopping cart, and a checkout that sends the order to the store as a WhatsApp message.",
      "Designed the database schema (13 tables) and workflows from business requirements, documented through wireframes (15 screens) and a BPMN diagram of the variant and batch process.",
    ],
  },
  {
    title: "Blockchain WFH Activity Monitoring System",
    context: "University group course project",
    tone: "cyan",
    description:
      "A blockchain-based WFH activity monitoring system built on Hyperledger Fabric. Employee activities are recorded as immutable transactions on a distributed ledger, ensuring data integrity and transparency.",
    points: [
      "Built with three layers: JavaScript chaincode on Fabric, a Node.js REST API via gRPC, and a PHP web client.",
      "Features role-based access (admin/user), real-time timer tracking, and full CRUD operations verified by blockchain consensus.",
    ],
  },
  {
    title: "HerbalScan: Medicinal Leaf Identification Web App",
    context: "Undergraduate thesis, Universitas Surabaya, 2026",
    tone: "amber",
    description:
      "Web app that lets anyone identify a medicinal plant from a photo of its leaf and learn how the plant is traditionally used. Undergraduate thesis project at Universitas Surabaya.",
    points: [
      "Built a web app where users upload a leaf photo (JPG, PNG or WEBP, with drag and drop) or take one directly with their device camera. The app identifies which of 10 common Indonesian medicinal plants the leaf belongs to: Binahong, Kaffir Lime, Basil, Cat’s Whiskers, Mint, Papaya, Indonesian Bay Leaf, Celery, Betel and Moringa.",
      "Designed a results page that shows the identified plant with a plant information card: Latin name, category, health benefits, active compounds, how to prepare and use it, and safety precautions.",
      "Made each prediction transparent: the page shows how many votes each plant received, what each AI architecture predicted, and how strongly the models agreed on the final answer.",
      "Added a safeguard that rejects a photo when the models do not agree enough, and asks the user for a clearer photo instead of showing an uncertain answer.",
      "Powered the identification with 15 deep learning models (5 each of MobileNetV2, ResNet50 and VGG16) built on a dataset of 2,746 leaf images. The models vote on every photo, and this combined vote reached 99.34% accuracy in testing, higher than any single architecture.",
    ],
  },
] as const;

// A star marks skills used mainly in projects built with AI assistance (the Skills page, the GitHub profile
// and the CV carry the same note). Details such as Row Level Security, PWA or 2FA live in the project texts.
export const skills = [
  {
    group: "Languages",
    tone: "cyan",
    items: ["PHP", "JavaScript", "Python", "SQL"],
  },
  {
    group: "Frameworks",
    tone: "violet",
    items: ["Laravel", "React*", "Bootstrap"],
  },
  {
    group: "Databases",
    tone: "amber",
    items: ["MySQL", "Supabase*"],
  },
  {
    group: "Data & ML",
    tone: "pink",
    items: ["TensorFlow", "Keras", "Pandas", "NumPy", "Deep Learning"],
  },
  {
    group: "AI & LLM",
    tone: "cyan",
    items: ["Claude", "OpenAI API", "Function Calling", "Prompt Engineering"],
  },
  {
    group: "Tools",
    tone: "violet",
    items: ["Git & GitHub", "CI & Automated Testing", "AI-Assisted Development"],
  },
] as const;

export type ProjectShot = {
  src: string;
  label: string;
  caption: string;
  alt: string;
};

export type ProjectShotGroup = {
  name: string;
  note?: string;
  shots: readonly ProjectShot[];
};

// Screenshots shown on the Projects page, keyed by project title. A project
// with several groups gets tabs (for example customer side and admin side).
export const projectShots: Readonly<
  Record<string, readonly ProjectShotGroup[]>
> = {
  "HanziLearn: Mandarin Tutoring Management App": [
    {
      name: "Teacher side",
      note: "Demo data: fictional students. The app interface is in Indonesian.",
      shots: [
        {
          src: "/projects/hanzilearn/dashboard.webp",
          label: "Dashboard",
          caption:
            "Dashboard: today's lessons, active students and their HSK levels, homework waiting to be graded, and this month's invoices.",
          alt: "HanziLearn teacher dashboard with cards for active students, lessons today, unpaid invoices and income, above lists of today's lessons, students with HSK levels, homework to grade and invoices.",
        },
        {
          src: "/projects/hanzilearn/schedule.webp",
          label: "Schedule",
          caption:
            "Schedule: the week at a glance, with Remind on WhatsApp, Edit, Done and Cancel on each lesson, and a note of the material covered.",
          alt: "Weekly lesson schedule with day tabs and two lesson cards, each with buttons to remind on WhatsApp, edit, mark done or cancel.",
        },
        {
          src: "/projects/hanzilearn/progress-report.webp",
          label: "Progress report",
          caption:
            "Progress report: a monthly summary for one student, ready to copy or send to the student or parent on WhatsApp, with an optional note from the teacher.",
          alt: "Student detail panel with a monthly progress report showing lessons done, homework submitted with the average score, and practice, above a teacher note box and Copy and Send on WhatsApp buttons.",
        },
        {
          src: "/projects/hanzilearn/vocabulary-review.webp",
          label: "Vocabulary review",
          caption:
            "Vocabulary review: the teacher checks each word's Indonesian meaning, then marks it correct or edits it. Reviewed words get a green label.",
          alt: "HSK vocabulary list with draft and reviewed labels, a filter and search box, and Looks correct and Edit buttons on each word.",
        },
        {
          src: "/projects/hanzilearn/finance.webp",
          label: "Finance",
          caption:
            "Finance: lessons marked done are totalled per student for the month, issued as an invoice and sent with a WhatsApp message.",
          alt: "Finance page with monthly totals above a list of three students, each with an amount, an unissued status, and Issue and Send on WhatsApp buttons.",
        },
      ],
    },
    {
      name: "Student side",
      note: "Demo data: a fictional student. The app interface is in Indonesian.",
      shots: [
        {
          src: "/projects/hanzilearn/student-practice.webp",
          label: "Practice",
          caption:
            "Practice: flashcards, quizzes, writing, listening, word match and sentences for the student's HSK level.",
          alt: "Student self-study page with version and level pickers, six practice tabs and a flashcard showing a Chinese word.",
        },
        {
          src: "/projects/hanzilearn/student-homework.webp",
          label: "Homework",
          caption:
            "Homework: the student answers in text or with a photo and submits before the deadline.",
          alt: "Student homework page with two assignments, each with an answer box, an upload photo button and a submit button.",
        },
      ],
    },
  ],
  "Alter: AI Customer-Service Assistant": [
    {
      name: "Staff dashboard",
      note: "Demo data: a fictional cafe and fictional customers.",
      shots: [
        {
          src: "/projects/alter-assistant/orders.webp",
          label: "Orders",
          caption:
            "Orders: pickup orders taken by the assistant appear on a board by status. Moving one forward messages the customer automatically.",
          alt: "Alter dashboard with order cards in three columns, New, In progress and Ready for pickup, each showing items, total and pickup time, above summary cards for active orders and revenue.",
        },
        {
          src: "/projects/alter-assistant/followups.webp",
          label: "Follow-ups",
          caption:
            "Follow-ups: the urgent allergy report is on top in red, followed by a catering enquiry and a refund request the assistant passed to the team, each with the bot's reply.",
          alt: "Alter dashboard follow-up queue with an urgent allergy message from one customer and cards for a vegan question, a catering discount request and a refund request, each with Reply and Done buttons.",
        },
      ],
    },
  ],
  "Roast My Spending: AI Expense Tracker": [
    {
      name: "The app",
      note: "Screenshots of the running app in local mode with fictional demo spending. The interface is in Indonesian. The AI roast needs the live Supabase function and an OpenAI key, so it is not shown here.",
      shots: [
        {
          src: "/projects/roast-my-spending/landing.webp",
          label: "Landing",
          caption:
            "Landing: a light, Wise-inspired layout with a split hero. Pick a roast level and see a sample roast card before trying the app, with no sign-up.",
          alt: "Roast My Spending landing page with a large headline asking how honest you are about your wallet, a lime call-to-action button, and a card with Gentle, Nyelekit and Brutal level buttons above a dark sample roast.",
        },
        {
          src: "/projects/roast-my-spending/dashboard.webp",
          label: "Dashboard",
          caption:
            "Dashboard: the month's persona and streak, budget, spent and left, a saving goal, and the form to log a purchase, with today's items and the full history below.",
          alt: "Three phone screens of the app: the dashboard with the Shopaholic Sultan persona and budget cards, the add-expense form with today's list and roast level buttons, and the history grouped by date.",
        },
        {
          src: "/projects/roast-my-spending/insights.webp",
          label: "Insights",
          caption:
            "Insights: the roast card, a donut of spending by category, this week against last week, a daily bar chart and trend line, and the Pro monthly analysis with the biggest category.",
          alt: "Three phone screens of the app: a donut chart of spending by category, a weekly bar chart with a daily trend line, and a monthly analysis sheet listing spending per category.",
        },
      ],
    },
  ],
  "BuildOffice AI: Virtual Office for Contractors": [
    {
      name: "The app, part by part",
      note: "Screenshots of the running app in demo mode (no AI key), using fictional contractor documents. The interface here is in English; it also ships in Indonesian.",
      shots: [
        {
          src: "/projects/buildoffice-ai/office.webp",
          label: "Office",
          caption:
            "Home: the isometric office with ten agents, one room each. Pick a room to focus the camera, or use the brief panel to call a team meeting. The agent list shows what each one is doing.",
          alt: "BuildOffice AI home screen with an isometric 2.5D office on the left and a panel on the right to start a meeting, above a list of agents by room.",
        },
        {
          src: "/projects/buildoffice-ai/documents.webp",
          label: "Documents",
          caption:
            "Documents: every uploaded file is read into editable fields (type, number, dates, value, summary, payment schedule). Nothing counts until a person verifies it, which is why 33 documents show as waiting.",
          alt: "Documents tab with a drop area, a filter for verification status and a tender document opened as an editable form with a payment schedule.",
        },
        {
          src: "/projects/buildoffice-ai/finance.webp",
          label: "Finance",
          caption:
            "Finance: bills to pay and money to receive, with overdue items marked in red, and a separate cash book. Payment terms from verified documents become bills automatically, and a person marks each one as paid.",
          alt: "Finance tab listing unpaid bills with due dates, parties and amounts, several overdue ones marked in red, with Mark paid, Edit and Delete buttons.",
        },
        {
          src: "/projects/buildoffice-ai/projects.webp",
          label: "Projects",
          caption:
            "Projects: physical progress against plan and cost against progress for each project. This one is flagged Danger, 14 points behind plan with costs running ahead of progress, so a delay shows up early.",
          alt: "Project health card marked Danger with warnings of being 14 points behind plan, a progress chart, and a monthly table of plan, progress, budget and costs.",
        },
        {
          src: "/projects/buildoffice-ai/ask.webp",
          label: "Ask",
          caption:
            "Ask and command: question the whole office or a single agent, such as the treasurer or the archivist, and get answers drawn from that agent's own data.",
          alt: "Ask and Command tab with a row of agent buttons, an intro message and a text box with example questions about bills and contracts.",
        },
      ],
    },
  ],
  "Office Finance System": [
    {
      name: "Admin side",
      note: "All screenshots use test data.",
      shots: [
        {
          src: "/projects/office-finance/dashboard.webp",
          label: "Dashboard",
          caption:
            "Dashboard: total income, expenses, balance and a cash flow chart for the chosen month and year.",
          alt: "Finance dashboard with cards for total income, total expenses, period balance and number of transactions, above a cash flow chart.",
        },
        {
          src: "/projects/office-finance/approvals.webp",
          label: "Approvals",
          caption:
            "Approvals: transactions submitted by staff wait here until an admin approves or rejects them.",
          alt: "Transaction approval page listing pending income and expense entries, each with Approve and Reject buttons.",
        },
        {
          src: "/projects/office-finance/reports.webp",
          label: "Reports",
          caption:
            "Reports: filter transactions by month, date, type or keyword, then export to PDF or Excel.",
          alt: "Financial report page with date and type filters, summary cards and a table of transactions.",
        },
        {
          src: "/projects/office-finance/period-lock.webp",
          label: "Period lock",
          caption:
            "Period lock: closing a month stops any further changes to its transactions.",
          alt: "Period lock page with a form to lock a month and a list of locked periods, currently empty.",
        },
        {
          src: "/projects/office-finance/activity-log.webp",
          label: "Activity log",
          caption:
            "Activity log: sign-ins, approvals and voucher views are recorded with the user, time and IP address, and can be searched and filtered.",
          alt: "Activity log page with a search box and action filter above a table of recent events: logins, an approved expense and two voucher views, each with user, time and IP address.",
        },
      ],
    },
    {
      name: "Vouchers",
      note: "All screenshots use test data and a fictional company.",
      shots: [
        {
          src: "/projects/office-finance/voucher-pending.webp",
          label: "Pending",
          caption:
            "Voucher while waiting: a cash-out voucher with the company letterhead and the amount in words. A diagonal 'not yet approved' watermark keeps it from being used as proof.",
          alt: "Cash-out voucher with status Waiting for approval, payee, purpose, amount Rp 1,250,000 with the amount in words, signature boxes and a faint red watermark reading Belum disetujui.",
        },
        {
          src: "/projects/office-finance/voucher-approved.webp",
          label: "Approved",
          caption:
            "Voucher after approval: the watermark is gone, the status reads Approved, and the approver's name appears under the approval signature.",
          alt: "The same cash-out voucher with status Approved, no watermark, and the approver's name under the Approved by signature box.",
        },
      ],
    },
    {
      name: "Staff side",
      note: "All screenshots use test data.",
      shots: [
        {
          src: "/projects/office-finance/staff-income.webp",
          label: "Add income",
          caption:
            "Staff view: add income with category, department, payment method and a receipt photo or PDF. Staff entries wait for finance or admin approval.",
          alt: "Income page seen by a staff member, with a form for date, category, department, amount and receipt upload, a note that the entry awaits approval, and a list showing one pending entry.",
        },
        {
          src: "/projects/office-finance/staff-expenses.webp",
          label: "Add expense",
          caption:
            "Staff view: expenses are recorded the same way, and the list shows the staff member's own entries with their status, pending or approved.",
          alt: "Expense page seen by a staff member, with the same entry form above a list of two expenses, one pending and one approved, each with a print button.",
        },
      ],
    },
    {
      name: "Executive side",
      note: "All screenshots use test data.",
      shots: [
        {
          src: "/projects/office-finance/exec-dashboard.webp",
          label: "Dashboard",
          caption:
            "Executive view: the dashboard with totals and the cash flow chart. The menu has no approval or admin pages.",
          alt: "Dashboard seen by an executive account, with income, expense, balance and transaction cards above a cash flow chart.",
        },
        {
          src: "/projects/office-finance/exec-overview.webp",
          label: "Overview",
          caption:
            "Executive view, further down the dashboard: latest transactions, top expenses, and income and expenses by category.",
          alt: "Lower part of the dashboard with a list of latest transactions, the largest expenses, and bars for income and expenses by category.",
        },
        {
          src: "/projects/office-finance/exec-reports.webp",
          label: "Reports",
          caption:
            "Executive view: the financial report with filters, summary cards, subtotals and PDF or Excel export.",
          alt: "Financial report page with filters, summary cards for income, expenses and balance, and a detailed transaction table with subtotals.",
        },
        {
          src: "/projects/office-finance/exec-cashbook.webp",
          label: "Cash book",
          caption:
            "Cash book: a monthly ledger that starts from the opening balance and keeps a running balance, exportable to PDF or Excel.",
          alt: "Monthly cash book with opening balance, total in, total out and closing balance cards, above a ledger with a running balance column.",
        },
        {
          src: "/projects/office-finance/exec-budgets.webp",
          label: "Budgets",
          caption:
            "Budgets: each category's spending against its monthly budget, with the amount still left.",
          alt: "Budget page showing progress bars for two expense categories with the amount spent, the budget and the remaining balance.",
        },
      ],
    },
    {
      name: "Sign-in",
      note: "All screenshots use test data.",
      shots: [
        {
          src: "/projects/office-finance/login.webp",
          label: "Login",
          caption: "Login: each office user signs in with their own account.",
          alt: "Dark login screen with email and password fields for the FinanceApp office finance system.",
        },
        {
          src: "/projects/office-finance/two-step.webp",
          label: "Two-step check",
          caption:
            "Two-step check: a code from an authenticator app is required after the password.",
          alt: "Two-step verification screen asking for a six digit code from an authenticator app.",
        },
        {
          src: "/projects/office-finance/finance-two-step-required.webp",
          label: "2FA required",
          caption:
            "Mandatory two-factor: a finance account must set up an authenticator app before it can use the other pages.",
          alt: "Account security page with a warning that the finance role must use two-factor authentication, three setup steps and an Activate 2FA button.",
        },
      ],
    },
  ],
  "HerbalScan: Medicinal Leaf Identification Web App": [
    {
      name: "Screens",
      shots: [
        {
          src: "/projects/herbalscan/home.webp",
          label: "Home",
          caption:
            "Home: upload a leaf photo or capture one with the camera, then classify it with one click.",
          alt: "HerbalScan home page with Upload Image and Use Camera tabs, a drag and drop area for a leaf photo, and a classify button.",
        },
        {
          src: "/projects/herbalscan/result.webp",
          label: "Result",
          caption:
            "Result: the identified plant, how many of the 15 models voted for it, and what each architecture predicted.",
          alt: "Result for a kaffir lime leaf showing 11 of 15 votes, plus the prediction of each of the three model architectures.",
        },
        {
          src: "/projects/herbalscan/plant-info.webp",
          label: "Plant info",
          caption:
            "Plant information: Latin name, health benefits, active compounds, how to use it and precautions, below the vote distribution across all ten plants.",
          alt: "Vote distribution bars for ten medicinal plants above an information card with benefits, active compounds, how to use and precautions.",
        },
      ],
    },
  ],
  "Blockchain WFH Activity Monitoring System": [
    {
      name: "Screens",
      shots: [
        {
          src: "/projects/wfh-blockchain/employee.webp",
          label: "Employee view",
          caption:
            "Employee view: totals for activities, work hours, active employees and departments, above the recorded activities.",
          alt: "Dark dashboard titled WFH Activity Monitor with four summary cards and a table of recorded work-from-home activities.",
        },
        {
          src: "/projects/wfh-blockchain/admin.webp",
          label: "Admin view",
          caption:
            "Admin view: one summary card per employee and the full record list, marked read-only.",
          alt: "Admin dashboard with summary cards per employee and a table of blockchain records labelled read only.",
        },
        {
          src: "/projects/wfh-blockchain/system.webp",
          label: "System",
          caption:
            "System page: the REST API endpoints and a diagram of the PHP client, Node.js API and Hyperledger Fabric network.",
          alt: "Panels listing the REST API endpoints for activities and a text diagram of the PHP client, Node.js API and Hyperledger Fabric peers.",
        },
      ],
    },
  ],
  "FL Beauty: Sales & Purchase Information System": [
    {
      name: "Customer side",
      shots: [
        {
          src: "/projects/fl-beauty/home.webp",
          label: "Home",
          caption:
            "Home: the store introduction with brand and product counts, and quick links to the catalog and WhatsApp chat.",
          alt: "FL Beauty store home page with a pink hero, a Lihat Katalog button and a WhatsApp chat button.",
        },
        {
          src: "/projects/fl-beauty/catalog.webp",
          label: "Catalog",
          caption:
            "Catalog: 43 skincare products you can search and filter by category or brand.",
          alt: "Skincare catalog with search, category and brand filters above a grid of product cards with prices.",
        },
        {
          src: "/projects/fl-beauty/product-detail.webp",
          label: "Product",
          caption:
            "Product detail: photos, description, size options with price and stock, and add to cart.",
          alt: "Product page for a facial cleanser with an image gallery, size options, price, quantity and an add to cart button.",
        },
        {
          src: "/projects/fl-beauty/product-discount.webp",
          label: "Discount",
          caption:
            "Near-expiry discount: when the admin puts a discount on a batch, the size shows its old price crossed out, the new price and a percentage badge.",
          alt: "Product page for a moisturizer where the 30 gram size shows Rp 45,000 crossed out, Rp 36,000 and a minus 20 percent badge, next to a 100 gram size at full price.",
        },
        {
          src: "/projects/fl-beauty/cart.webp",
          label: "Cart",
          caption:
            "Cart: change quantities, choose which items to check out, and see the total.",
          alt: "Shopping cart with two products, quantity controls, and an order summary with the total and a checkout button.",
        },
      ],
    },
    {
      name: "Admin side",
      shots: [
        {
          src: "/projects/fl-beauty/admin-dashboard.webp",
          label: "Dashboard",
          caption:
            "Admin dashboard: active products, sales and purchase notes, pending items and suppliers at a glance.",
          alt: "Admin dashboard with cards for active products, sales notes, purchase notes, pending items and suppliers.",
        },
        {
          src: "/projects/fl-beauty/admin-products.webp",
          label: "Products",
          caption:
            "Manage products: add a product with images, category and brand, and see each product's batch and status.",
          alt: "Product management page with an add product form above a table of products with batch and status columns.",
        },
        {
          src: "/projects/fl-beauty/variants-batches.webp",
          label: "Batches",
          caption:
            "Variants and batches: stock comes from batches, each with an expiry date, a status (safe, expiring soon or expired) and an optional discount.",
          alt: "Page for managing the size variants of one product and its batches, listing two batches with quantity, expiry date, an expiry status badge and a discount field.",
        },
        {
          src: "/projects/fl-beauty/admin-sales-note.webp",
          label: "Sales note",
          caption:
            "Sales note: record an in-store or WhatsApp sale by picking products and quantities.",
          alt: "Sales note form with a choice of in-store visitor or WhatsApp order, a product search, and an items table with a total.",
        },
        {
          src: "/projects/fl-beauty/sales-notes.webp",
          label: "Sales notes",
          caption:
            "Sales notes: each note is pending until the admin marks it paid, and that is when stock is deducted from the batches. Customer names here are placeholders.",
          alt: "List of sales notes with number, customer, total, date and a status badge, where one pending note has Detail, Pay and Delete buttons and the rest are paid.",
        },
      ],
    },
  ],
};

// Public links per project, keyed by title. Add "code" (a GitHub repository) or "demo" (a live
// page or video) when it exists: the buttons appear on the project card by themselves.
export type ProjectLinks = { code?: string; demo?: string };
export const projectLinks: Readonly<Record<string, ProjectLinks>> = {
  "BuildOffice AI: Virtual Office for Contractors": {
    code: "https://github.com/bryanrumuy/BuildOffice-AI",
    demo: "/projects/buildoffice-ai/promo.mp4",
  },
  "Roast My Spending: AI Expense Tracker": {
    code: "https://github.com/bryanrumuy/roast-my-spending",
  },
  "Alter: AI Customer-Service Assistant": {
    code: "https://github.com/bryanrumuy/alter-ai-assistant",
  },
  "Blockchain WFH Activity Monitoring System": {
    code: "https://github.com/bryanrumuy/blockchain-wfh-monitoring",
  },
};

// Skills and deliverables per project, shown as chips under the goals.
export const projectStacks: Readonly<Record<string, readonly string[]>> = {
  "HanziLearn: Mandarin Tutoring Management App": [
    "React",
    "Vite",
    "Supabase",
    "PostgreSQL",
    "Row Level Security",
    "Edge Functions",
    "Web Push",
    "Progressive Web App",
    "Cloudflare Workers",
    "Automated Testing",
  ],
  "Alter: AI Customer-Service Assistant": [
    "Node.js",
    "OpenAI API",
    "Function Calling",
    "Prompt Engineering",
    "SQLite",
    "Telegram Bot API",
    "REST API",
    "LLM Evaluation",
    "Security Hardening",
    "Automated Testing",
  ],
  "BuildOffice AI: Virtual Office for Contractors": [
    "Node.js",
    "Express",
    "OpenAI API",
    "Anthropic API",
    "Prompt Engineering",
    "Multi-agent Design",
    "JavaScript",
    "Canvas 2.5D Rendering",
    "Word & Excel Generation",
    "Telegram Bot API",
    "i18n",
  ],
  "Roast My Spending: AI Expense Tracker": [
    "React",
    "Vite",
    "Zustand",
    "Recharts",
    "Supabase",
    "Edge Functions",
    "OpenAI API",
    "Prompt Engineering",
    "Progressive Web App",
  ],
  "Office Finance System": [
    "PHP",
    "Laravel",
    "MySQL",
    "MariaDB",
    "Bootstrap",
    "Alpine.js",
    "Chart.js",
    "Role-based Access Control",
    "Two-factor Authentication",
    "PDF & Excel Reporting",
    "Security Hardening",
    "Audit Logging",
    "Automated Testing & CI",
    "Backup & Recovery",
  ],
  "FL Beauty: Sales & Purchase Information System": [
    "PHP",
    "MySQL",
    "PDO",
    "JavaScript",
    "Bootstrap",
    "Wireframing",
    "BPMN",
  ],
  "HerbalScan: Medicinal Leaf Identification Web App": [
    "Python",
    "TensorFlow / Keras",
    "Flask",
    "JavaScript",
    "HTML / CSS",
  ],
  "Blockchain WFH Activity Monitoring System": [
    "Hyperledger Fabric",
    "Node.js",
    "PHP",
    "Blockchain",
    "REST API",
  ],
};
