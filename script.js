// ============================================
// PROJECT DATA
// Edit this array to update, add, or reorder projects.
// ============================================
const PROJECTS = [
  {
    name: "Lulu Hypermarket",
    initials: "LH",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/25/1f/2b/251f2b16-9917-2daa-6ca5-4a4c35c90e43/AppIcon-0-1x_U007epad-0-11-0-85-220-0.png/512x512bb.jpg",
    color: "linear-gradient(135deg,#fa7343,#ff9a5c)",
    category: "E-Commerce · Retail",
    region: "India",
    rating: "4.4",
    ratingCount: "1.9k ratings",
    badge: "live",
    featured: true,
    desc: "Full-scale shopping app for one of India's largest hypermarket chains — catalog browsing, cart, delivery scheduling, and checkout for thousands of SKUs.",
    highlight: "Designed and built the <strong>Lulu Happiness</strong> module — an in-app satisfaction scoring feature that captures real-time shopper feedback and feeds personalized offers back to the customer.",
    tags: ["Swift", "SwiftUI", "Firebase", "Realm", "REST"],
    url: "https://apps.apple.com/in/app/lulu-hypermarket/id6739010114"
  },
  {
    name: "Invest Qatar IPMS",
    initials: "IQ",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9d/36/db/9d36db80-8dfa-6c7d-3c5b-92c1814d3654/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-85-220.png/512x512bb.jpg",
    color: "linear-gradient(135deg,#4a5568,#718096)",
    category: "Enterprise · Fintech",
    region: "Qatar / Global",
    rating: "5.0",
    ratingCount: "govt. dashboard",
    badge: "live",
    desc: "Internal investment-portfolio dashboard for Qatar's Investment Promotion Agency, built for officials tracking live investment data securely on the move.",
    tags: ["Swift", "GraphQL", "Apollo", "Realm"],
    url: "https://apps.apple.com/us/app/invest-qatar-ipms/id6471396345"
  },
  {
    name: "Education City",
    initials: "EC",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/42/6c/b9/426cb9e9-ad3a-3b1c-18f4-59d9c92f791b/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-0-85-220.png/512x512bb.jpg",
    color: "linear-gradient(135deg,#8b5cf6,#c084fc)",
    category: "Lifestyle · EdTech",
    region: "Qatar",
    rating: "3.6",
    ratingCount: "5 ratings",
    badge: "live",
    desc: "Companion app for Qatar Foundation's Education City — class registration, event ticketing, facility booking, and campus navigation in English and Arabic.",
    tags: ["Swift", "SwiftUI", "Deep Linking", "Accessibility"],
    url: "https://apps.apple.com/in/app/education-city/id1524197304"
  },
  {
    name: "QNA News",
    initials: "QN",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5c/bc/94/5cbc9429-add3-e03c-7bb9-f34d8a8af12c/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.png/512x512bb.jpg",
    color: "linear-gradient(135deg,#0ea5e9,#38bdf8)",
    category: "News & Media",
    region: "Qatar",
    rating: "New",
    ratingCount: "5 languages",
    badge: "live",
    desc: "Official app for Qatar News Agency — real-time bulletins, category browsing, and an AI chatbot for reader queries, across five languages.",
    tags: ["Swift", "WebSocket", "OpenAI API", "Core Data"],
    url: "https://apps.apple.com/us/app/qna-news/id6738767985"
  },
  {
    name: "YallaToys",
    initials: "YT",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f3/8c/b4/f38cb4a6-8dc3-f254-8c3e-4d28e97406e4/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    color: "linear-gradient(135deg,#ec4899,#f472b6)",
    category: "E-Commerce",
    region: "MENA / Global",
    rating: "Live",
    ratingCount: "multi-region",
    badge: "live",
    desc: "Regional toy & gift marketplace supporting multiple languages, currencies, and local payment gateways across MENA storefronts.",
    tags: ["Swift", "UIKit", "GraphQL", "Localization"],
    url: "https://apps.apple.com/in/app/yallatoys-%D9%8A%D9%84%D8%A7%D8%AA%D9%88%D9%8A%D8%B2/id1250751266"
  },
  {
    name: "Mzayen",
    initials: "MZ",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b7/98/07/b7980708-a88b-bab8-a3ef-aa758ee60e89/AppIcon-0-0-1x_U007ephone-0-0-sRGB-0-85-220.jpeg/512x512bb.jpg",
    color: "linear-gradient(135deg,#22c55e,#4ade80)",
    category: "E-Commerce",
    region: "Egypt",
    rating: "Live",
    ratingCount: "Arabic-first",
    badge: "live",
    desc: "Arabic-first e-commerce app for the Egyptian market — RTL layout, local payment rails, and deal discovery built for the region.",
    tags: ["Swift", "RTL Layout", "Local Payments"],
    url: "https://apps.apple.com/eg/app/mzayen-%D9%85%D8%B2%D8%A7%D9%8A%D9%86/id6444247758"
  },
  {
    name: "KarwaChatbot",
    initials: "KC",
    color: "linear-gradient(135deg,#f59e0b,#fbbf24)",
    category: "Voice AI · Ride Booking",
    region: "Private deployment",
    rating: null,
    ratingCount: null,
    badge: "private",
    desc: "Voice-first conversational chatbot for ride booking — speech recognition, NLP-driven intent handling, and real-time driver tracking.",
    tags: ["Swift", "Speech Framework", "OpenAI API", "WebSocket"],
    url: null
  }
];

