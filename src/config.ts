// Everything on the home page comes from this file.
// Search for TODO to find what still needs your details.

export type Project = {
  name: string;
  description: string;
  /** A page on this site, like "/projects/sports-better/". Opens in the same tab. */
  page?: string;
  /** An outside link, like a GitHub repo. Opens in a new tab. */
  link?: string;
  /** A picture for the card, from the public folder. */
  image?: string;
  skills: string[];
  /** Links listed inside the card, for work spread over several repos. Leave out page and link when you use this. */
  contributions?: { label: string; url: string; note: string }[];
};

export type SmallProject = {
  name: string;
  when: string;
  description: string;
  link?: string;
  skills: string[];
};

export const siteConfig = {
  // Shown as your name across the site. Kept to your GitHub handle so the site stays anonymous.
  name: "ExuApplePie",
  title: "Software Developer and Data Analyst",
  description:
    "Portfolio and resume of a University of Toronto computer science graduate working across software development, test automation and data.",
  accentColor: "#0b4ea2",
  // Left empty so the site stays anonymous. To add a download button, save a resume without your
  // name, phone or email as public/resume.pdf and set this to "/resume.pdf".
  resume: "",
  social: {
    // Left empty on purpose. Add an address here only if you want it on a public page.
    email: "",
    // Left empty on purpose to keep the site anonymous. The icon is hidden while this is empty.
    linkedin: "",
    github: "https://github.com/ExuApplePie",
  },
  // Draft written for you to edit: change anything that doesn't sound like you.
  aboutMe:
    "I studied computer science at the University of Toronto, and I've worked as a software engineer, a developer, and a data analyst since. The common thread is that I like taking something slow or manual and making it quick and dependable, whether that's a test suite that takes too long or a report someone rebuilds by hand every week. A lot of my side projects start with something I use myself, like an overlay that does the maths for a game I play, or an app that gives me my own forecast for NHL games. Outside of work, I'm into hockey, photography, and learning Japanese.",
  skills: [
    "Python",
    "C#",
    "SQL",
    "Java",
    "JavaScript and TypeScript",
    "PHP",
    "PowerShell",
    "Playwright",
    "Selenium",
    "QA testing",
    "Power BI",
    "Power Apps and Power Automate",
    "Azure DevOps",
    "GitHub Actions",
    "Docker",
    "PostgreSQL",
    "Solr",
    "Drupal",
  ],
  projects: [
    {
      name: "Sports Better",
      description:
        "My own NHL forecast app. It simulates each game 10,000 times, shows why it leans one way, follows games live, and keeps track of how accurate it has been.",
      page: "/projects/sports-better/",
      image: "/media/sports-better/live-poster.jpg",
      skills: ["Python", "PostgreSQL", "Angular"],
    },
    {
      name: "Arknights Recruitment Optimizer",
      description:
        "A Windows overlay that reads the recruitment tags on screen in about 60 ms and shows which combinations guarantee a rare operator, all computed locally.",
      page: "/projects/arknights-recruitment-optimizer/",
      image: "/media/arknights/demo-poster.jpg",
      skills: ["Python", "OCR", "Windows"],
    },
    {
      name: "M365 Contact Sync",
      description:
        "A Windows app that keeps shared contacts the same for two to five people on Microsoft 365, so they show up in every Outlook and on their phones. Field-by-field merging means two people can edit the same contact without losing either edit.",
      page: "/projects/m365-contact-sync/",
      image: "/media/contact-sync/06-done.jpg",
      skills: ["PowerShell", "Microsoft Graph", "WPF"],
    },
    {
      name: "Apache Superset: Playwright docs screenshots",
      description:
        "Wrote a Playwright suite that signs in once and captures up-to-date screenshots of Superset's interface for its documentation. A maintainer built the merged generator on this approach and credited it.",
      link: "https://github.com/apache/superset/pull/36297",
      skills: ["Playwright", "TypeScript"],
    },
    {
      name: "UTSC Library digital collections",
      description:
        "My open-source work on the University of Toronto Scarborough Library's Islandora sites, from my co-op and after.",
      contributions: [
        {
          label: "json_field_processor",
          url: "https://github.com/digitalutsc/json_field_processor",
          note: "A Drupal module I built from scratch that indexes values from JSON fields into Solr.",
        },
        {
          label: "islandora_site_name #2",
          url: "https://github.com/digitalutsc/islandora_site_name/pull/2",
          note: "Stores each site's domain name in the search index. Merged.",
        },
        {
          label: "data_viz #3",
          url: "https://github.com/digitalutsc/data_viz/pull/3",
          note: "Fixed the diagrams breaking when Drupal's JavaScript aggregation is on. Merged.",
        },
        {
          label: "islandora-lite-site #45",
          url: "https://github.com/digitalutsc/islandora-lite-site/pull/45",
          note: "Adds a button to view an item's metadata as JSON-LD. Open.",
        },
      ],
      skills: ["PHP", "Drupal", "Solr"],
    },
  ] as Project[],
  // Shown as a compact list under the main projects.
  moreProjects: [
    {
      name: "simple-blockchain",
      when: "2026, personal",
      description:
        "A small proof-of-work blockchain in Go, with a command-line wallet and a basic peer-to-peer network, written to learn how a Bitcoin-style system fits together. It covers SHA-256 mining, a UTXO model with change outputs, ECDSA-signed transactions, Merkle trees, Base58Check addresses, bbolt storage, and block sync between nodes over TCP.",
      link: "https://github.com/ExuApplePie/simple-blockchain",
      skills: ["Go"],
    },
    {
      name: "MyBnB",
      when: "2023, databases course (CSCC43)",
      description:
        "A command-line home rental platform in Java and MySQL: listings, availability, bookings and ratings, plus reports such as renter rankings and cancellations. It finds the most common noun phrases in guest reviews with Apache OpenNLP.",
      link: "https://github.com/ExuApplePie/C43-Project",
      skills: ["Java", "MySQL"],
    },
    {
      name: "Passion Pals",
      when: "2023, software engineering course (CSCC01), team project",
      description:
        "A web app that connects people through shared interests: find and join events, add friends and chat in groups. I built the event card list, the event page, pagination and event editing, and worked on making the database queries faster.",
      link: "https://github.com/CSCC012023/final-project-s23-passion-pals",
      skills: ["MongoDB", "Express", "React", "Node.js", "Socket.io"],
    },
    {
      name: "Course planner for Android",
      when: "2022, software design course (CSCB07), team project",
      // TODO: say which parts you built
      description:
        "An Android app where students pick courses and get a timeline that respects prerequisites, and admins manage the course list. Built in Java with Firebase, the Model-View-Presenter pattern and unit tests with mocks.",
      link: "https://github.com/Risheit/b07-project",
      skills: ["Java", "Android", "Firebase"],
    },
    {
      name: "StudyRecognitionService",
      when: "2021, capstone project",
      description:
        "A JavaFX study app that reads text from images with Tesseract (Tess4J) and turns it into scored study terms, with a study timer, reminders and music.",
      link: "https://github.com/ExuApplePie/StudyRecognitionService",
      skills: ["Java", "JavaFX"],
    },
  ] as SmallProject[],
  experience: [
    {
      company: "Calgary Transit",
      title: "Data Analyst",
      dateRange: "May 2025 - Aug 2025",
      impact:
        "Modernized field operations tracking and reporting, cutting the manual cross-referencing non-technical supervisors had to do and giving them near real-time information to make decisions on.",
      bullets: [
        "Brought field operations data that had been spread across different places into one reporting pipeline, giving supervisors near real-time updates on field officer activity",
        "Built a Power Apps web form for field officers to log activity such as speed checks, roadside assistance and vehicle stops",
        "Automated email notifications to supervisors on each submission with Power Automate, with acknowledgement tracking for accountability",
        "Cleaned and transformed data from many source files and joined it into a star-schema table that feeds the Power BI reporting",
        "Designed and maintained Power BI dashboards for operational reporting, handling extraction, transformation and loading end to end",
        "Built workflows that sync SharePoint lists with Excel, so non-technical staff could update data without adopting new tools",
        "Helped staff outside the immediate team centralize data they had been trying to organize for years",
      ],
    },
    {
      company: "University of Toronto",
      title: "Software Developer (Co-op)",
      dateRange: "Sep 2024 - Dec 2024",
      impact:
        "Made the library's systems more reliable and modernized how their metadata is indexed, cutting response times to outages and keeping data intact for the long term.",
      bullets: [
        "Built json_field_processor from scratch: a Drupal module that indexes values from JSON fields into a Search API (Solr) index, using JMESPath expressions to choose the data",
        "Added validation so a configuration can't be saved unless its JSON field exists, plus null checks that stopped repeated warnings",
        "Packaged the module with Composer, prepared it for publication on drupal.org, and set up a GitHub Actions workflow that mirrors it to GitLab",
        "Added a Search API processor to the islandora_site_name module that stores each site's domain name in Solr, and removed unused code; merged upstream",
        "Upgraded the data_viz module's d3-dag library through a major release with many breaking changes, fixing errors when JavaScript aggregation was on in Drupal; merged upstream",
        "Fixed zoom behaviour and improved rendering in a D3 kinship diagram, and replaced hard-coded diagram settings with values from the uploaded data file",
        "Built clean Docker test environments to check modules work on a fresh install, not only on already-configured systems",
        "Built a Zabbix system health dashboard with automated incident detection and email alerts, helping the team respond faster to real outages",
      ],
    },
    {
      company: "Government of Ontario",
      title: "Software Engineer",
      dateRange: "Sep 2023 - Apr 2024",
      impact:
        "Made enterprise testing faster and more reliable, cutting test run times in half and reducing developer triage time by 30%.",
      bullets: [
        "Carried out QA testing of web applications, including regression, end-to-end and penetration testing",
        "Migrated a C# Selenium test suite to Playwright without refactoring the test code, doubling execution speed and cutting flaky failures by 40% through native auto-waiting",
        "Extended Azure DevOps pipelines, integrating Git-based version control with automated telemetry to improve code traceability",
        "Diagnosed and fixed broken Azure DevOps deployments, including build agents with no provisioned user account and flows tied to a departed employee's account",
        "Cross-referenced server logs and SQL database states to find why tests failed, writing diagnostic reports that cut developer triage time by 30%",
        "Pulled test data from the Azure DevOps APIs into Power BI dashboards that show which tests are failing",
        "Updated a PowerShell script used in the deployment pipeline",
      ],
    },
  ],
  education: [
    {
      school: "University of Toronto",
      degree: "Honours Bachelor of Science in Computer Science, with Distinction",
      dateRange: "Sep 2021 - Jun 2026",
      achievements: ["Specialist Co-op, Software Engineering stream", "Dean's List, Fall 2022"],
    },
  ],
};
