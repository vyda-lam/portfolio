/* ==========================================================================
   CONTENT FILE  -  this is the one place to edit most of your site.
   Plain JavaScript object. Change text, add projects, add artifacts.
   Rules of thumb:
     - Keep the quotes and commas. Every item in a list ends with a comma.
     - To add an artifact (slide, PDF, image, embed), set `src` on a part.
     - See README.md for a step by step guide.
   ========================================================================== */

window.SITE = {
  name: "Vyda Lam",
  tagline: "I study why people choose what they choose, then help brands say the right thing to them.",
  location: "Los Angeles, CA",

  /* ---- Contact (shown on the Connect page and the footer) ---- */
  email: "vnlam@usc.edu",
  linkedin: "https://www.linkedin.com/in/vyda-lam",
  phone: "",        // left blank on purpose, so it is not public. Add if you want it shown.
  resumeUrl: "",    // e.g. "assets/Vyda_Lam_Resume.pdf". Leave blank to hide the button.

  /* ---- Placeholder behaviour ----
     true  = empty artifact slots tell you what to drop in (good while building)
     false = empty slots read "Artifact coming soon" (good for visitors)        */
  showHints: true,

  /* ---- Home page: the number strip (n counts up, pre/suf wrap it) ---- */
  highlights: [
    { n: 1,     suf: "st", l: "place at District 15 NSAC, NFL campaign" },
    { n: 7,     suf: "th", l: "nationally, out of 103 teams" },
    { n: 23000, l: "records in a San Diego small business dataset" },
    { n: 800,   suf: "+",  l: "e-commerce brands researched" },
    { n: 150,   pre: "+", suf: "%", l: "social engagement lift at Triton Consulting Group" },
    { n: 3.86,  dec: 2, l: "GPA, B.S. Business Psychology at UCSD" }
  ],

  /* ---- Home page: which projects are featured (use project ids) ---- */
  featured: ["nfl", "att", "oerj", "triton"],

  /* ---- Home page: the "right now" line ---- */
  now: "First year of the M.S. in Marketing (Consumer Behavior) at USC Marshall, studying how people decide and how brands can listen better.",

  /* ---- Navigation (edit once, shows on every page) ---- */
  nav: [
    { label: "Home",     href: "index.html" },
    { label: "About",    href: "about.html" },
    { label: "Projects", href: "projects.html" },
    { label: "Connect",  href: "connect.html" }
  ],

  /* ---- Brush colours (the cursor trail + the colour dock) ---- */
  palette: [
    { name: "Coral", hex: "#FF8161" },
    { name: "Peach",         hex: "#FFC1A6" },
    { name: "Soft coral",        hex: "#FFAD89" },
    { name: "Aqua",    hex: "#4AFFE5" },
    { name: "Mint",         hex: "#00D6B7" },
    { name: "Teal",   hex: "#00B298" }
  ],

  /* ======================================================================
     PROJECTS
     Nesting:  area  >  group  >  project  >  parts
     Each part is one stop in the artifact viewer, with its own description.

     Part fields:
       title        short name of this part
       description  what the visitor is looking at (shown next to the viewer)
       ask          (optional) a reminder to you of what to upload here
       src          path or link to the artifact. Leave "" until you have it.
       kind         optional. "image", "pdf", "video" or "embed".
                    If you leave it out, the site guesses from the file name.
                    Use "embed" for Google Slides, Canva, Figma, Tableau Public.
       src can also be a list of images:  ["a.png", "b.png"]  (becomes a mini slideshow)
     ====================================================================== */
  areas: [
    {
      id: "strategy",
      title: "Campaign Strategy",
      color: "#FF8161",
      blurb: "Full campaigns built for real brands and pitched to industry professionals.",
      groups: [
        {
          id: "nsac",
          title: "National Student Advertising Competition",
          blurb: "Three years, three brands, one competition. My role grew from strategy analyst to creative strategist to executive strategist, and the results went from 3rd to 2nd to 1st at District 15.",
          projects: [
            {
              id: "nfl",
              title: "NFL: Play for More",
              org: "National Football League",
              role: "Executive Strategist",
              dates: "Sept 2025 to May 2026",
              year: "2026",
              color: "#FF8161",
              summary: "An eight-month campaign for the NFL, boiled down into one presentation for the NFL Marketing C-Suite. The theme was Play for More.",
              result: "1st place at District 15 and 7th nationally out of 103 undergraduate teams. UCSD's first-ever District 15 win.",
              stats: [
                { n: "1st", l: "District 15 NSAC" },
                { n: "7th", l: "nationally, of 103 teams" },
                { n: "8 mo", l: "of campaign work" }
              ],
              tools: ["Campaign strategy", "Presentation design"],
              parts: [
                { title: "The cover, the problem and the opportunity",
                  description: "Where the plan starts: the Play for More cover, then the problem and the opportunity. Young people are growing up without a shared place of their own, and the NFL already has the programs and the reach. 52.9% of survey respondents could not name a single NFL youth initiative. The NFL does not need new relevance, it needs to connect what it already has.",
                  src: ["nfl-01.jpg", "nfl-02.jpg", "nfl-03.jpg"] },
                { title: "The people",
                  description: "Three personas built from the research: the girl on the outside, the gatekeeper, and the kid without a squad. Each one has a barrier and a Play for More moment, so the campaign is designed around real people and not a demographic.",
                  src: ["nfl-04.jpg"] },
                { title: "Insight and strategy",
                  description: "The research surfaced three barriers between casual fans and the NFL: they do not see it in their social world, they do not see themselves in it, and they do not know it cares. The insight was that third spaces are disappearing, and the strategy was Play for More.",
                  src: ["nfl-05.jpg"] },
                { title: "The idea: Play for More",
                  description: "The creative concept and the line the rest of the plan hangs from. It splits into three territories: Play for More Impact, Purpose and Strength, each tied to NFL programs that already exist.",
                  src: ["nfl-06.jpg"] },
                { title: "Research methods",
                  description: "How we got there: 34 in-depth interviews, a survey of 500+ responses, copy testing across three segments, and 100+ secondary sources. The interviews surfaced the barriers and the survey quantified them.",
                  src: ["nfl-07.jpg"] },
                { title: "Lead deliverables",
                  description: "The four hero pieces of the campaign: Raised Ready (a bilingual video commercial), We're Not Just Players (short form video plus a physical card game), Play Out of Bounds (painted physical activations), and Paws for More Impact (therapy dog community events). Each one is tied to a barrier it addresses.",
                  src: ["nfl-08.jpg"] },
                { title: "Supporting activations",
                  description: "The wider set of ideas that keep the campaign present across platforms and places, from a customization bar and a Scholastic activity log to an NFL and Headspace video, a podcast series and a radio trivia segment.",
                  src: ["nfl-09.jpg"] },
                { title: "Media strategy and channels",
                  description: "Where the money goes and what each channel is for. The plan covers partnership budgets, five target markets and a $10 million media budget. TikTok and Instagram drive awareness, YouTube and podcasts build consideration, Pinterest, Facebook and radio convert intent, and out of home and NFL platforms drive participation.",
                  src: ["nfl-10.jpg", "nfl-11.jpg"] },
                { title: "Timeline and budget",
                  description: "The campaign across the year in three phases: plant, grow and harvest. Each channel shows its intensity by month, its budget and its impressions, totaling $10 million and 1.822 billion impressions.",
                  src: ["nfl-12.jpg"] },
                { title: "Conclusion and goals",
                  description: "The plan closes by tying everything back to three objectives: increase awareness, lift brand perception and drive participation. Each has targets, a measurement plan and the channels responsible for it.",
                  src: ["nfl-13.jpg"] }
              ]
            },
            {
              id: "att",
              title: "AT&T",
              org: "AT&T",
              role: "Creative Strategist",
              dates: "Sept 2024 to April 2025",
              year: "2025",
              color: "#FFC1A6",
              summary: "A campaign built on what consumers actually told us. I analyzed the research, shaped the messaging, and helped turn it into creative.",
              result: "2nd place at District 15 NSAC.",
              stats: [
                { n: "500+", l: "consumer responses analyzed" },
                { n: "18+", l: "creative deliverables" },
                { n: "2nd", l: "District 15 NSAC" }
              ],
              tools: ["Survey analysis", "Creative strategy", "Public speaking"],
              parts: [
                { title: "Consumer research",
                  description: "I analyzed 500+ consumer responses to find out where the messaging could do more work.",
                  ask: "Charts or findings slides from the research", src: "" },
                { title: "Messaging opportunities",
                  description: "What people responded to, and the gaps the campaign could fill.",
                  ask: "Messaging or insight slides", src: "" },
                { title: "Creative deliverables",
                  description: "The 18+ pieces of creative that came out of the research.",
                  ask: "A few of your favorite deliverables as images", src: "" },
                { title: "The 20-minute pitch",
                  description: "I presented a script covering the entire campaign to industry professionals. We placed 2nd at District 15.",
                  ask: "Deck or pitch recording", src: "" }
              ]
            },
            {
              id: "tide",
              title: "Tide Detergent",
              org: "Tide",
              role: "Strategy Analyst",
              dates: "Sept 2023 to April 2024",
              year: "2024",
              color: "#FFAD89",
              summary: "My first NSAC campaign, and my first time turning survey data and interviews into recommendations a team could build on.",
              result: "3rd place at District 15 NSAC.",
              stats: [
                { n: "500", l: "survey responses analyzed" },
                { n: "15", l: "user-testing interviews" },
                { n: "3rd", l: "District 15 NSAC" }
              ],
              tools: ["Crosstabulation", "User testing", "Quantitative analysis"],
              parts: [
                { title: "Survey and crosstabs",
                  description: "Quantitative analysis of 500 survey responses, including crosstabulation, to see how different groups answered.",
                  ask: "Crosstab tables or a chart", src: "" },
                { title: "User-testing interviews",
                  description: "I hosted 15 user-testing interviews to see whether the campaign deliverables were actually working.",
                  ask: "Interview guide or findings summary", src: "" },
                { title: "Campaign recommendations",
                  description: "The recommendations that came out of the data and the interviews. They placed 3rd at District 15.",
                  ask: "Recommendation slides", src: "" }
              ]
            }
          ]
        }
      ]
    },

    {
      id: "consulting",
      title: "Consulting and Data",
      color: "#00B298",
      blurb: "Research and datasets that a client can act on.",
      groups: [
        {
          id: "public",
          title: "Public sector and social impact",
          blurb: "",
          projects: [
            {
              id: "oerj",
              title: "San Diego small business dataset",
              org: "San Diego County Office of Equity and Racial Justice",
              role: "Project Manager, Triton Consulting Group",
              dates: "Jan 2025 to Mar 2025",
              year: "2025",
              color: "#00B298",
              summary: "I managed a five-person team to build a dataset of San Diego small businesses, using Python and Stata, to support the County's go-to-market strategy.",
              result: "The project established a partnership between Triton Consulting Group and the County Office for three more projects.",
              stats: [
                { n: "23,000", l: "records in the dataset" },
                { n: "5", l: "person team" },
                { n: "3", l: "follow-on projects" }
              ],
              tools: ["Python", "Stata", "Project management"],
              parts: [
                { title: "The dataset",
                  description: "A 23,000-record dataset of small businesses in San Diego County.",
                  ask: "A screenshot of the (cleaned, anonymous) data or a summary chart", src: "" },
                { title: "Team and process",
                  description: "How I managed a five-person team, and how the work moved through Python and Stata.",
                  ask: "Workflow diagram or project plan", src: "" },
                { title: "How the County uses it",
                  description: "The dataset supports the go-to-market strategy for the County Office of Equity and Racial Justice.",
                  ask: "Final deliverable or summary slide", src: "" },
                { title: "The partnership",
                  description: "The project established a partnership between Triton Consulting Group and the County Office for three more projects.",
                  ask: "Optional: a closing slide or a quote", src: "" }
              ]
            }
          ]
        },
        {
          id: "startups",
          title: "Startups and e-commerce",
          blurb: "",
          projects: [
            {
              id: "ootb",
              title: "OutoftheBlue.ai",
              org: "OutoftheBlue.ai",
              role: "Project Manager",
              dates: "April 2025 to June 2025",
              year: "2025",
              color: "#00D6B7",
              summary: "I researched e-commerce brands for OutoftheBlue.ai and turned what I found into positioning and targeting recommendations for the client.",
              result: "Coordinated deliverables, timelines and stakeholder communication across 2 projects.",
              stats: [
                { n: "800+", l: "e-commerce brands researched" },
                { n: "2", l: "projects coordinated" }
              ],
              tools: ["Market research", "Positioning", "Project management"],
              parts: [
                { title: "Brand landscape",
                  description: "Research on 800+ e-commerce brands to understand the field the client was playing in.",
                  ask: "Landscape table, map or summary chart", src: "" },
                { title: "Positioning and targeting",
                  description: "The research turned into recommendations on how the client should position itself and who it should target.",
                  ask: "Recommendation slides", src: "" },
                { title: "Project coordination",
                  description: "Deliverables, timelines and stakeholder communication across two projects.",
                  ask: "Optional: a timeline or status template", src: "" }
              ]
            }
          ]
        }
      ]
    },

    {
      id: "leadership",
      title: "Leadership and Community",
      color: "#4AFFE5",
      blurb: "Student organizations where I got to build things and bring people along.",
      groups: [
        {
          id: "growth",
          title: "Brand and growth",
          blurb: "",
          projects: [
            {
              id: "triton",
              title: "Triton Consulting Group rebrand",
              org: "Triton Consulting Group",
              role: "Vice President of Marketing",
              dates: "Jan 2024 to June 2026",
              year: "2026",
              color: "#4AFFE5",
              summary: "I led the website and social media rebrand, and ran the largest recruitment cycle in the club's history.",
              result: "Used attendee feedback to increase social engagement by 150%.",
              stats: [
                { n: "+150%", l: "social engagement" },
                { n: "Largest", l: "recruitment cycle in club history" }
              ],
              tools: ["Branding", "Social media", "Recruitment"],
              parts: [
                { title: "Website and social rebrand",
                  description: "A new look for the club's website and social media.",
                  ask: "Before and after screenshots", src: "" },
                { title: "Recruitment cycle",
                  description: "The largest recruitment cycle in club history.",
                  ask: "Recruitment flyers, posts or a funnel chart", src: "" },
                { title: "Listening to attendees",
                  description: "I used attendee feedback to guide what we posted and ran. Social engagement went up 150%.",
                  ask: "Engagement chart or feedback summary", src: "" }
              ]
            },
            {
              id: "productspace",
              title: "Product Space curriculum and growth",
              org: "Product Space, UC San Diego",
              role: "Marketing Lead",
              dates: "May 2025 to June 2026",
              year: "2026",
              color: "#FFAD89",
              summary: "I designed a product marketing curriculum and led the marketing that brought people in.",
              result: "Recruitment marketing increased @productspaceatucsd engagement by 200%.",
              stats: [
                { n: "10 wk", l: "curriculum designed" },
                { n: "+200%", l: "account engagement" }
              ],
              tools: ["Curriculum design", "Go-to-market", "Social media"],
              parts: [
                { title: "The 10-week curriculum",
                  description: "A product marketing curriculum covering go-to-market strategy, product marketing, and brand positioning.",
                  ask: "Syllabus or a week-by-week slide", src: "" },
                { title: "Recruitment marketing",
                  description: "The campaign behind a 200% increase in engagement on @productspaceatucsd.",
                  ask: "Posts, graphics or an analytics screenshot", src: "" }
              ]
            }
          ]
        },
        {
          id: "events",
          title: "Partnerships and events",
          blurb: "",
          projects: [
            {
              id: "adwave",
              title: "Adwave partnerships and events",
              org: "Adwave (American Advertising Federation), UC San Diego",
              role: "Vice President",
              dates: "Sept 2025 to June 2026",
              year: "2026",
              color: "#FFC1A6",
              summary: "I managed partnerships and external communications, and planned events that helped a 35-person marketing team get on the same page.",
              result: "A 16% increase in final creative ad deliverables, and outreach accelerated by 6 months.",
              stats: [
                { n: "6 mo", l: "faster outreach" },
                { n: "35", l: "team members" },
                { n: "+16%", l: "creative deliverables" }
              ],
              tools: ["Partnerships", "Event planning", "Communications"],
              parts: [
                { title: "Partnerships and communications",
                  description: "Managing partnerships and external communications to strengthen recruitment and brand awareness. This accelerated outreach by 6 months.",
                  ask: "Partner list, outreach template or a graphic", src: "" },
                { title: "Super Bowl Ad Watch and flag football",
                  description: "Events built so 35 marketing team members could get familiar with football culture, which is a lot easier to do at a party and a scrimmage than in a slide deck.",
                  ask: "Event photos or flyers", src: "" },
                { title: "What it changed",
                  description: "The team's final creative ad deliverables increased by 16%.",
                  ask: "Optional: a before and after comparison", src: "" }
              ]
            }
          ]
        }
      ]
    },

    {
      id: "impact",
      title: "Communications and Impact",
      color: "#00D6B7",
      blurb: "Mission-driven communications: surveys, dashboards and messaging for education nonprofits.",
      groups: [
        {
          id: "edu",
          title: "Education nonprofits",
          blurb: "",
          projects: [
            {
              id: "kippnc",
              title: "KIPP North Carolina external affairs",
              org: "KIPP North Carolina Public Schools",
              role: "External Affairs Summer Intern",
              dates: "July 2024 to Oct 2024",
              year: "2024",
              color: "#00D6B7",
              summary: "Surveys, analytics and messaging to support communications and pre-launch fundraising.",
              result: "Monitored KPIs including 8,000+ monthly web clicks in Google Analytics and built donor dashboards.",
              stats: [
                { n: "8,000+", l: "monthly web clicks tracked" }
              ],
              tools: ["Google Analytics", "Surveys", "CRM", "Dashboards"],
              parts: [
                { title: "Stakeholder surveys",
                  description: "I designed stakeholder engagement surveys and analyzed the responses to inform communications strategy.",
                  ask: "Survey screenshot or results chart (remove names)", src: "" },
                { title: "Analytics and dashboards",
                  description: "I monitored KPIs, including 8,000+ monthly web clicks in Google Analytics, and built donor dashboards.",
                  ask: "Dashboard screenshot (remove private data)", src: "" },
                { title: "Messaging and CRM",
                  description: "I drafted messaging assets and maintained CRM tracking systems for pre-launch fundraising efforts.",
                  ask: "A sample messaging asset", src: "" }
              ]
            },
            {
              id: "kippf",
              title: "KIPP Foundation marketing and communications",
              org: "KIPP Foundation",
              role: "Marketing and Communications Summer Intern",
              dates: "July 2023 to Oct 2023",
              year: "2023",
              color: "#89FFEE",
              summary: "Behind-the-scenes work that keeps a media and PR team moving: organized resources, documented SEO and benchmarks, and kept contacts in order.",
              result: "",
              stats: [],
              tools: ["SEO tagging", "Benchmarking", "Media relations"],
              parts: [
                { title: "Resources and calendars",
                  description: "I organized foundation resources, calendars, and digital assets.",
                  ask: "Optional: a screenshot of an organized system", src: "" },
                { title: "SEO tagging and benchmarks",
                  description: "I documented SEO tagging and benchmark metrics.",
                  ask: "Optional: a documentation page", src: "" },
                { title: "Media contacts",
                  description: "I documented journalist contacts for the media and public relations teams.",
                  ask: "Optional: a (redacted) contact framework", src: "" }
              ]
            }
          ]
        }
      ]
    }
  ],

  /* ======================================================================
     ABOUT PAGE DATA
     ====================================================================== */
  about: {
    honors: [
      "Ruth and Norman Rales Scholarship",
      "Provost Honors",
      "Qualtrics Diversity Mentorship"
    ],
    // type: "education" | "leadership" | "experience"
    timeline: [
      { type: "education", when: "June 2026 to Dec 2027", org: "USC Marshall School of Business", role: "M.S. Marketing, Consumer Behavior", place: "Los Angeles, CA",
        points: ["Coursework: Marketing Decisions using Analytics, Marketing Management, Communications, Consumer Behavior"] },
      { type: "leadership", when: "Sept 2025 to June 2026", org: "Adwave (American Advertising Federation)", role: "Vice President", place: "La Jolla, CA",
        points: ["Managed partnerships and external communications, accelerating outreach by 6 months.", "Planned a Super Bowl Ad Watch party and a flag football scrimmage for 35 team members, leading to a 16% increase in final creative ad deliverables."] },
      { type: "leadership", when: "May 2025 to June 2026", org: "Product Space", role: "Marketing Lead", place: "La Jolla, CA",
        points: ["Designed a 10-week product marketing curriculum.", "Led recruitment marketing that increased @productspaceatucsd engagement 200%."] },
      { type: "leadership", when: "Jan 2024 to June 2026", org: "Triton Consulting Group", role: "Vice President of Marketing", place: "La Jolla, CA",
        points: ["Led the website and social media rebrand and the largest recruitment cycle in club history.", "Used attendee feedback to increase social engagement by 150%."] },
      { type: "education", when: "Sept 2022 to June 2026", org: "University of California, San Diego", role: "B.S. Business Psychology, minor in Computational Social Science", place: "La Jolla, CA",
        points: ["GPA 3.86 / 4.00"] },
      { type: "experience", when: "July 2024 to Oct 2024", org: "KIPP North Carolina Public Schools", role: "External Affairs Summer Intern", place: "Remote",
        points: ["Designed stakeholder surveys, tracked 8,000+ monthly web clicks, and built donor dashboards."] },
      { type: "experience", when: "July 2023 to Oct 2023", org: "KIPP Foundation", role: "Marketing and Communications Summer Intern", place: "Remote",
        points: ["Organized resources and digital assets, and documented SEO tagging, benchmarks and media contacts."] }
    ],
    skills: [
      { group: "Analytics", color: "#00B298", items: ["Excel", "Python (pandas)", "SQL", "Tableau", "Qualtrics", "Stata", "SPSS", "RStudio (R)", "Sawtooth"] },
      { group: "Marketing and design", color: "#FF8161", items: ["Google Analytics", "A/B Testing", "Figma", "Adobe", "Canva", "Framer"] }
    ],
    interests: ["Technology", "Social impact", "Swimming", "Being chronically online", "Matcha", "Advertising", "Crosswords"]
  }
};