// ============================================
// SKILLS DATA
// ============================================
const SKILLS = [
  {
    title: "Languages & UI",
    items: ["Swift", "SwiftUI", "UIKit", "Objective-C", "Swift Concurrency", "Flutter"]
  },
  {
    title: "Architecture",
    items: ["MVVM", "Clean Architecture", "Coordinator Pattern", "SOLID"]
  },
  {
    title: "Data & Networking",
    items: ["GraphQL / Apollo", "REST APIs", "Firebase", "Realm", "Alamofire"]
  },
  {
    title: "Tools & Delivery",
    items: ["Xcode", "App Store Connect", "TestFlight", "Git / GitLab", "Jira"]
  },
  {
    title: "Integrations",
    items: ["Google Maps API", "OneSignal", "OpenAI APIs", "CI/CD"]
  },
  {
    title: "Leadership",
    items: ["Mentoring", "Code Review", "Technical Planning"]
  }
];

// ============================================
// RENDER
// ============================================
function starRow(rating) {
  if (!rating) return "";
  if (rating === "New" || rating === "Live") return `<span class="card__rating">${rating}</span>`;
  return `<span class="card__rating">★ ${rating}</span>`;
}

function iconMarkup(p) {
  if (p.icon) {
    return `<img class="card__icon card__icon--img" src="${p.icon}" alt="${p.name} app icon"
              onerror="this.outerHTML='<div class=&quot;card__icon&quot; style=&quot;background:${p.color}&quot;>${p.initials}</div>'">`;
  }
  return `<div class="card__icon" style="background:${p.color}">${p.initials}</div>`;
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  grid.innerHTML = PROJECTS.map(p => `
    <article class="card ${p.featured ? "card--featured" : ""}">
      <div class="card__top">
        ${iconMarkup(p)}
        <div class="card__title-group">
          <p class="card__name">${p.name}</p>
          <div class="card__meta">
            ${starRow(p.rating)}
            ${p.ratingCount ? `<span>· ${p.ratingCount}</span>` : ""}
          </div>
        </div>
      </div>

      <span class="card__badge ${p.badge === "live" ? "card__badge--live" : "card__badge--private"}">
        ${p.badge === "live" ? "● Live on App Store" : "● Private deployment"}
      </span>

      <p class="card__desc">${p.desc}</p>

      ${p.highlight ? `<div class="card__highlight">${p.highlight}</div>` : ""}

      <div class="card__tags">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>

      ${p.url
        ? `<a href="${p.url}" target="_blank" rel="noopener" class="card__link">View on App Store
             <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4 10L10 4M10 4H5M10 4V9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
           </a>`
        : `<span class="card__link" style="color:var(--mist)">${p.region}</span>`
      }
    </article>
  `).join("");
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = SKILLS.map(group => `
    <div class="skill-group">
      <p class="skill-group__title">${group.title}</p>
      <div class="skill-group__list">
        ${group.items.map(i => `<span class="chip">${i}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

renderProjects();
renderSkills();
