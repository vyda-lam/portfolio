/* ==========================================================================
   CONTENT FILE: edit your text, projects and links here.
   Keep the quotes and commas. See README.md for steps.
   Each project has:  line (one sentence), did (up to 3 short bullets),
   and parts (the slides/artifacts in the viewer). Set a part's src to a file
   name, a list of file names (slideshow), or "" to show a placeholder.
   ========================================================================== */
window.SITE = {
  name: "Vyda Lam",
  tagline: "I like to turn insights into something colorful.",
  location: "Los Angeles, CA",
  email: "vnlam@usc.edu",
  linkedin: "https://www.linkedin.com/in/vyda-lam",
  phone: "",
  resumeUrl: "Vyda_Lam_Resume.pdf",
  showHints: true,   // false hides the "artifact goes here" notes

  nav: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Projects", href: "projects.html" },
    { label: "Connect", href: "connect.html" }
  ],

  palette: [
    { name: "Coral", hex: "#FF8161" },
    { name: "Peach", hex: "#FFC1A6" },
    { name: "Aqua", hex: "#4AFFE5" },
    { name: "Pale aqua", hex: "#A6FFFC" },
    { name: "Teal", hex: "#00B298" },
    { name: "Ember", hex: "#F93200" }
  ],

  featured: ["nfl", "att", "archer"],

  areas: [
    { id: "strategy", title: "Campaign Strategy", color: "#FF8161", groups: [
      { id: "nsac", title: "National Student Advertising Competition", projects: [
        { id: "nfl", star: true, title: "NFL: Play for More", role: "Executive Strategist", org: "National Football League", dates: "Sept 2025 to May 2026", year: "2026", color: "#FF8161",
          line: "1st at District 15, 7th of 103 nationally.",
          strategy: "Organized four teams' work into 4 segmentations, 3 sub-themes and one collective message: Play for More.", result: "1st at District 15, UCSD's first ever, and 7th of 103 teams nationally.", goal: "Appeal to women, youth and Latino audiences while promoting youth initiatives like flag football.", audience: "Women, youth and Latino audiences.", learned: "How to manage cross-functional teams on an ambiguous project.", did: ["Condensed an eight-month campaign into a pitch for the NFL Marketing C-Suite.", "Coached the presenters.", "Brought four teams' work together under one message."],
          parts: [
            { title: "Problem and opportunity", description: "The cover, the problem and the opportunity.", src: ["nfl-01.jpg", "nfl-02.jpg", "nfl-03.jpg"] },
            { title: "People and insight", description: "Personas, barriers and the strategy.", src: ["nfl-04.jpg", "nfl-05.jpg"] },
            { title: "The idea", description: "Play for More, the creative concept.", src: ["nfl-06.jpg"] },
            { title: "Research", description: "Interviews, a 500+ response survey and copy testing.", src: ["nfl-07.jpg"] },
            { title: "Deliverables", description: "Lead deliverables and supporting activations.", src: ["nfl-08.jpg", "nfl-09.jpg"] },
            { title: "Media and budget", description: "Channels, timeline and a $10M budget.", src: ["nfl-10.jpg", "nfl-11.jpg", "nfl-12.jpg"] },
            { title: "Goals", description: "Objectives, targets and measurement.", src: ["nfl-13.jpg"] }
          ] },
        { id: "att", star: true, title: "AT&T", role: "Creative Strategist", org: "AT&T", dates: "Sept 2024 to April 2025", year: "2025", color: "#FFC1A6",
          line: "2nd at District 15.",
          audience: "Gen Z.", strategy: "Combined 500+ consumer surveys with secondary research on the telecom industry to ideate 18+ deliverables across experiential, social, out-of-home and PR.", result: "2nd at District 15 after a 20-minute pitch to industry professionals.", goal: "Convey \"Connecting Changes Everything\" to Gen Z.", learned: "How to build a unique value proposition and a differentiated marketing plan, and how to present it as a speaker.", did: ["Made the \"I know a guy, who knows a guy\" video.", "Analyzed 500+ consumer responses to guide the ideas.", "Presented the 20-minute pitch as a speaker."],
          parts: [
            { title: "Cover", description: "Connecting Changes Everything, Team 556.", src: "att-01.jpg" },
            { title: "Executive summary", description: "The campaign idea for Gen Z.", src: "att-03.jpg" },
            { title: "Deliverable spotlight", description: "I made the \"I know a guy, who knows a guy\" video, a fast-paced ad about leaning on your network.", src: "att-02.jpg" },
            { title: "The pitch", description: "I presented as a speaker in the 20-minute pitch to industry professionals.", src: "att-04.jpg" }
          ] },
        { id: "tide", title: "Tide", role: "Strategy Analyst", org: "Tide", dates: "Sept 2023 to April 2024", year: "2024", color: "#FFAD89",
          line: "3rd at District 15.",
          strategy: "Surveyed 500 people, interviewed 15 and copy tested 10+ activations to shape the campaign.", result: "3rd at District 15. Copy-test scores moved from under 5 to over 8 out of 10.", did: ["Ran a 500-response survey and compared how different groups answered.", "Copy tested 10+ campaign activations.", "Hosted 15 user-testing interviews."],
          parts: [
            { title: "Care on Cold", description: "The campaign: Be the Ripple of Change.", src: ["tide-01.jpg", "tide-02.jpg"] },
            { title: "Survey findings", description: "83% of Tide users feel positively about the brand, but 76% don't know every Tide product works in cold water.", src: ["tide-03.jpg", "tide-04.jpg"] },
            { title: "Positioning", description: "Where the findings led.", src: ["tide-05.jpg"] },
            { title: "Copy testing", description: "10+ activations tested, which means asking people to rate the ads. Self-reported scores on switching to cold and on awareness moved from under 5 to over 8 out of 10.", src: ["tide-06.jpg"] },
            { title: "Creative and deliverables", description: "The concept and what it became.", src: ["tide-07.jpg", "tide-08.jpg", "tide-09.jpg"] },
            { title: "Media and budget", description: "Channels, timeline and budget.", src: ["tide-10.jpg", "tide-11.jpg", "tide-12.jpg"] },
            { title: "Conclusion", description: "Projected KPIs (the numbers we measure) and results.", src: ["tide-13.jpg"] }
          ] }
      ] }
    ] },

    { id: "consulting", title: "Consulting and Data", color: "#00B298", groups: [
      { id: "public", title: "Public sector", projects: [
        { id: "oerj", title: "San Diego small business dataset", role: "Project Manager", org: "San Diego County Office of Equity and Racial Justice", dates: "Jan 2025 to Mar 2025", year: "2025", color: "#00B298",
          line: "Led to three more projects with the County.",
          goal: "Support go-to-market strategy for the County Office of Equity and Racial Justice.", audience: "The County Office of Equity and Racial Justice.", strategy: "Built a Python scraper and a Stata dataset of San Diego small businesses.", result: "A 23,000-record dataset and three more projects with the County.", did: ["Led a five-person team.", "Built a 23,000-record dataset with Python and Stata."],
          parts: [
            { title: "Overview and team", description: "Two project managers and four associates.", src: ["sdc-01.jpg", "sdc-02.jpg", "sdc-team.jpg"] },
            { title: "Small business definition", description: "How the SBA defines a small business and what we tracked.", src: ["sdc-05.jpg", "sdc-06.jpg", "sdc-07.jpg"] },
            { title: "Stata", description: "The dataset compiled in Stata, built to be easy to update.", src: ["sdc-09.jpg", "sdc-10.jpg"] },
            { title: "Python", description: "A scraper that pulls small businesses by zip code.", src: ["sdc-12.jpg", "sdc-13.jpg", "sdc-14.jpg", "sdc-15.jpg"] },
            { title: "Next steps", description: "Limitations and ideas for the County.", src: ["sdc-17.jpg", "sdc-18.jpg"] }
          ] }
      ] },
      { id: "startups", title: "Startups", projects: [
        { id: "ootb", title: "OutoftheBlue.ai", role: "Project Manager", org: "OutoftheBlue.ai", dates: "April 2025 to June 2025", year: "2025", color: "#00D6B7",
          line: "Positioning and targeting recommendations.",
          did: ["Researched 800+ e-commerce brands.", "Turned the findings into positioning and targeting recommendations.", "Coordinated 2 projects."],
          parts: [
            { title: "OutoftheBlue.ai", description: "The research and recommendations are under NDA, so I can't share them here. I'm happy to talk through my process and approach in conversation.", src: "ootb-01.jpg" }
          ] }
      ] }
    ] },

    { id: "leadership", title: "Leadership", color: "#F93200", groups: [
      { id: "orgs", title: "Student organizations", projects: [
        { id: "triton", star: true, title: "Triton Consulting Group", role: "VP of Marketing", org: "Triton Consulting Group", dates: "Jan 2024 to June 2026", year: "2026", color: "#FF8161",
          line: "Rebrand, with social engagement up 150%.",
          strategy: "Used attendee feedback to guide the website and social rebrand and the recruitment campaigns.", result: "Social engagement up 150% and turnout up 20% over the previous recruitment cycles.", goal: "Maintain TCG's prestige and keep recruitment and application numbers high.", audience: "Business and tech students at UCSD.", learned: "How to take ownership of something on a tight deadline. I made all the graphics myself, so I taught myself Canva.", did: ["Led the website and social media rebrand.", "Ran the largest recruitment cycle in club history."],
          parts: [
            { group: "Fall 2025 Recruitment: Unlock your Next Mission", title: "Instagram interface", description: "The campaign on our Instagram profile.", src: "tcg-fall-ig-video.mp4" },
            { group: "Fall 2025 Recruitment: Unlock your Next Mission", title: "Sample posts", description: "Recruitment posts, from the teasers to the timeline and event nights.", src: ["tcg-fall-01.jpg", "tcg-fall-02.jpg", "tcg-fall-03.jpg", "tcg-fall-04.jpg", "tcg-fall-05.jpg", "tcg-fall-06.jpg", "tcg-fall-07.jpg", "tcg-fall-08.jpg", "tcg-fall-09.jpg", "tcg-fall-10.jpg", "tcg-fall-11.jpg", "tcg-fall-12.jpg", "tcg-fall-13.jpg", "tcg-fall-14.jpg", "tcg-fall-15.jpg"] },
            { group: "Winter 2026 Recruitment: Choose your Evolution", title: "Instagram interface", description: "The campaign on our Instagram profile.", src: "tcg-winter-ig-video.mp4" },
            { group: "Winter 2026 Recruitment: Choose your Evolution", title: "LinkedIn interface", description: "The campaign on our LinkedIn page.", src: "tcg-winter-linkedin.jpg" },
            { group: "Winter 2026 Recruitment: Choose your Evolution", title: "Sample posts", description: "Whenever I told people I was in TCG, they asked, \"like the Pokemon trading card game?\" and I had to clarify that no, it is TCG. It got to the point where people asked to buy our I HEART TCG merch, so I decided to capitalize on the misunderstanding for recruitment.", src: ["tcg-winter-01.jpg", "tcg-winter-02.jpg", "tcg-winter-03.jpg", "tcg-winter-04.jpg", "tcg-winter-05.jpg", "tcg-winter-06.jpg", "tcg-winter-07.jpg"] }
          ] },
        { id: "productspace", title: "Product Space", role: "Marketing Lead", org: "Product Space, UC San Diego", dates: "May 2025 to June 2026", year: "2026", color: "#FFAD89",
          line: "Account engagement up 200%.",
          strategy: "Taught go-to-market strategy, product marketing and brand positioning in a 10-week curriculum.", result: "@productspaceatucsd engagement up 200%.", goal: "Get a good turnout at recruitment, then teach the fellows well enough to set them up for their careers and for running the org next year.", did: ["Designed a 10-week product marketing curriculum.", "Led recruitment marketing, including the Campaign Launch flyer.", "Taught the fellows go-to-market strategy, product marketing and brand positioning."],
          parts: [
            { group: "Curriculum", title: "Lesson plan preview", description: "A small preview of the lesson plan, not the full deck. This is Lesson 4 of the 10-week curriculum I designed: go-to-market foundations, the marketing funnel, acquisition strategy and the PESO media model (paid, earned, shared and owned media).", src: ["ps-lesson-01.jpg","ps-lesson-02.jpg","ps-lesson-03.jpg","ps-lesson-04.jpg","ps-lesson-05.jpg","ps-lesson-06.jpg","ps-lesson-07.jpg","ps-lesson-08.jpg","ps-lesson-09.jpg","ps-lesson-10.jpg"] },
            { group: "Marketing", title: "Campaign Launch", description: "The flyer I made to promote our Product Space x Adwave Campaign Launch workshop, which walked members through how a campaign goes from ideation to launch.", src: "ps-campaign-launch.jpg" },
            { group: "Community", title: "The fellows", description: "Hanging out with the fellows in LA. The people are the best part of Product Space.", src: "ps-fellows.jpg" },
            { group: "Community", title: "The seniors", description: "Celebrating the Product Space seniors at graduation.", src: "ps-seniors.jpg" }
          ] },
        { id: "adwave", title: "Adwave", role: "Vice President", org: "Adwave (American Advertising Federation), UC San Diego", dates: "Sept 2025 to June 2026", year: "2026", color: "#4AFFE5",
          line: "Outreach 6 months faster, creative output up 16%.",
          goal: "Recruit quality team members, build team camaraderie and sum up the cross-functional teams' work into an organized brief.", strategy: "Used partnerships and events, like a Super Bowl Ad Watch and flag football, to build the team and the brand.", result: "Outreach accelerated by 6 months and final creative ad deliverables up 16%.", did: ["Managed partnerships and external communications, including a joint workshop with Product Space.", "Planned a Super Bowl Ad Watch and a flag football scrimmage for 35 members.", "Organized our team trip to nationals in Texas."],
          parts: [
            { title: "Partnerships", description: "A joint Campaign Launch workshop with Product Space. It was a collaboration between two clubs, and I helped plan and promote it.", src: "ps-campaign-launch.jpg" },
            { title: "Flag football bonding", description: "I planned a flag football event so the team could learn the fundamentals of football by playing it. It made our campaign better and brought the team closer.", src: "adwave-flag-football.jpg" },
            { title: "NSAC nationals", description: "I organized our trip to Texas to compete at nationals.", src: ["nsac-01.jpg", "nsac-02.jpg", "nsac-03.jpg"] }
          ] }
      ] }
    ] },

    { id: "impact", title: "Communications", color: "#00B298", groups: [
      { id: "edu", title: "Education nonprofits", projects: [
        { id: "kippnc", title: "KIPP North Carolina", role: "External Affairs Intern", org: "KIPP North Carolina Public Schools", dates: "July 2024 to Oct 2024", year: "2024", color: "#00B298",
          line: "Surveys, dashboards and fundraising messaging.",
          strategy: "Used stakeholder survey results to inform communications strategy.", result: "Tracked 8,000+ monthly web clicks in Google Analytics.", did: ["Designed stakeholder engagement surveys.", "Tracked KPIs including 8,000+ monthly web clicks and built donor dashboards.", "Drafted messaging and kept CRM tracking for fundraising."],
          parts: [
            { title: "KIPP North Carolina", description: "External Affairs Intern.", src: "kipp-nc.png" }
          ] },
        { id: "kippf", title: "KIPP Foundation", role: "Marketing and Communications Intern", org: "KIPP Foundation", dates: "July 2023 to Oct 2023", year: "2023", color: "#89FFEE",
          line: "Resources, SEO and media contacts.",
          did: ["Organized resources, calendars and digital assets.", "Documented SEO tagging, benchmarks and journalist contacts."],
          parts: [
            { title: "KIPP Foundation", description: "Marketing and Communications Intern.", src: "kipp-foundation.jpg" }
          ] }
      ] }
    ] },
    { id: "classroom", title: "Classroom Projects", color: "#4AFFE5", groups: [
      { id: "campaigns", title: "Campaign courses", projects: [
        { id: "archer", star: true, title: "Archer: A Legacy That Lifts LA", role: "Marketing strategist", org: "Archer Midnight x LA28, GSBA 528 Marketing Management", dates: "Fall 2026", year: "2026", color: "#4AFFE5",
          line: "1st place. We get to work closely with Archer's team and Infinity Marketing.",
          goal: "Rethink how LA moves for the 2028 Games.", audience: "LA riders.", strategy: "Tell the story from 1932 to LA28 and into Archer's Midnight, with activations built around See it, Believe it, Ride it.", result: "1st place. The prize was a jacket and the chance to work with Archer Aviation personally, alongside Infinity Marketing.", learned: "How to build a campaign that works for two organizations at once: Archer and LA28.", did: ["Built the story that connects 1932 to LA28 to Archer's Midnight.", "Developed the target market and three personas.", "Shaped the big idea and positioning."],
          parts: [
            { group: "The story", title: "Title slide", description: "Team 9: A Legacy That Lifts Los Angeles. We won first place, and we get to work closely with Archer's team and Infinity Marketing.", src: "archer-01.jpg" },
            { group: "The story", title: "From 1932 to Midnight", description: "In 1932 LA hosted its first Games while extending 10th Street, later Olympic Boulevard, and became a car city. In 2028 the Games are a chance to rethink how LA moves, and this time the answer is not another road. It is Archer's Midnight.", src: ["archer-02.jpg", "archer-03.jpg", "archer-04.jpg", "archer-05.jpg"] },
            { group: "The plan", title: "Research", description: "The challenge and the insight behind the campaign.", src: ["archer-06.jpg", "archer-07.jpg"] },
            { group: "The plan", title: "Target market", description: "Three personas for LA riders.", src: ["archer-08.jpg", "archer-09.jpg", "archer-10.jpg", "archer-11.jpg"] },
            { group: "The plan", title: "Big idea", description: "A Legacy That Lifts LA, and the positioning behind it.", src: ["archer-12.jpg", "archer-13.jpg"] },
            { group: "The plan", title: "Activations", description: "See it, Believe it, Ride it.", src: ["archer-14.jpg", "archer-15.jpg", "archer-16.jpg", "archer-17.jpg", "archer-18.jpg", "archer-19.jpg", "archer-20.jpg"] },
            { group: "The plan", title: "KPIs", description: "How we keep the relationship going and what we measure.", src: ["archer-21.jpg"] }
          ] },
        { id: "earthmeal", title: "EarthMeal: Earth Day Campaign", role: "Marketing strategist", org: "EarthMeal, GSBA 528 Marketing Management", dates: "Fall 2026", year: "2026", color: "#00B298",
          line: "One of the top 6 teams. We won merchandise from EarthMeal.",
          result: "One of the top 6 teams. We won merchandise from the company.", did: ["Built an Earth Day event, social campaign and KPI plan with a team of five.", "Developed the target personas."],
          parts: [
            { title: "Overview", description: "Our group was one of the top 6 teams with BYOB: Bring Your Own Bowl, and we won merchandise from the company.", src: ["earthmeal-01.jpg"] },
            { title: "The event", description: "A free yoga flow with CorePower and a breakfast bar where you bring the bowl.", src: ["earthmeal-02.jpg", "earthmeal-03.jpg", "earthmeal-04.jpg"] },
            { title: "Social campaign", description: "Three phases: before, during and after the event.", src: ["earthmeal-05.jpg", "earthmeal-06.jpg", "earthmeal-07.jpg", "earthmeal-08.jpg", "earthmeal-09.jpg", "earthmeal-10.jpg", "earthmeal-11.jpg"] },
            { title: "Measuring success", description: "Five KPIs, the numbers we measure, and the risks to plan for.", src: ["earthmeal-12.jpg", "earthmeal-13.jpg"] }
          ] }
      ] }
    ] }
  ],

  about: {
    // type: education | leadership | experience
    timeline: [
      { type: "education", when: "2026 to 2027", org: "USC Marshall", role: "M.S. Marketing, Consumer Behavior" },
      { type: "education", when: "2022 to 2026", org: "UC San Diego", role: "B.S. Business Psychology, minor in Computational Social Science" },
      { type: "leadership", when: "2025 to 2026", org: "Adwave", role: "Vice President" },
      { type: "leadership", when: "2025 to 2026", org: "Product Space", role: "Marketing Lead" },
      { type: "leadership", when: "2024 to 2026", org: "Triton Consulting Group", role: "VP of Marketing" },
      { type: "experience", when: "2024", org: "KIPP North Carolina", role: "External Affairs Intern" },
      { type: "experience", when: "2023", org: "KIPP Foundation", role: "Marketing and Communications Intern" }
    ],
    skills: "Excel, Python (pandas), SQL, Tableau, Qualtrics, Stata, SPSS, R, Sawtooth, Google Analytics, A/B testing, Figma, Adobe, Canva, Framer"
  }
};