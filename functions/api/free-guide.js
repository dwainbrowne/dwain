// site/free-guides.ts
var a = (href, text) => `<a href="${href}">${text}</a>`;
var FREE_GUIDES = [
  {
    key: "us-company",
    file: "start-a-us-company-7f3k9q",
    number: "01",
    title: "Start a U.S. company",
    goal: "Start a U.S. company",
    summary: "Choose a structure and a state, check the name, file on the official state portal, get your EIN, and know what comes after filing. Includes what changes for non-U.S. founders.",
    outcome: "A U.S. company filed with the state, an EIN from the IRS, and a dated list of what you owe the state and the IRS for the next 12 months.",
    forWho: "First-time founders, in the U.S. or outside it, who want to set up one simple company and keep it in good standing. Trades and service businesses included.",
    time: "Plan for 1 to 3 weeks. Most of it is waiting on the state and the IRS.",
    steps: [
      {
        title: "Decide if you need a company yet",
        body: [
          "If you're testing an idea with your first few customers, you may not need a company on day one. A company matters when you take money from customers regularly, sign contracts, hire, or want to keep business debts separate from your personal life.",
          "If you're a plumber, cleaner or contractor already getting paid, you likely do need one, and you may also need a trade license from your city or state. A company and a license are separate things."
        ]
      },
      {
        title: "Choose a structure",
        body: [
          `Most first companies are an LLC or a corporation. Read the SBA's comparison first: ${a("https://www.sba.gov/counseling/launch-your-business/#business-structure", "sba.gov: choose a business structure")}.`
        ],
        list: [
          "LLC: simple to run, few formalities, flexible taxes. A good default for a service business or a one-person software business.",
          "C corporation: the usual choice if you plan to raise money from investors or give employees stock options.",
          `Taxes: by default a single-member LLC is "disregarded" and a multi-member LLC is taxed as a partnership. Form 8832 can change that. See ${a("https://www.irs.gov/businesses/small-businesses-self-employed/limited-liability-company-llc", "irs.gov: LLC")}.`,
          "This choice has tax consequences. Ask a tax professional before you file if you're unsure."
        ]
      },
      {
        title: "Choose a state",
        body: [
          "The simplest rule: form in the state where you live and work. If you form somewhere else and do business in your home state, you usually also register there as a foreign company and pay both states.",
          "Founders outside the U.S. often pick Delaware or Wyoming. Check the yearly cost before you choose, because it repeats every year:"
        ],
        list: [
          `Delaware LLC: $400 annual tax, due on or before June 1. No annual report. ${a("https://corp.delaware.gov/alt-entitytaxinstructions/", "corp.delaware.gov: annual tax")}`,
          `Wyoming LLC: annual report license tax of $60 or two tenths of one mill on the dollar of assets in Wyoming, whichever is greater. ${a("https://sos.wyo.gov/Business/docs/BusinessFees.pdf", "sos.wyo.gov: fee schedule")}`,
          `California LLC: $800 annual tax, plus an extra fee once income passes $250,000. ${a("https://www.ftb.ca.gov/file/business/types/limited-liability-company/index.html", "ftb.ca.gov: LLC")}`,
          "Fees change. Read the state's own fee page the week you file."
        ]
      },
      {
        title: "Check the name",
        body: ["Do three checks before you fall in love with a name:"],
        list: [
          `The state's business name search, on the state's own filing site. Find your state's office with the ${a("https://www.sba.gov/counseling/launch-your-business/state-registration-lookup/", "SBA state registration lookup")}.`,
          `The federal trademark database: ${a("https://tmsearch.uspto.gov/", "tmsearch.uspto.gov")}. A name the state accepts can still infringe someone's trademark.`,
          "The domain name and the social handles you want."
        ]
      },
      {
        title: "Line up a registered agent",
        body: [
          `Every state requires a registered agent with a physical street address in that state to receive legal papers. Delaware says so here: ${a("https://corp.delaware.gov/howtoform/", "corp.delaware.gov: how to form")}. If you live in the state you can usually be your own agent. If you don't, you pay a registered agent service, usually yearly.`
        ]
      },
      {
        title: "File on the official state portal",
        body: [
          "Go to the Secretary of State or Division of Corporations site for your state (use the SBA lookup above, not a search ad). File the Articles of Organization (LLC) or Certificate of Incorporation (corporation) and pay the state fee.",
          "Formation services and lawyers can file for you for a fee. That's fine if you want the help. Nothing they file is something you can't file yourself on the state site. I used a paid service for my own U.S. companies from Canada; I wrote about it here: " + a("/blog/non-u-s-entrepreneurs-can-start", "running U.S. companies from Canada") + ".",
          "Save the filed document and the confirmation. You need them for the bank and the IRS."
        ]
      },
      {
        title: "Get your EIN (it's free)",
        body: [
          `An EIN is your company's federal tax number. The IRS never charges for it, and the SBA warns not to use websites that charge a fee. Start at ${a("https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number", "irs.gov: get an EIN")}.`
        ],
        list: [
          "Online, if the company was formed in the U.S., its principal place of business is in the U.S. or a U.S. territory, and the responsible person has an SSN or ITIN. The online tool has hours (Eastern time): Monday to Friday 6 a.m. to 1 a.m., Saturday 6 a.m. to 9 p.m., Sunday 6 p.m. to midnight.",
          `No SSN or ITIN, or principal place of business outside the U.S.: fill in ${a("https://www.irs.gov/forms-pubs/about-form-ss-4", "Form SS-4")}. The SS-4 instructions tell international applicants to write "foreign" or N/A on line 7b, and list three ways to send it: phone 267-941-1099 (not toll free, Monday to Friday 6 a.m. to 11 p.m. Eastern), fax 304-707-9471 from outside the U.S., or mail. ${a("https://www.irs.gov/instructions/iss4", "irs.gov: SS-4 instructions")}`
        ]
      },
      {
        title: "Open a business bank account",
        body: [
          "Take the filed formation document, your EIN letter and your ID to the bank. Keep every business dollar in this account. Mixing personal and business money is the fastest way to lose the protection the company gives you and to make tax time painful.",
          "Requirements for non-U.S. founders vary a lot by bank. Some need you in person. Ask the bank what it needs before you visit."
        ]
      },
      {
        title: "Put the after-filing dates in your calendar",
        body: ["Filing is the start, not the end. Write down, with dates:"],
        list: [
          "Your state's annual report or annual tax and its due date.",
          "Your registered agent renewal.",
          "Federal tax returns for your structure. Ask a tax professional which forms apply to you.",
          `Beneficial ownership (BOI) reports: FinCEN's final rule of August 2026 exempts companies formed in the U.S. Companies formed outside the U.S. and registered to do business in a state still report. Check the current rule at ${a("https://www.fincen.gov/boi", "fincen.gov/boi")}.`,
          "Local business licenses, sales tax registration and trade licenses, which depend on your city, state and type of work."
        ]
      },
      {
        title: "If you're not a U.S. person, read this twice",
        body: ["These are the items that catch non-U.S. founders. Talk to a tax professional who works with foreign owners before you file."],
        list: [
          `Form 5472: a U.S. single-member LLC owned by a non-U.S. person is treated as a corporation for this form and must file it with a pro forma Form 1120 each year. The penalty for not filing is $25,000, plus more if it continues after IRS notice. ${a("https://www.irs.gov/instructions/i5472", "irs.gov: Form 5472 instructions")}`,
          `ITIN: if you need a U.S. tax number as a person and can't get an SSN, you apply on Form W-7. ${a("https://www.irs.gov/individuals/individual-taxpayer-identification-number", "irs.gov: ITIN")}`,
          "Your home country taxes you too. A U.S. company doesn't remove your local tax obligations. Get advice in your own country.",
          "Visas: owning a U.S. company does not give you the right to work in the U.S."
        ]
      }
    ],
    checklist: [
      "I know why I need a company now",
      "I picked LLC or corporation and know how it's taxed",
      "I picked a state and wrote down its yearly cost",
      "The name passed the state search, the USPTO search and the domain check",
      "I have a registered agent in the formation state",
      "I filed on the official state site and saved the filed document",
      "I have my EIN letter (free, from the IRS)",
      "I opened a business bank account",
      "Annual report, agent renewal and tax dates are in my calendar",
      "Non-U.S. founders: I asked a tax professional about Form 5472, BOI and my home country"
    ],
    templates: [
      {
        kind: "fill",
        title: "Company setup sheet",
        intro: "Fill this in as you go and keep it with your formation documents.",
        lines: [
          ["Company legal name", ""],
          ["Structure (LLC or corporation)", ""],
          ["State of formation", ""],
          ["Filing date and file number", ""],
          ["Registered agent and renewal date", ""],
          ["EIN and date issued", ""],
          ["Bank and account opened on", ""],
          ["State annual report or tax due date", ""],
          ["Federal tax forms I file (from my tax professional)", ""],
          ["Local licenses needed", ""],
          ["My tax professional", ""]
        ]
      }
    ],
    examples: [
      { title: "A cleaning business in Ohio", text: "The owner lives and works in Ohio, so she forms an Ohio LLC, is her own registered agent, gets the EIN online the same day, and checks her city for a business license. One state, one set of fees." },
      { title: "A software founder in the Caribbean", text: "He has no SSN or ITIN and sells to U.S. customers online. He forms a single-member LLC, gets the EIN with Form SS-4 by fax, and books a tax professional before the first year ends because of Form 5472." }
    ],
    nextAction: "Open the SBA state registration lookup, find your state's filing office, and run the name search on your top name today.",
    freeLinks: [
      ["Running U.S. companies from Canada (my story)", "/blog/non-u-s-entrepreneurs-can-start"],
      ["SBA: launch your business", "https://www.sba.gov/counseling/launch-your-business/"]
    ],
    sources: [
      ["SBA: business structure, registration and tax IDs", "https://www.sba.gov/counseling/launch-your-business/"],
      ["SBA: state registration lookup", "https://www.sba.gov/counseling/launch-your-business/state-registration-lookup/"],
      ["IRS: get an EIN", "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number"],
      ["IRS: Form SS-4 instructions", "https://www.irs.gov/instructions/iss4"],
      ["IRS: ITIN", "https://www.irs.gov/individuals/individual-taxpayer-identification-number"],
      ["IRS: LLC tax classification", "https://www.irs.gov/businesses/small-businesses-self-employed/limited-liability-company-llc"],
      ["IRS: Form 5472 instructions", "https://www.irs.gov/instructions/i5472"],
      ["FinCEN: beneficial ownership information", "https://www.fincen.gov/boi"],
      ["USPTO: trademark search", "https://tmsearch.uspto.gov/"],
      ["Delaware Division of Corporations", "https://corp.delaware.gov/"],
      ["Wyoming Secretary of State: business", "https://sos.wyo.gov/Business/Default.aspx"],
      ["California FTB: LLC", "https://www.ftb.ca.gov/file/business/types/limited-liability-company/index.html"]
    ],
    disclaimer: "This guide is general information, not legal or tax advice, and it makes no promise about your outcome. Rules, fees and deadlines change and vary by state and by your situation. Check the official sources linked here and talk to a qualified lawyer or tax professional before you act."
  },
  {
    key: "first-app",
    file: "build-your-first-app-2m8x4d",
    number: "02",
    title: "Build your first app",
    goal: "Build your first app",
    summary: "Pick one problem, follow the free Cloudflare lessons in order, build a tiny first version, put it on the internet and get feedback from real people.",
    outcome: "A tiny working app on a real web address, used by at least three people who have the problem, and a written list of what to fix next.",
    forWho: "Anyone starting from zero: no coding background needed. You'll use AI to help write the code, and you'll learn enough to understand what it wrote.",
    time: "Two to four weekends for the lessons and version one.",
    steps: [
      {
        title: "Pick one problem for one person",
        body: [
          "Not an app idea. A problem. Pick one person you can talk to this week and one task that annoys them. The smaller, the better.",
          "Fill in this sentence: When [person] needs to [task], they currently [workaround], which costs them [time or money]. My app lets them [one action]."
        ]
      },
      {
        title: "Cut it down to one screen",
        body: ["Version one does one thing. Write down what's in and what's out."],
        list: [
          "In: one screen, one action, one thing saved.",
          "Out for now: logins, payments, settings, an admin panel, a mobile app, dark mode.",
          "If you can't explain version one in two sentences, cut more."
        ]
      },
      {
        title: "Follow the free lessons in order",
        body: [
          `Start my free Cloudflare course: ${a("/free-course", "dwain.me/free-course")}. Watch the lessons in the order the page lists them and build along. Don't skip the foundations; they're why your app will work when people use it.`
        ],
        list: [
          `If terms like DNS, server or request are new: ${a("/blog/cloudflare-tutorial-how-the-internet-actually-works", "how the internet actually works")}.`,
          "Foundations 101 (the prerequisite): how a web request flows, SSR vs SPA, databases, stateful vs stateless.",
          "Essentials 101: from zero to your first SaaS."
        ]
      },
      {
        title: "Set up free accounts",
        body: ["You don't need to buy anything to build version one."],
        list: [
          `A free Cloudflare account: ${a("https://dash.cloudflare.com/sign-up", "dash.cloudflare.com/sign-up")}.`,
          `A free GitHub account to keep your code safe: ${a("https://github.com/signup", "github.com/signup")}.`,
          "An AI assistant you already have access to, to write and explain code."
        ]
      },
      {
        title: "Build version one with AI, and read what it writes",
        body: [
          "Give the AI the sentence from step 1, the cut list from step 2, and ask for the smallest Cloudflare Worker that does it. Then ask it to explain every file in plain language. If you can't explain a file, you don't own it yet.",
          "Work in small steps: one change, run it, check it, save it to GitHub. When something breaks, paste the exact error back to the AI."
        ]
      },
      {
        title: "Put it on the internet",
        body: [
          `Deploy to Cloudflare so it has a real address. Cloudflare's own walkthrough: ${a("https://developers.cloudflare.com/workers/get-started/guide/", "Workers: get started")}. Open the address on your phone. If it works there, it's live.`
        ]
      },
      {
        title: "Get feedback from three real people",
        body: ["Send the link to three people who have the problem. Better: sit with them while they use it and keep quiet."],
        list: [
          "Ask: what were you trying to do? Where did you get stuck? Would you use this next week?",
          "Write down what they did, not what they said they'd do.",
          "Ask one last question: what would make this worth paying for?"
        ]
      },
      {
        title: "Decide the next change",
        body: ["Pick the one thing that stopped people most, fix only that, and send it back to the same three people. Repeat weekly. That loop is the whole job."]
      }
    ],
    checklist: [
      "I wrote the one-problem sentence",
      "I wrote what's in and out of version one",
      "I watched the free course lessons in order",
      "I have free Cloudflare and GitHub accounts",
      "Version one runs on a real web address",
      "I can explain every file in plain language",
      "Three people with the problem used it",
      "I wrote down the next single change"
    ],
    templates: [
      {
        kind: "fill",
        title: "One-page app brief",
        intro: "Fill this in before you write any code. Paste it into your AI assistant as the first message.",
        lines: [
          ["The person", ""],
          ["The task that annoys them", ""],
          ["What they do today instead", ""],
          ["What it costs them (time or money)", ""],
          ["The one action my app does", ""],
          ["What's saved, and where", ""],
          ["Out of version one", ""],
          ["The three people who will try it", ""]
        ]
      },
      {
        kind: "table",
        title: "Feedback log",
        intro: "One row per person per session.",
        columns: ["Date", "Person", "What they tried to do", "Where they got stuck", "Would they use it next week?", "Change to make"],
        rows: [],
        blankRows: 5
      }
    ],
    examples: [
      { title: "Job photo report for a pressure washing business", text: "One screen: pick the customer, add before and after photos, press send. The owner used to text photos one by one. Version one saved them with the job and made one shareable link." },
      { title: "Quote follow-up list for a plumber", text: "One list of quotes sent in the last 14 days with no answer, each with a call button. No login, no payments. The plumber used it every Monday morning." }
    ],
    nextAction: "Write your one-problem sentence, then watch the first lesson of the free course today.",
    freeLinks: [
      ["Cloudflare Free Course", "/free-course"],
      ["Live builds and videos", "/live"],
      ["YouTube: @dwainbrowne", "https://www.youtube.com/@dwainbrowne"]
    ]
  },
  {
    key: "first-sale",
    file: "first-lead-first-sale-5r1w6h",
    number: "03",
    title: "Find your first lead and close your first sale",
    goal: "Find my first lead and close my first sale",
    summary: "Pick a customer type, build and qualify a short list, send a first message that gets answered, run a discovery call, make a simple offer and follow up. Tracker and sample scripts included.",
    outcome: "Thirty qualified prospects in a tracker, thirty first messages sent, discovery calls booked, and at least one simple offer in front of a buyer.",
    forWho: "New founders, freelancers and trades or service businesses that need the first paying customer, or the next one, without ads.",
    time: "Two weeks of one to two hours a day.",
    steps: [
      {
        title: "Pick one customer type",
        body: [
          `"Small businesses" is not a customer type. "Property managers in my city with 20 to 200 units" is. Write one sentence: I help [type of customer] who [have this problem] to [result].`
        ],
        list: ["They have the problem now.", "They can pay for a fix.", "You can reach them this week."]
      },
      {
        title: "Build a list of 30",
        body: ["Thirty names is enough to learn. Put each one in the tracker as you find it."],
        list: [
          "Google Maps: search the type of business plus your city, and note the phone and website.",
          "Industry associations and your Chamber of Commerce member directory.",
          "LinkedIn: search by job title and city.",
          "Your own phone contacts and past customers. Warm names first."
        ]
      },
      {
        title: "Qualify before you write",
        body: ["Mark each name yes or no on four questions. Write to the yeses first."],
        list: [
          "Do they likely have the problem?",
          "Can I find the person who decides?",
          "Can they afford a fix?",
          "Is there a reason to act soon (season, growth, a complaint, a new rule)?"
        ]
      },
      {
        title: "Send a short first message",
        body: [
          "Short, specific, about them, one question at the end. No attachments, no price, no essay. Use the scripts in this guide and change the words to sound like you. Send ten a day."
        ]
      },
      {
        title: "Run a 20-minute discovery call",
        body: ["Your job on this call is to listen. Talk less than a third of the time."],
        list: [
          "What's happening now? Walk me through the last time it went wrong.",
          "What does that cost you in time, money or customers?",
          "What have you tried? Why didn't it stick?",
          "If this were fixed, what would be different next month?",
          "Who else decides, and how do you usually buy something like this?"
        ]
      },
      {
        title: "Make a simple offer",
        body: [
          "Within a day of the call, send one page: their problem in their words, what you'll do, what they get, by when, the price, and the next step. One option, or three at most. A small paid first project is easier to say yes to than a big contract.",
          "Then ask plainly: does this work for you?"
        ]
      },
      {
        title: "Follow up until you get an answer",
        body: ["Most sales come after the first follow-up. A clear no is a good result; it frees you to move on."],
        list: ["Day 2: a short nudge.", "Day 5: add something useful (a tip, an example).", "Day 10: ask if it's still a priority.", "Day 20: a polite close-the-loop message."]
      },
      {
        title: "After the yes",
        body: ["Deliver what you promised, on time. Then ask for two things: a referral to one person like them, and, if they're happy, a short review in their own words."]
      }
    ],
    checklist: [
      "I wrote my one-sentence customer type",
      "I have 30 names in the tracker",
      "Each name is qualified yes or no",
      "I sent 10 first messages a day until all 30 went out",
      "I booked discovery calls and used the five questions",
      "I sent a one-page offer within a day of each call",
      "Every open conversation has a next follow-up date",
      "After a yes, I asked for a referral"
    ],
    templates: [
      {
        kind: "table",
        title: "Lead tracker",
        intro: "One row per prospect. The CSV version opens in Excel or Google Sheets.",
        columns: ["Name", "Company", "Where I found them", "Qualified (Y/N)", "First message date", "Reply", "Call date", "Offer sent", "Next follow-up", "Status"],
        rows: [["Sam (example)", "Northside Property Mgmt", "Google Maps", "Y", "Dec 8", "Yes", "Dec 10", "Dec 11", "Dec 13", "Offer out"]],
        blankRows: 6
      },
      {
        kind: "scripts",
        title: "Sample scripts",
        intro: "Change the words so they sound like you. Keep them short.",
        scripts: [
          { label: "First message (email or DM)", text: ["Hi Sam, I help property managers in Brampton get small repairs done within 48 hours of a tenant request.", "Most managers I talk to lose a weekend a month chasing trades. Is that true for you, or have you got it handled?"] },
          { label: "Phone opener", text: ["Hi Sam, it's [your name]. I'll be quick. I help property managers get small repairs done within two days. Is chasing trades a headache for you right now, or not really?"] },
          { label: "Voicemail", text: ["Hi Sam, [your name] here. I help property managers get small repairs done within two days. I'll send you a short message so you have my number. No need to call back unless it's useful."] },
          { label: "Follow-up, day 5", text: ["Hi Sam, one idea that helps most managers I speak with: keep one shared list of open repairs with the date the tenant asked. It shows you what's late at a glance. Happy to share how I'd set it up if you're interested."] },
          { label: "Offer email", text: ["Thanks for the call. You said repairs wait a week on average and two tenants complained last month.", "Here's what I'd do: handle every small repair request for your 40 units for one month, with each one done or scheduled within 48 hours.", "Price: [your price] for the month. Start date: Monday.", "Does this work for you?"] },
          { label: "Close the loop, day 20", text: ["Hi Sam, I haven't heard back, so I'll assume the timing isn't right. If repairs become a headache again, my number is below. All the best."] }
        ]
      }
    ],
    examples: [
      { title: "A handyman finding property managers", text: "He searched property management companies on Google Maps, called 30 of them, booked six short calls, and sold a one-month trial for small repairs to one manager with 40 units." },
      { title: "A bookkeeper finding HVAC contractors", text: "She picked HVAC companies with 5 to 20 staff, sent ten short messages a day, and opened with one question about invoices waiting to go out. Her first offer was a fixed-price cleanup of three months of books." }
    ],
    nextAction: "Write your one-sentence customer type, then put the first 10 names in the tracker today.",
    freeLinks: [
      ["Live builds and videos", "/live"],
      ["YouTube: @dwainbrowne", "https://www.youtube.com/@dwainbrowne"]
    ],
    disclaimer: "Names, prices and results in the examples are for illustration. Your results depend on your market and your effort. Follow the rules for calling and messaging in your country, and stop contacting anyone who asks you to.",
    extras: [{ label: "lead tracker (CSV)", file: "lead-tracker-5r1w6h.csv" }]
  },
  {
    key: "scale-business",
    file: "scale-your-business-9c2v7n",
    number: "04",
    title: "Scale your business",
    goal: "Scale my business",
    summary: "What to measure first, what to write down, what to hand off and where to automate, without letting service quality slip.",
    outcome: "A weekly scorecard you actually fill in, your five most repeated tasks written down, one task handed off, and one automation running with a quality check on it.",
    forWho: "Owners who already have customers and are doing too much of the work themselves. Written with trades and service businesses in mind.",
    time: "Four to six weeks, one step at a time.",
    steps: [
      {
        title: "Measure first, in one weekly scorecard",
        body: ["You can't fix what you don't see. Pick 6 to 8 numbers and fill them in every Monday for last week. Rough numbers are fine at first."],
        list: [
          "New leads, and how many became quotes.",
          "Quotes sent, and how many were won.",
          "Jobs completed.",
          "Average job value.",
          "Days from job done to invoice sent, and from invoice to cash in.",
          "Callbacks or redo jobs (your quality number).",
          "Complaints and new reviews.",
          "Your own hours worked."
        ]
      },
      {
        title: "Find where work waits",
        body: [
          "Take your last 20 jobs and write the date of each stage: lead, quote, job booked, job done, invoice sent, paid. The biggest gap is your bottleneck. Fix that before anything else."
        ]
      },
      {
        title: "Write down the five tasks you repeat most",
        body: [
          "Record yourself doing a task on your phone while you explain it out loud. Have AI turn the recording into numbered steps. Then edit it with the template in this guide: trigger, steps, what done looks like, and common mistakes.",
          "Test it: someone else follows it while you watch and say nothing. Every question they ask is a missing line."
        ]
      },
      {
        title: "Sort your work into four lists",
        body: ["List everything you did last week, then put each item in one bucket:"],
        list: ["Only I can do this (for now).", "I do it, but someone else could with a written process.", "Someone else should do it now.", "Software should do it."]
      },
      {
        title: "Hand off one task properly",
        body: ["Pick one task from the third list."],
        list: [
          "Give them the written process and the quality standard.",
          "Watch them do it once.",
          "Check every one for two weeks.",
          "Then spot-check one in five. Keep the quality number on the scorecard."
        ]
      },
      {
        title: "Automate only what's written down and stable",
        body: ["Automating a messy process just makes the mess faster. Good first candidates in a service business:"],
        list: [
          "Appointment reminders the day before.",
          "Quote follow-up two and five days after sending.",
          "Invoice reminders when a payment is late.",
          "A review request after a job is marked done.",
          "A web form that creates the job instead of you retyping it."
        ]
      },
      {
        title: "Protect service quality",
        body: ["For anything a customer sees, keep a person checking it until it has run clean for a month. Watch callbacks, complaints and response time every week. Every automation needs an owner and an off switch."]
      },
      {
        title: "Review every week in 30 minutes",
        body: ["Same time every week: scorecard (10 minutes), the bottleneck (10 minutes), one decision and one owner (10 minutes). Write the decision down."]
      }
    ],
    checklist: [
      "My scorecard has 6 to 8 numbers and last week is filled in",
      "I dated the stages of my last 20 jobs and found the biggest wait",
      "My five most repeated tasks are written down",
      "Someone else followed one process and I fixed the gaps",
      "I sorted last week's work into the four lists",
      "One task is handed off with a quality check",
      "One automation is running, with an owner and an off switch",
      "The weekly 30-minute review is in my calendar"
    ],
    templates: [
      {
        kind: "table",
        title: "Weekly scorecard",
        intro: "One column per week. Fill it in every Monday.",
        columns: ["Number", "Target", "Week 1", "Week 2", "Week 3", "Week 4"],
        rows: [["New leads", "", "", "", "", ""], ["Quotes sent / won", "", "", "", "", ""], ["Jobs completed", "", "", "", "", ""], ["Average job value", "", "", "", "", ""], ["Days job done to invoice", "", "", "", "", ""], ["Days invoice to paid", "", "", "", "", ""], ["Callbacks or redo jobs", "", "", "", "", ""], ["My hours worked", "", "", "", "", ""]]
      },
      {
        kind: "fill",
        title: "Process template",
        intro: "One page per task.",
        lines: [
          ["Task name", ""],
          ["Trigger (what starts it)", ""],
          ["Who does it", ""],
          ["Steps (numbered)", ""],
          ["What done looks like", ""],
          ["Common mistakes", ""],
          ["Tools and logins needed", ""],
          ["Who checks it, and how often", ""]
        ]
      }
    ],
    examples: [
      { title: "An HVAC company that billed late", text: "The scorecard showed 9 days from job done to invoice sent. The owner wrote the invoicing steps down, gave them to the office manager, and checked every invoice for two weeks. The gap went down to one or two days." },
      { title: "A cleaning company with callbacks", text: "Callbacks were the quality number. They wrote a room-by-room checklist with photo proof and only then automated the review request after each clean." }
    ],
    nextAction: "Fill in last week's scorecard today, even with rough numbers.",
    freeLinks: [
      ["Live builds and videos", "/live"],
      ["YouTube: @dwainbrowne", "https://www.youtube.com/@dwainbrowne"]
    ],
    disclaimer: "The examples are for illustration. Your results depend on your business and the work you put in."
  },
  {
    key: "scale-app",
    file: "scale-your-app-4t6p8z",
    number: "05",
    title: "Scale your app",
    goal: "Scale my app",
    summary: "Measure latency, errors and cost per task, find the real bottleneck, then fix it with caching, a queue or better routing. A starter checklist, not a shopping list.",
    outcome: "A baseline for your app's main task (p95 latency, error rate, cost per task), the one bottleneck named, one fix shipped, and a before and after you can show.",
    forWho: "Founders and developers with an app people use, where things are getting slow, flaky or expensive.",
    time: "One week to measure, one to fix and compare.",
    steps: [
      {
        title: "Name the task you're scaling",
        body: ["Pick the one thing users do that matters most, like generate a quote, send a job report, or score a lead. You'll measure everything per task, not per server."]
      },
      {
        title: "Measure latency",
        body: [
          `Log the start and end of the task and the steps inside it. Look at p50 (a normal request) and p95 (the slow ones your users complain about). Averages hide the pain. On Cloudflare, turn on Workers logs and observability: ${a("https://developers.cloudflare.com/workers/observability/", "Workers observability")}.`
        ]
      },
      {
        title: "Measure errors",
        body: ["Count failed tasks out of total tasks, per day. Then group the failures by cause: your bug, bad input, a timeout, or a service you call. The biggest group goes first."]
      },
      {
        title: "Measure cost per task",
        body: ["Add up last month's bills for everything the task touches (hosting, database, storage, AI tokens, third-party APIs) and divide by the number of tasks. If one task costs more than you charge for it, that's your bottleneck, whatever the latency says."]
      },
      {
        title: "Trace one slow request end to end",
        body: ["Take one slow request and write down where the time went: database, an external API, an AI call, a big file, or waiting on something that could happen later. Fix the biggest number. Don't guess; measure."]
      },
      {
        title: "Match the fix to the bottleneck",
        body: ["Three fixes cover most cases. Use the one that matches what you measured."],
        list: [
          `The same data is read over and over: cache it, with a clear expiry and a rule for when it must refresh. My walkthrough: ${a("/blog/cut-your-database-costs-with-cloudflare-kv", "cut your database costs with Cloudflare KV")}.`,
          `The user waits for work they don't need to watch (emails, PDFs, imports, AI summaries): put it on a queue, answer right away, and show its status. Make each job safe to retry. My walkthrough: ${a("/blog/cloudflare-tutorial-when-your-app-needs-a-background-job", "when your app needs a background job")}.`,
          "Expensive or slow calls go to the wrong place: route better. Send simple requests to a cheaper path (a cached answer, a smaller AI model), keep data near the code that reads it, and batch many small calls into one.",
          "Database first aid: add an index for the slow query, select only the columns you need, page long lists, and don't run one query per row."
        ]
      },
      {
        title: "Ship one change and compare",
        body: ["Change one thing, measure for a few days, and compare to your baseline. If it's not better, roll it back. Two changes at once means you won't know which one worked."]
      },
      {
        title: "Set guardrails",
        body: ["Alert on error rate and p95 for your main task. Set a spending alert with every provider that bills you by usage. Test with more traffic than you expect before a launch or a big customer goes live."]
      }
    ],
    checklist: [
      "I named the one task I'm scaling",
      "I have p50 and p95 latency for it",
      "I have its error rate, grouped by cause",
      "I know its cost per task, including AI tokens",
      "I traced one slow request end to end",
      "I picked one fix that matches what I measured",
      "I shipped it and compared to the baseline",
      "Alerts are on for errors, p95 and spending"
    ],
    templates: [
      {
        kind: "table",
        title: "Baseline sheet",
        intro: "Fill in one row per route or step, before and after each change.",
        columns: ["Route or step", "Tasks per day", "p50 (ms)", "p95 (ms)", "Error rate", "Cost per day", "Cost per task"],
        rows: [["POST /reports (example)", "1,200", "380", "2,900", "1.8%", "$4.10", "$0.0034"]],
        blankRows: 5
      }
    ],
    examples: [
      { title: "Job reports that timed out", text: "A field service app built a PDF while the technician waited, and p95 hit 9 seconds on bad mobile signal. Moving the PDF to a queue let the app answer at once and send the link when it was ready." },
      { title: "A booking page hitting the database on every view", text: "Available time slots were read from the database for every visitor. Caching them for 60 seconds cut database reads sharply, and nobody noticed the delay." }
    ],
    nextAction: "Pick your one task and write down today's p95, error rate and cost per task.",
    freeLinks: [
      ["Cloudflare Free Course", "/free-course"],
      ["Live builds and videos", "/live"],
      ["YouTube: @dwainbrowne", "https://www.youtube.com/@dwainbrowne"]
    ],
    disclaimer: "Numbers in the examples and the baseline sheet are illustrations, not benchmarks."
  }
];

