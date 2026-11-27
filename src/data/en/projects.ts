import type { DiagramMedia, Project, ScreenshotMedia } from "../../types/content";

/**
 * PROYECTOS EN INGLÉS
 * Solo los textos: lo que no aparece aquí (orden, enlaces, tecnologías, imágenes) se toma de
 * src/data/projects.ts. `gallery` sigue el mismo orden que la galería en español; cada elemento
 * puede cambiar el texto y, si existe captura en inglés, también la imagen.
 */
export interface ProjectEn
  extends Partial<
    Pick<
      Project,
      | "shortTitle" | "title" | "client" | "country" | "statusNote" | "tagline" | "highlight" | "summary"
      | "role" | "problem" | "constraint" | "solution" | "decisions" | "facts"
    >
  > {
  cover?: Partial<ScreenshotMedia>;
  gallery?: (Partial<Omit<ScreenshotMedia, "type">> | Partial<Omit<DiagramMedia, "type">>)[];
}

const P = "/images/projects/";

export const projectsEn: Record<string, ProjectEn> = {
  "alertas-inventario": {
    shortTitle: "Inventory alerts",
    title: "Inventory alerts for a distributor",
    client: "Candy distributor",
    country: "Ecuador",
    tagline: "Orders that couldn't be fulfilled were being accepted because nobody knew stock was running out.",
    highlight:
      "Check from 07:00 to 21:30, not around the clock: nobody acts on an alert at 3 a.m., and this way the free plan is enough.",
    summary:
      "An independent service that reads the inventory of an external system, detects low or negative stock and alerts by Telegram, without touching the provider's system.",
    role: "Analysis, backend, web dashboard, deployment",
    problem: [
      "The company works with an inventory system developed by an external provider, and that system doesn't warn when a product is running out.",
      "Impossible orders were being accepted: a customer asked for 20 units and only 2 were left in the warehouse.",
      "The system's stock also drifted from the physical stock, because restocking wasn't always recorded.",
    ],
    constraint: [
      "No access to the system's code and no write permission on its database.",
      "Only a read API with a token, which returns JSON per product and per warehouse.",
      "An infrastructure budget as close to zero as possible.",
    ],
    solution: [
      "A separate service queries the API every 30 minutes during working hours, with retries and progressive back-off if the API fails.",
      "Only sellable stock counts: the API repeats each product in an expired-goods warehouse, which is always discarded.",
      "Each product is checked against its own threshold, the company's threshold or a general one, in that order.",
      "Alerts arrive through a Telegram bot, grouped in a single message and only when a product changes state.",
      "A web dashboard with login lets users adjust thresholds and review the history and the state of the system.",
    ],
    decisions: [
      {
        title: "Cron on GitHub Actions, not a server left running",
        body: "The critical check runs as a scheduled GitHub Actions task. It doesn't depend on a free server being awake at the right moment.",
      },
      {
        title: "From 07:00 to 21:30, not 24 hours",
        body: "Checking every 30 minutes all day would use up the month's free minutes. And nobody acts on a stock alert at 3 a.m.",
      },
      {
        title: "A weekly heartbeat",
        body: "GitHub disables a repository's cron jobs after 60 days without changes. A fixed message every Monday turns silence into a signal: if it doesn't arrive, something is off. If monitoring fails, it alerts too, and again when it recovers.",
      },
      {
        title: "Alert only when something changes",
        body: "A product that stays low isn't repeated every half hour. When alerts become noise, people stop reading them.",
      },
      {
        title: "Dashboard on the same domain as the API",
        body: "Moving it to another domain meant loosening the session cookie and losing CSRF protection, just to serve about 220 KB of static files that FastAPI could already serve.",
      },
      {
        title: "Direct database connection, no pooler",
        body: "Neon's pooler in transaction mode breaks the async driver's prepared statements. With one query every half hour, pooling added nothing.",
      },
    ],
    facts: [
      { label: "Frequency", value: "Every 30 min · 07:00-21:30" },
      { label: "Products monitored", value: "458" },
      { label: "Automated tests", value: "455" },
      { label: "Infrastructure cost", value: "0 · free plans" },
    ],
    cover: { alt: "\"Live inventory\" dashboard: products with negative stock, below minimum and in order (interface in Spanish)", url: "inventory dashboard" },
    gallery: [
      { alt: "Presentation video of the inventory alert system" },
      { alt: "Product sheet: negative stock, daily sales over the last 30 days and alert threshold" },
      { alt: "Products sold without stock, sorted by severity" },
      { alt: "Monitoring settings: frequency, Telegram alerts and thresholds, with no programming" },
      { alt: "Full catalogue with the state of each product" },
    ],
  },

  "sur-sport": {
    title: "Sur Sport, company website",
    client: "Wholesale distributor of New Era and '47 Brand",
    country: "Dominican Republic",
    tagline: "A wholesale distributor needed a website of its own, always online and with no server to maintain.",
    highlight: "Static on purpose: with no backend there is nothing to go down, update or pay for separately.",
    summary:
      "A static, bilingual company website for a wholesale distributor of New Era and '47 Brand, deployed on cPanel hosting with a .com.do domain.",
    role: "Design, development, domain and deployment",
    problem: [
      "The company needed its own website to present itself to wholesale clients and partners.",
      "It had to be always online and not depend on a backend or continuous technical maintenance.",
    ],
    solution: [
      "A single-page website with no backend, database or login: the result is a folder of files any hosting can serve.",
      "Spanish and English, with an ES | EN switch.",
      "All the content lives in files separate from the components, so texts and figures can be changed without touching code.",
      "Deployed on cPanel hosting (Namecheap) with a .com.do domain.",
    ],
    decisions: [
      { title: "Static on purpose", body: "A presentation website doesn't need a server. With no backend there is nothing to go down, update or pay for separately." },
      { title: "Content separate from code", body: "Texts, figures and links are in content files. Changing a phone number or a sentence doesn't require understanding React." },
      { title: "A base designed for reuse", body: "The structure was left ready for another brand in the same sector. The Inversiones VAR website was built on it." },
      { title: "Fonts served from the site itself", body: "No requests to third-party font services: loading is more predictable and depends on nobody else." },
    ],
    facts: [
      { label: "Languages", value: "Spanish · English" },
      { label: "Hosting", value: "cPanel · Namecheap" },
      { label: "Domain", value: "sursport.com.do" },
    ],
    cover: { light: P + "sur-sport/inicio-en.webp", alt: "Home page of the Sur Sport website: authentic '47 Brand and New Era at wholesale" },
    gallery: [
      { alt: "Presentation video of the Sur Sport website" },
      { alt: "Catalogue: the best-selling New Era and '47 Brand models" },
      { light: P + "sur-sport/contacto-en.webp", width: 2712, height: 1748, alt: "Contact section with company details and business form" },
      { alt: "Form to request a business relationship" },
      { alt: "The website on a phone" },
    ],
  },

  horario: {
    title: "Horario, time planner",
    client: "Own product",
    country: "Remote",
    tagline: "Fitting study, languages and exercise around work, without the app deciding for you.",
    highlight: "If the day isn't long enough, it says so and the user chooses what to cut. It never moves or deletes anything on its own.",
    summary:
      "A web app that places flexible activities in the free gaps around fixed commitments and sends a reminder before each one. If the day isn't long enough, it says so and lets the user choose what to cut.",
    role: "Product, backend, frontend, infrastructure",
    problem: [
      "Organising the day around work with several goals at once (study by topic, languages, exercise) means recalculating the plan by hand every week.",
      "A planner that moves or deletes activities on its own makes users stop trusting the plan.",
    ],
    solution: [
      "The user defines fixed blocks (work, classes) and flexible activities with the time they want to spend on them.",
      "Horario recommends which free gaps to place each flexible activity in.",
      "If what was requested doesn't fit in the day, it reports what is missing and why, and suggests options.",
      "Reminders of the next activity by Telegram or email.",
      "Weekly view, progress by category and history. Interface in Spanish and English, with light and dark mode.",
    ],
    decisions: [
      { title: "The user stays in control", body: "Horario never trims, moves or deletes anything by itself. When the day isn't long enough it shows the conflict, and the decision stays with the person making the plan." },
      { title: "A single process for reminders", body: "Reminders and the bot run in a single worker, so no alert is sent twice. The API, on the other hand, can scale horizontally." },
      { title: "No Redis", body: "Rate limits and sessions live in PostgreSQL. It is one less piece to deploy, pay for and watch." },
      { title: "Safe start in production", body: "The API refuses to start if secrets, SMTP or HTTPS are missing, and logs the reason. A misconfigured deployment fails loudly, not silently." },
      { title: "Continuous integration with the full stack", body: "Each push runs the tests against PostgreSQL, checks that migrations match the models, audits dependencies and starts the whole stack behind Caddy to verify it." },
    ],
    facts: [
      { label: "Vision", value: "Subscription product" },
      { label: "Languages", value: "Spanish · English" },
      { label: "Reminders", value: "Telegram · Email" },
    ],
    cover: {
      light: P + "horario/week-light-en.webp",
      dark: P + "horario/week-dark-en.webp",
      alt: "Horario's weekly view: fixed blocks, flexible activities and goals",
      url: "horario · week",
    },
    gallery: [
      { alt: "Presentation video of Horario" },
      { light: P + "horario/plan-en.webp", alt: "Day plan: Horario suggests where each activity fits and warns if not everything does" },
      {
        light: P + "horario/history-light-en.webp",
        dark: P + "horario/history-dark-en.webp",
        alt: "Progress: hours done, goals met and comparison with the previous week",
      },
      { light: P + "horario/phone-light-en.webp", dark: P + "horario/phone-dark-en.webp", alt: "Horario on a phone" },
    ],
  },

  "finanzas-personales": {
    shortTitle: "Personal finance",
    title: "Personal finance for variable income",
    client: "Own product",
    country: "Remote",
    statusNote: "In personal use",
    tagline: "The 50/30/20 method assumes a fixed salary. A freelancer earns a different amount every month.",
    highlight: "The rules live in a YAML file, not in the code, and leave a trace of which one was applied.",
    summary:
      "A budgeting app based on the 50/30/20 method and adapted to variable income, with a rules engine, goals, debts, several currencies and expense logging from Telegram.",
    role: "Product, backend, frontend, automation",
    problem: [
      "The 50/30/20 method starts from a fixed monthly income. With freelance income, a budget calculated at the start of the month stops being useful halfway through.",
      "Earning and spending in roubles, dollars and Colombian pesos makes it hard to know how much money there really is.",
    ],
    solution: [
      "There is no fixed budget: the suggestion for each block is calculated in real time from the income recorded in the month.",
      "A rule-based recommendation engine decides where to direct the 20%, with the emergency fund as a separate goal.",
      "Fixed and variable expenses, a comparative monthly history and an automatic monthly PDF report.",
      "A comparison of debt repayment strategies: snowball versus avalanche.",
      "Expense logging from Telegram with free-form phrases (\"spent 15000 on groceries\") through n8n.",
    ],
    decisions: [
      { title: "Rules in a file, not in the code", body: "Each rule has a priority, a condition and an action in YAML. It is validated at start-up and leaves a trace of which rule matched and which was applied." },
      { title: "Exchange rate frozen per transaction", body: "Each transaction stores the rate at the moment it was recorded. Updating a rate doesn't rewrite the history." },
      { title: "Money as decimal from end to end", body: "No floating-point numbers: Decimal in the backend and strings formatted with Intl in the frontend." },
      { title: "n8n only forwards", body: "All the bot's logic lives in the backend. n8n receives the message and returns the reply, so changing channel doesn't mean rewriting anything." },
      { title: "Nothing is saved without confirmation", body: "Whatever the bot can't interpret with certainty stays pending until it is confirmed or discarded from the chat, and the last transaction can always be undone." },
      { title: "An emergency fund that adjusts itself", body: "Its target is the average of fixed expenses multiplied by N months: it rises or falls with real expenses and is never considered finished." },
    ],
    facts: [
      { label: "Currencies", value: "RUB · USD · COP" },
      { label: "Data entry", value: "Web · Telegram" },
      { label: "Report", value: "Monthly PDF" },
    ],
    cover: { alt: "Monthly summary: available money, income, expenses and 50/30/20 split (interface in Spanish)", url: "finance · summary" },
    gallery: [
      { alt: "Presentation video of the finance app" },
      { alt: "Full monthly summary: 50/30/20 split, recommendation and latest transactions" },
      { alt: "Accounts in pesos, dollars and roubles, each with its balance and statement" },
      { alt: "The month's expenses classified by category and type" },
    ],
  },

  "inversiones-var": {
    title: "Inversiones VAR, company website",
    client: "Sale of original New Era products",
    country: "Dominican Republic",
    tagline: "A company in the same sector, another brand: the same technical base as Sur Sport, its own identity.",
    highlight: "Reuse the base, not the identity: everything the visitor sees as the brand changes.",
    summary:
      "A static company website for a seller of New Era products in the Dominican Republic, built on the Sur Sport base and with a contact form that works on the hosting itself.",
    role: "Development, content, deployment",
    problem: [
      "A second company in the same sector needed its own website.",
      "The same type of business and needs as Sur Sport, but with its own brand.",
    ],
    solution: [
      "The same structure as Sur Sport, with its own identity: red accent, photography and brand texts.",
      "A contact form processed on the cPanel hosting with PHP, with no external services and direct replies to the customer's email.",
      "Scripts that convert photos to the site's size and format and regenerate the favicon and the social image.",
      "A single command builds the package ready to upload to cPanel.",
    ],
    decisions: [
      { title: "Reuse the base, not the identity", body: "The structure, the deployment and the way of editing content are the same as in Sur Sport. What changes is everything the visitor sees as the brand." },
      { title: "A form with no third parties", body: "The hosting already runs PHP. A small script sends the messages by email and avoids depending on an external service with its limits and costs." },
      { title: "All the content in a single file", body: "Phone, texts, figures and form options are in one file, in the same order as the page." },
    ],
    cover: { alt: "Home page of the Inversiones VAR website: original New Era caps at wholesale (site in Spanish)" },
    gallery: [
      { alt: "Presentation video of Inversiones VAR" },
      { alt: "Catalogue by category: 59FIFTY, 9FORTY, 9FIFTY, apparel and accessories" },
      { alt: "Benefits for wholesale partners" },
      { alt: "Contact with form, phone and map" },
      { alt: "The website on a phone" },
    ],
  },

  doseli: {
    title: "Doseli, website and visual identity",
    client: "New Era and '47 Brand shop",
    country: "Dominican Republic",
    tagline: "A new shop with no brand yet: the logo had to exist before the website.",
    highlight: "Spanish and English are two real pages, so each language shows up separately in search engines.",
    summary:
      "Logo exploration and presentation website for a New Era and '47 Brand shop in the Dominican Republic. The site's palette comes straight from the logo.",
    role: "Logo exploration, design, development, domain",
    problem: [
      "A new shop needed a visual identity and a website at the same time.",
      "Without a defined logo, there was nowhere to take the site's colours or tone from.",
    ],
    solution: [
      "Logo exploration. The chosen concept is an italic \"D\" with a diagonal cut, in black (#0B0B0B) and lime (#C6F432).",
      "The site's palette derives from those two colours.",
      "A static website in Spanish (/) and English (/en/), as two real pages.",
      "A contact form with a honeypot field, origin check and a limit of submissions per visitor.",
      "An additional domain, doseli.com.do, registered with NIC.do and configured in cPanel.",
    ],
    decisions: [
      { title: "One language, one page", body: "Spanish and English are two real pages rather than a text swap in the browser, so each language shows up separately in search engines." },
      { title: "Claims that depend on the client", body: "Texts such as \"100% original\" are behind a switch and only appear when the client confirms them. The site doesn't promise what nobody has verified." },
      { title: "Anti-spam without a captcha", body: "A honeypot field, origin check and a maximum of five submissions per hour per visitor. The form stores no messages on the server." },
    ],
    facts: [
      { label: "Logo colours", value: "#0B0B0B · #C6F432" },
      { label: "Languages", value: "Spanish · English" },
    ],
    cover: { light: P + "doseli/inicio-en.webp", alt: "Home page of the Doseli website: \"Crown your block\" next to the logo's D" },
    gallery: [
      { alt: "Presentation video of the Doseli website" },
      { alt: "\"La gorra manda\" section: who they are, in two paragraphs and two figures" },
      { alt: "Collections: each silhouette with its description and direct enquiry" },
      { alt: "The two brands: '47 Brand and New Era" },
      { alt: "Interactive size finder" },
      { alt: "Contact with call, email, address and opening hours" },
      { alt: "The website on a phone" },
    ],
  },
};
