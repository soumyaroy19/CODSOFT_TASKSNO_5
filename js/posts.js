// Blog posts dataset used across homepage and detail view
const BLOG_POSTS = [
  {
    id: 1,
    slug: "clean-css-layouts-without-frameworks",
    title: "Building Clean, Responsive Layouts With Modern CSS Alone",
    excerpt:
      "You don't always need a heavy utility framework to ship fast, responsive interfaces. Learn how CSS Grid, Flexbox, and custom properties keep styles simple and maintainable.",
    category: "Technology",
    tags: ["CSS", "Web Design", "Frontend"],
    author: "Aarav Mehta",
    date: "2026-11-28",
    readTime: "5 min read",
    image: "assets/images/post-1.svg",
    imageAlt: "Illustration of a clean responsive grid layout",
    featured: true,
    content: [
      {
        type: "p",
        text: "Modern CSS has quietly become one of the most capable layout engines ever built. Features that once required JavaScript calculations or hundreds of utility classes now take just a handful of readable lines."
      },
      {
        type: "h2",
        text: "Start With Fluid Grids"
      },
      {
        type: "p",
        text: "Instead of writing brittle media queries for every screen width, CSS Grid's auto-fit and minmax() functions let cards wrap naturally as viewport space changes."
      },
      {
        type: "code",
        text: ".card-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 1.5rem;\n}"
      },
      {
        type: "h2",
        text: "Use Custom Properties for Themes"
      },
      {
        type: "p",
        text: "CSS variables make dark mode and spacing consistency straightforward. Define your surface, text, and border tokens once at :root, then override only the color values when a dark theme attribute is active."
      },
      {
        type: "blockquote",
        text: "Simplicity is about subtracting the obvious and adding the meaningful. Good CSS stays out of your way."
      },
      {
        type: "ul",
        items: [
          "Prefer relative units like rem for typography and spacing.",
          "Limit line length to 65–75 characters for comfortable reading.",
          "Test keyboard navigation and focus states early."
        ]
      }
    ]
  },
  {
    id: 2,
    slug: "typography-rules-for-long-form-reading",
    title: "Typography Rules That Make Articles Effortless to Read",
    excerpt:
      "Great content still struggles if readers squint at cramped lines. Here are five practical typography adjustments that immediately improve readability.",
    category: "Design",
    tags: ["Typography", "UX", "Readability"],
    author: "Nisha Kapoor",
    date: "2026-11-24",
    readTime: "4 min read",
    image: "assets/images/post-2.svg",
    imageAlt: "Illustration representing balanced editorial typography",
    featured: true,
    content: [
      {
        type: "p",
        text: "When visitors land on a blog post, typography does 90% of the visual work. Before anyone reads your argument, their eyes judge whether the page feels calm and inviting or crowded and tiring."
      },
      {
        type: "h2",
        text: "1. Give Body Text Room to Breathe"
      },
      {
        type: "p",
        text: "Aim for a base font size between 16px and 19px on desktop, paired with a generous line height around 1.65 to 1.75. Tightly packed paragraphs make even short essays feel like dense legal documents."
      },
      {
        type: "h2",
        text: "2. Control the Measure"
      },
      {
        type: "p",
        text: "If a sentence stretches across a 1440px monitor, the reader loses their place jumping back to the next line. Setting max-width: 68ch on the article body keeps eye travel comfortable on every screen."
      },
      {
        type: "ul",
        items: [
          "Keep clear contrast between headings and body copy.",
          "Use soft neutral backgrounds instead of harsh pure black or glaring white.",
          "Break long sections with subheadings every 2–3 paragraphs."
        ]
      }
    ]
  },
  {
    id: 3,
    slug: "small-daily-habits-for-focused-work",
    title: "Small Daily Habits That Protect Deep Focus",
    excerpt:
      "Productivity doesn't require complex apps or rigid 5 AM routines. Three lightweight habits help you finish meaningful work before noon.",
    category: "Productivity",
    tags: ["Focus", "Habits", "Workflow"],
    author: "Rohan Verma",
    date: "2026-11-19",
    readTime: "6 min read",
    image: "assets/images/post-3.svg",
    imageAlt: "Minimal checklist illustration showing completed tasks",
    featured: false,
    content: [
      {
        type: "p",
        text: "Most productivity advice adds more overhead than the work itself. Complex dashboards and color-coded calendars often turn into another form of procrastination."
      },
      {
        type: "h2",
        text: "Pick One Anchor Task the Night Before"
      },
      {
        type: "p",
        text: "Before shutting down your laptop, write a single sentence describing the most important outcome for tomorrow morning. When you sit down the next day, you skip decision fatigue and start immediately."
      },
      {
        type: "blockquote",
        text: "Clarity at the start of the day is worth twice as much as speed in the afternoon."
      },
      {
        type: "h2",
        text: "Batch Notifications Instead of Chasing Them"
      },
      {
        type: "p",
        text: "Checking chat or email every five minutes fractures attention. Close extra tabs for 45-minute blocks, then review messages in one deliberate sweep."
      }
    ]
  },
  {
    id: 4,
    slug: "writing-maintainable-vanilla-javascript",
    title: "Why Vanilla JavaScript Still Shines for Content Sites",
    excerpt:
      "For blogs, portfolios, and documentation sites, plain JavaScript delivers instant loads and zero build headaches. Here is how to keep it tidy.",
    category: "Technology",
    tags: ["JavaScript", "Performance", "Frontend"],
    author: "Aarav Mehta",
    date: "2026-11-14",
    readTime: "5 min read",
    image: "assets/images/post-4.svg",
    imageAlt: "Minimal code editor window illustration",
    featured: false,
    content: [
      {
        type: "p",
        text: "Single-page frameworks are fantastic for complex web applications, yet content-focused websites rarely need kilobytes of runtime hydration just to filter cards or toggle a theme."
      },
      {
        type: "h2",
        text: "Keep State Predictable"
      },
      {
        type: "p",
        text: "Even without a framework, keeping a single state object—holding the active category, search query, and visible post count—makes DOM updates easy to reason about."
      },
      {
        type: "code",
        text: "const state = {\n  category: 'All',\n  tag: null,\n  query: '',\n  visibleCount: 6\n};"
      },
      {
        type: "p",
        text: "Whenever an input changes, update the state and call a single render function. Your UI stays synchronized without scattered event spaghetti."
      }
    ]
  },
  {
    id: 5,
    slug: "digital-minimalism-for-calmer-evenings",
    title: "Practicing Digital Minimalism for Calmer Evenings",
    excerpt:
      "Stepping back from constant feeds doesn't mean quitting technology. Simple boundaries help turn evenings back into genuine rest.",
    category: "Lifestyle",
    tags: ["Minimalism", "Wellness", "Balance"],
    author: "Maya Nair",
    date: "2026-11-09",
    readTime: "4 min read",
    image: "assets/images/post-5.svg",
    imageAlt: "Warm minimalist heart and calm evening illustration",
    featured: false,
    content: [
      {
        type: "p",
        text: "Our devices are engineered to fill every quiet gap in the day. Waiting in line, riding an elevator, or winding down before sleep easily turns into mindless scrolling."
      },
      {
        type: "h2",
        text: "Leave the Charger Outside the Bedroom"
      },
      {
        type: "p",
        text: "Replacing your phone alarm with a simple bedside clock removes the temptation to scroll late at night or check notifications the second you wake up."
      },
      {
        type: "ul",
        items: [
          "Turn off non-human notifications like promotional alerts and badges.",
          "Keep a paper book or notebook within reach on the couch.",
          "Take a 20-minute evening walk without podcasts or music."
        ]
      }
    ]
  },
  {
    id: 6,
    slug: "designing-accessible-color-palettes",
    title: "Designing Accessible Color Palettes for Light and Dark Modes",
    excerpt:
      "Dark mode is more than inverting black and white. Learn how to pick balanced surface tones and readable contrast ratios across themes.",
    category: "Design",
    tags: ["Accessibility", "Dark Mode", "UI"],
    author: "Nisha Kapoor",
    date: "2026-11-03",
    readTime: "5 min read",
    image: "assets/images/post-6.svg",
    imageAlt: "Clean UI card layout showing color hierarchy",
    featured: false,
    content: [
      {
        type: "p",
        text: "Pure #000000 backgrounds paired with #FFFFFF text often create harsh glare for readers with astigmatism. Softening both ends of the contrast scale feels noticeably gentler."
      },
      {
        type: "h2",
        text: "Layer Surfaces With Subtle Steps"
      },
      {
        type: "p",
        text: "In light mode, drop shadows separate cards from the page. In dark mode, shadows disappear, so step card backgrounds slightly lighter than the main canvas and use subtle borders."
      },
      {
        type: "blockquote",
        text: "Good contrast ensures everyone can read comfortably, whether outdoors in bright sunlight or indoors late at night."
      }
    ]
  },
  {
    id: 7,
    slug: "time-blocking-without-burnout",
    title: "Flexible Time Blocking Without the Burnout",
    excerpt:
      "Rigid minute-by-minute schedules collapse the moment an unexpected meeting arrives. Here is a forgiving way to structure your week.",
    category: "Productivity",
    tags: ["Planning", "Time Management", "Workflow"],
    author: "Rohan Verma",
    date: "2026-10-27",
    readTime: "4 min read",
    image: "assets/images/post-7.svg",
    imageAlt: "Minimal clock illustration representing balanced time",
    featured: false,
    content: [
      {
        type: "p",
        text: "Traditional time blocking looks impressive on paper until real life interrupts at 10:15 AM. Once one block slips, the rest of the schedule falls like dominoes."
      },
      {
        type: "h2",
        text: "Use Broad Theme Blocks Instead"
      },
      {
        type: "p",
        text: "Group your day into three flexible zones: Maker Time in the morning, Collaboration around midday, and Admin Wrap-Up before finishing. Leave 20% of your day unscheduled as buffer space."
      },
      {
        type: "p",
        text: "When surprises appear, they land in the buffer rather than derailing your creative work."
      }
    ]
  },
  {
    id: 8,
    slug: "web-performance-checklist-for-2026",
    title: "A Practical Web Performance Checklist for Fast Sites",
    excerpt:
      "Fast websites respect users' time and battery life. Focus on image sizing, clean assets, and avoiding layout shifts before chasing micro-optimizations.",
    category: "Technology",
    tags: ["Performance", "Web", "Frontend"],
    author: "Aarav Mehta",
    date: "2026-10-21",
    readTime: "6 min read",
    image: "assets/images/post-8.svg",
    imageAlt: "Bar chart trending upward representing speed metrics",
    featured: false,
    content: [
      {
        type: "p",
        text: "Speed is a design feature. Even a visually polished blog feels sluggish if images pop in late or scripts block rendering."
      },
      {
        type: "ul",
        items: [
          "Always specify image aspect ratios or dimensions to prevent layout shift.",
          "Lazy-load below-the-fold images with loading='lazy'.",
          "Keep JavaScript lean and defer non-critical work.",
          "Use lightweight vector graphics for diagrams and illustrations."
        ]
      },
      {
        type: "p",
        text: "Fixing those fundamentals handles 80% of real-world performance bottlenecks on content websites."
      }
    ]
  },
  {
    id: 9,
    slug: "weekend-reading-rituals-that-stick",
    title: "Building a Weekend Reading Ritual That Actually Sticks",
    excerpt:
      "Finishing more books isn't about speed-reading tricks—it's about pairing reading with a relaxing routine you genuinely look forward to.",
    category: "Lifestyle",
    tags: ["Reading", "Habits", "Balance"],
    author: "Maya Nair",
    date: "2026-10-15",
    readTime: "4 min read",
    image: "assets/images/post-9.svg",
    imageAlt: "Minimal book cover and reading card illustration",
    featured: false,
    content: [
      {
        type: "p",
        text: "Many people buy books with enthusiasm, only to leave them stacked beside a lamp for months. The missing piece is rarely willpower—it's environment."
      },
      {
        type: "h2",
        text: "Pair Reading With Coffee or Tea"
      },
      {
        type: "p",
        text: "Linking 25 minutes of reading to your Saturday morning drink turns it into a pleasant ritual rather than an item on a self-improvement checklist."
      },
      {
        type: "p",
        text: "And if a book stops holding your interest after fifty pages, allow yourself to set it aside and pick up something you truly enjoy."
      }
    ]
  }
];