// lib/free-guide.ts
var EMAIL_RE = /^[^\s@<>",;:()[\]\\]+@[^\s@<>",;:()[\]\\]+\.[A-Za-z]{2,}$/;
var IP_HOURLY_LIMIT = 20;
var MIN_FILL_MS = 1500;
var str = (v) => typeof v === "string" ? v.trim() : "";
function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" }
  });
}
async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function check(input, now = Date.now()) {
  if (str(input.website))
    return { ok: false, errors: {}, bot: true };
  const started = Number(input.started);
  if (Number.isFinite(started) && started > 0 && now - started < MIN_FILL_MS)
    return { ok: false, errors: {}, bot: true };
  const data = { guide: str(input.guide), name: str(input.name), email: str(input.email).toLowerCase() };
  const errors = {};
  if (!FREE_GUIDES.some((g) => g.key === data.guide))
    errors.guide = "Pick one of the five guides.";
  if (data.name.length < 2 || data.name.length > 80 || /[\r\n<>{}]/.test(data.name) || /https?:|www\./i.test(data.name)) {
    errors.name = "Please add your name (2 to 80 characters).";
  }
  if (data.email.length > 254 || !EMAIL_RE.test(data.email))
    errors.email = "Please add a valid email address.";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
function downloadFor(key) {
  const g = FREE_GUIDES.find((x) => x.key === key);
  const base = `/free/guides/${g.file}`;
  return { title: g.title, pdf: `${base}.pdf`, html: base, extras: (g.extras ?? []).map((e) => ({ label: e.label, href: `/free/guides/${e.file}` })) };
}
var UNAVAILABLE = "Downloads aren't working right now, so nothing was saved. Please try again in a few minutes.";
async function handleFreeGuide(request, env, now = () => new Date) {
  if (request.method !== "POST")
    return json(405, { ok: false, message: "Use POST." });
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return json(415, { ok: false, message: "Send the form as JSON." });
  }
  const raw = await request.text();
  if (raw.length > 4000)
    return json(413, { ok: false, message: "That request is too large." });
  let input;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      throw new Error("not an object");
    input = parsed;
  } catch {
    return json(400, { ok: false, message: "That request couldn't be read. Please refresh the page and try again." });
  }
  const at = now();
  const result = check(input, at.getTime());
  if (!result.ok) {
    if (result.bot)
      return json(400, { ok: false, message: "That didn't go through. Please refresh the page and try again." });
    return json(422, { ok: false, errors: result.errors, message: "Please fix the highlighted fields." });
  }
  const kv = env.FREE_GUIDES;
  if (!kv) {
    console.warn("free_guide_not_configured", "FREE_GUIDES KV binding");
    return json(503, { ok: false, message: UNAVAILABLE });
  }
  const { data } = result;
  try {
    const ip = request.headers.get("cf-connecting-ip") ?? "";
    if (ip) {
      const ipKey = `ip:${(await sha256(ip)).slice(0, 32)}:${at.toISOString().slice(0, 13)}`;
      const count = Number(await kv.get(ipKey) ?? 0);
      if (count >= IP_HOURLY_LIMIT) {
        return json(429, { ok: false, message: "Too many requests from this connection. Please try again in an hour." });
      }
      await kv.put(ipKey, String(count + 1), { expirationTtl: 7200 });
    }
    const key = `guide:${data.guide}:${await sha256(data.email)}`;
    const existing = await kv.get(key);
    const stamp = at.toISOString();
    const page = str(input.page).slice(0, 200);
    if (existing) {
      let prev = null;
      try {
        prev = JSON.parse(existing);
      } catch {
        prev = null;
      }
      if (prev) {
        await kv.put(key, JSON.stringify({ ...prev, lastAt: stamp, requests: (prev.requests ?? 1) + 1 }));
        return json(200, { ok: true, duplicate: true, download: downloadFor(data.guide) });
      }
    }
    const record = { guide: data.guide, name: data.name, email: data.email, marketing: false, firstAt: stamp, lastAt: stamp, requests: 1, page };
    await kv.put(key, JSON.stringify(record));
    return json(200, { ok: true, duplicate: false, download: downloadFor(data.guide) });
  } catch (err) {
    console.warn("free_guide_storage_failed", String(err));
    return json(503, { ok: false, message: UNAVAILABLE });
  }
}

// functions/api/free-guide.ts
async function onRequest({ request, env }) {
  return handleFreeGuide(request, env);
}
export {
  onRequest
};
