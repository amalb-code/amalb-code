/**
 * ============================================================================
 * PORTFOLIO CONTENT FILE
 * ============================================================================
 * Edit ONLY this file to update your portfolio text, links, projects,
 * experience, skills, and YouTube videos. You do not need to touch index.html.
 * ============================================================================
 */

const PORTFOLIO_CONTENT = {
  // 1. PERSONAL INFO & LINKS
  profile: {
    initials: "AB",
    name: "Amal Bahlouri",
    title: "AI & Automation Engineer | Full-Stack Developer",
    valueProposition:
      "I build web applications and automate workflows with n8n and AI.",
    location: "Morocco · Remote Worldwide",
    availability: "Available for Remote Freelance Projects & Collaborations",
    email: "amal.b.work@gmail.com",
    cvUrl: "assets/CV.pdf",
    languages: ["Arabic", "French", "English", "Spanish"],
    links: {
      linkedin: "https://www.linkedin.com/in/amal-bahlouri-31a33223a",
      github: "https://github.com/amalb-code",
      youtube: "https://www.youtube.com/@SuccessWay.Official",
    },
  },

  // 2. ABOUT SECTION
  about: {
    heading: "About Me",
    paragraphs: [
      "I am a Master's graduate in Computer Networks and Systems with professional experience in full-stack web development.",
      "I focus on AI and workflow automation, with hands-on experience using n8n, AI agents, webhooks, and API integrations.",
      "I am also the creator of SuccessWay, a content channel where I share practical n8n tutorials, and I keep learning by building practical projects.",
    ],
  },

  // 3. SERVICES SECTION
  services: [
    {
      title: "Workflow Automation with n8n & AI Agents",
      description:
        "Build and manage n8n workflows using webhooks, APIs, and AI agents to connect tools and automate repetitive tasks.",
    },
    {
      title: "Web Application Development",
      description:
        "Build and maintain clean, responsive, and user-friendly web applications tailored to your business needs.",
    },
    {
      title: "Video Editing",
      description:
        "Edit tech tutorials, short-form videos, and educational content using CapCut for YouTube and social media.",
    },
    {
      title: "Bug Fixing & Technical Documentation",
      description:
        "Fix issues in web apps or workflows, and write clear technical documentation.",
    },
  ],

  // 4. PROJECTS SECTION
  projectsNote: "More projects coming soon.",
  projects: [
    {
      title: "AI Email Task Manager with n8n",
      image: "assets/images/ai-email-task-manager-with-n8n.webp",
      description: `Developed an AI-powered email task management system using n8n and Google Gemini.

The workflow monitors incoming Gmail messages, prevents duplicate processing, and automatically extracts actionable tasks, including their titles, descriptions, categories, priorities and mentioned due dates.

Emails and extracted tasks are stored in Supabase and linked together.

I also developed a web dashboard with user authentication, that displays email and task statistics, task status, priorities and extracted tasks.

The workflow was tested locally using sample emails.`,
      tags: ["n8n", "Google Gemini", "Gmail", "Supabase"],
      githubUrl: "https://github.com/amalb-code/ai-email-task-manager",
    },
    {
      title: "AI Lead Qualification Automation with n8n",
      image: "assets/images/ai-lead-qualification-automation-with-n8n.webp",
      description: `Developed an AI-powered lead qualification workflow using n8n and Google Gemini. 
The automation receives lead information through a webhook, analyzes buying intent, assigns a score, and classifies leads as Cold, Warm, or SQL. 
Results are stored in Google Sheets, and an automated email notification is sent to the business owner with the lead details and AI analysis. 

Tested locally using sample data.`,
      tags: ["n8n", "Google Gemini", "Webhooks", "Google Sheets"],
      githubUrl: "https://github.com/amalb-code/ai-lead-qualification-n8n",
    },
  ],

  // 5. EXPERIENCE & EDUCATION
  experience: [
    {
      role: "Founder & Content Creator",
      company: "SuccessWay",
      period: "Jan 2026 - Present",
      description:
        "Founded SuccessWay, a digital content project focused on n8n, AI and workflow automation.",
    },
    {
      role: "Web Development & Artificial Intelligence Engineer",
      company: "Groupe OMF, Casablanca",
      period: "Jan 2025 - Aug 2026",
      bullets: [
        "Developed web applications using ASP.NET and SQL Server.",
        "Built and managed automation workflows using n8n.",
        "Integrated AI capabilities into web applications and n8n automation workflows.",
        "Identified and fixed software bugs to improve application functionality.",
        "Prepared technical documentation.",
      ],
    },
    {
      role: "Web Development Intern",
      company: "ONEE",
      period: "Feb 2023 - Jun 2023",
      description: "Development of a Purchase Contract Management Platform.",
    },
    {
      role: "Web Development Intern",
      company: "AZ Networking",
      period: "Jul 2022 - Sep 2022",
      description: "E-commerce Website Development for Computer Equipment.",
    },
    {
      role: "Web Development Intern",
      company: "AZ Networking",
      period: "May 2021 - Jul 2021",
      description: "E-learning Platform Development.",
    },
  ],

  education: [
    {
      degree: "Master's in Networks & Computer Systems",
      school: "FST Settat",
      period: "2021 - 2023",
    },
    {
      degree: "Bachelor's in Computer Engineering",
      school: "FST",
      period: "2020 - 2021",
    },
    {
      degree: "University Diploma in Mathematics, Computer Science & Physics",
      school: "FST",
      period: "2018 - 2020",
    },
    {
      degree: "Baccalaureate — Physical Sciences",
      school: "Groupe Scolaire BERRA",
      period: "2017 - 2018",
    },
  ],

  // 6. SKILLS SECTION
  skills: [
    {
      category: "Programming Technologies",
      items: ["HTML", "CSS", "Bootstrap", "JavaScript", "C#", "ASP.NET", "AJAX", "jQuery"],
    },
    {
      category: "Databases & Tools",
      items: ["SQL Server", "MySQL", "Supabase", "GitHub", "Azure DevOps"],
    },
    {
      category: "AI & Automation",
      items: [
        "n8n",
        "Workflow Automation",
        "AI Integration",
        "AI Agents",
        "Webhooks",
        "APIs",
      ],
    },
    {
      category: "Additional Skills",
      items: ["Video Editing", "CapCut", "Canva", "Figma", "Microsoft Office"],
    },
  ],

  // 7. CERTIFICATES SECTION (Sorted automatically by date in main.js)
  certificates: [
    {
      title: "n8n Quickstart Certificate",
      date: "2026-12-19", // YYYY-MM-DD for automatic sorting
      displayDate: "December 19, 2026",
      pdf: "assets/n8n_QS101_Certificate.pdf",
      image: "assets/images/n8n_QS101_Certificate.webp",
      issuer: "",
      level: "",
      credentialUrl: "",
    },
    {
      title: "EF SET Certificate",
      date: "2024-10-23", // YYYY-MM-DD for automatic sorting
      displayDate: "October 23, 2024",
      pdf: "assets/EF_SET_Certificate.pdf",
      image: "assets/images/EF_SET_Certificate.webp",
      issuer: "",
      level: "",
      credentialUrl: "",
    },
  ],

  // 8. SUCCESSWAY (YOUTUBE) SECTION
  youtube: {
    channelName: "SuccessWay",
    description:
      "I run SuccessWay, a YouTube channel where I share practical tutorials on n8n, AI, and workflow automation.",
    buttonText: "Visit SuccessWay on YouTube",
    videos: [
      {
        title: "n8n for Beginners: Create a Simple Workflow Step by Step",
        image: "assets/images/video-1.webp",
        url: "https://youtu.be/m_MYmyTAcyk?si=tP6WxnA13Uycl9dh",
      },
      {
        title: "How to Create Gemini API Key & Use It in n8n (Step by Step)",
        image: "assets/images/video-2.webp",
        url: "https://youtu.be/8kUcHJt7k0s?si=-GJMrG0gZmcqsRx8",
      },
      {
        title: "Too Many Emails? Simplify Task Management with AI Automation!",
        image: "assets/images/video3.webp",
        url: "https://youtu.be/x8NlUetrNgI?si=CH09ttxL-F3VCrZv",
      },
    ],
  },

  // 8. CONTACT SECTION
  contact: {
    heading: "Have a Project in Mind?",
    subtitle:
      "Have a workflow to automate with n8n, a web app to build, a video to edit, or bugs and documentation to handle?\nContact me to find the right solution for your project.",
    // Get a free access key at https://web3forms.com/ (no backend needed)
    web3formsAccessKey: "5f6ced57-bf11-4ac9-96ec-8c2b26a657e6",
  },
};


/**
 * ============================================================================
 * PARTICLE BACKGROUND CONFIGURATION (Easy to customize)
 * ============================================================================
 */
const PARTICLE_CONFIG = {
  desktopCount: 55,
  mobileCount: 22,
  speed: 0.35,
  connectionDistance: 130,
  mouseRadius: 120,
};

document.addEventListener("DOMContentLoaded", () => {
  const data = PORTFOLIO_CONTENT;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // ==========================================================================
  // 1. RENDER PROFILE, HERO & CV LINK
  // ==========================================================================
  document.getElementById("nav-monogram").textContent = data.profile.initials;
  document.getElementById("hero-monogram").textContent = data.profile.initials;
  document.getElementById("hero-name").textContent = data.profile.name;
  document.getElementById("hero-title").textContent = data.profile.title;
  document.getElementById("hero-availability").textContent = data.profile.availability;

  if (data.profile.cvUrl) {
    document.getElementById("hero-cv-view").href = data.profile.cvUrl;
  }

  const socialItems = [
    { label: "LinkedIn", url: data.profile.links.linkedin },
    { label: "GitHub", url: data.profile.links.github },
    { label: "YouTube", url: data.profile.links.youtube },
  ];

  const heroSocials = document.getElementById("hero-socials");
  socialItems.forEach((item) => {
    const a = el("a", "social-pill", item.label);
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    heroSocials.appendChild(a);
  });

  // ==========================================================================
  // 2. RENDER ABOUT & QUICK FACTS (No emojis)
  // ==========================================================================
  document.getElementById("about-heading").textContent = data.about.heading;
  const aboutContainer = document.getElementById("about-paragraphs");
  data.about.paragraphs.forEach((text) => {
    aboutContainer.appendChild(el("p", "", text));
  });

  const factsList = document.getElementById("about-facts");
  const facts = [
    { label: "Location", value: data.profile.location },
    { label: "Languages", isLanguages: true, value: data.profile.languages },
    { label: "Availability", value: data.profile.availability },
  ];
  facts.forEach((fact) => {
    const li = el("li", "fact-card");
    li.appendChild(el("span", "fact-label", fact.label));
    if (fact.isLanguages) {
      const chips = el("div", "lang-chips");
      fact.value.forEach((lang) => chips.appendChild(el("span", "lang-chip", lang)));
      li.appendChild(chips);
    } else {
      li.appendChild(el("span", "fact-value", fact.value));
    }
    factsList.appendChild(li);
  });

  // ==========================================================================
  // 3. RENDER SERVICES (Uniform 2x2 Grid with Icons & Accent)
  // ==========================================================================
  const serviceIcons = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/><circle cx="12" cy="12" r="3"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  ];

  const servicesGrid = document.getElementById("services-grid");
  data.services.forEach((service, idx) => {
    const card = el("article", "glass-card glass-card-hover service-card");
    const iconWrap = el("div", "service-icon-wrap");
    iconWrap.innerHTML = serviceIcons[idx % serviceIcons.length];
    card.appendChild(iconWrap);
    card.appendChild(el("h3", "", service.title));
    card.appendChild(el("p", "", service.description));
    servicesGrid.appendChild(card);
  });

  // ==========================================================================
  // 4. RENDER PROJECTS
  // ==========================================================================
  const projectsGrid = document.getElementById("projects-grid");
  data.projects.forEach((project) => {
    const card = el("article", "glass-card glass-card-hover");

    if (project.image) {
      const mediaWrap = el("div", "media-wrap");
      const img = el("img", "card-media");
      img.src = project.image;
      img.alt = project.title;
      img.loading = "lazy";
      mediaWrap.appendChild(img);
      card.appendChild(mediaWrap);
    }

    card.appendChild(el("h3", "", project.title));
    card.appendChild(el("p", "project-description", project.description));

    const tags = el("div", "tag-list");
    project.tags.forEach((t) => tags.appendChild(el("span", "tag", t)));
    card.appendChild(tags);

    const links = el("div", "project-links");
    const ghLink = el("a", "btn btn-secondary btn-sm", "View on GitHub");
    ghLink.href = project.githubUrl;
    ghLink.target = "_blank";
    ghLink.rel = "noopener noreferrer";
    links.appendChild(ghLink);

    card.appendChild(links);
    projectsGrid.appendChild(card);
  });
  document.getElementById("projects-note").textContent = data.projectsNote;

  // ==========================================================================
  // 5. RENDER EXPERIENCE & EDUCATION (with SuccessWay logo)
  // ==========================================================================
  const timeline = document.getElementById("experience-timeline");
  data.experience.forEach((item) => {
    const wrapper = el("article", "timeline-item glass-card glass-card-hover");
    wrapper.appendChild(el("span", "timeline-period", item.period));

    if (item.company.toLowerCase().includes("successway")) {
      const header = el("div", "exp-header");
      const logo = el("img", "exp-logo");
      logo.src = "assets/images/successway.png";
      logo.alt = "SuccessWay logo";
      logo.width = 34;
      logo.height = 34;
      logo.loading = "lazy";
      header.appendChild(logo);
      const textWrap = document.createElement("div");
      textWrap.appendChild(el("h3", "timeline-role", item.role));
      textWrap.appendChild(el("p", "timeline-company", item.company));
      header.appendChild(textWrap);
      wrapper.appendChild(header);
    } else {
      wrapper.appendChild(el("h3", "timeline-role", item.role));
      wrapper.appendChild(el("p", "timeline-company", item.company));
    }

    if (item.bullets && item.bullets.length > 0) {
      const ul = el("ul", "exp-bullets");
      item.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
      wrapper.appendChild(ul);
    } else if (item.description) {
      wrapper.appendChild(el("p", "", item.description));
    }

    timeline.appendChild(wrapper);
  });

  const eduGrid = document.getElementById("education-grid");
  data.education.forEach((edu) => {
    const card = el("article", "glass-card glass-card-hover");
    card.appendChild(el("span", "timeline-period", edu.period));
    card.appendChild(el("h4", "timeline-role", edu.degree));
    card.appendChild(el("p", "timeline-company", edu.school));
    eduGrid.appendChild(card);
  });

  // ==========================================================================
  // 6. RENDER SKILLS (Inline Monochrome SVG)
  // ==========================================================================
  const skillSvg = `<svg class="skill-svg" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1l2.2 4.5 5 .7-3.6 3.5.9 5L8 12.4 3.5 14.7l.9-5L.8 6.2l5-.7L8 1z"/></svg>`;
  const skillsGrid = document.getElementById("skills-grid");
  data.skills.forEach((group) => {
    const card = el("article", "glass-card glass-card-hover");
    card.appendChild(el("h3", "", group.category));
    const list = el("div", "tag-list");
    group.items.forEach((skill) => {
      const chip = el("span", "tag");
      chip.innerHTML = `${skillSvg}<span>${skill}</span>`;
      list.appendChild(chip);
    });
    card.appendChild(list);
    skillsGrid.appendChild(card);
  });

  // ==========================================================================
  // 6b. RENDER CERTIFICATES (Auto-sorted most recent to oldest)
  // ==========================================================================
  const certsGrid = document.getElementById("certificates-grid");
  if (certsGrid && Array.isArray(data.certificates)) {
    const sortedCerts = [...data.certificates].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    sortedCerts.forEach((cert) => {
      const card = el("a", "glass-card glass-card-hover cert-card");
      card.href = cert.pdf;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.setAttribute("aria-label", `Open ${cert.title} PDF in a new tab`);

      const mediaWrap = el("div", "cert-media-wrap");
      const img = el("img", "cert-media");
      img.src = cert.image;
      img.alt = `Preview of the ${cert.title}`;
      img.width = 800;
      img.height = 600;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        mediaWrap.innerHTML = "";
        mediaWrap.appendChild(el("div", "cert-fallback", cert.title));
      });
      mediaWrap.appendChild(img);
      card.appendChild(mediaWrap);

      card.appendChild(el("span", "cert-date", cert.displayDate));
      card.appendChild(el("h3", "", cert.title));

      // Only render optional fields if they are non-empty
      if (cert.issuer) card.appendChild(el("p", "cert-meta", cert.issuer));
      if (cert.level) card.appendChild(el("p", "cert-meta", cert.level));

      const linkRow = el("span", "cert-link");
      linkRow.innerHTML = `<span>View certificate</span> <span aria-hidden="true">↗</span>`;
      card.appendChild(linkRow);

      certsGrid.appendChild(card);
    });
  }

  // ==========================================================================
  // 7. RENDER SUCCESSWAY YOUTUBE (Clickable Thumbnails + YouTube Logo)
  // ==========================================================================
  const ytSvg = `<svg class="yt-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`;

  document.getElementById("youtube-title").textContent = data.youtube.channelName;
  document.getElementById("youtube-description").textContent = data.youtube.description;
  document.getElementById("youtube-channel-btn-text").textContent = data.youtube.buttonText;
  document.getElementById("youtube-channel-btn").href = data.profile.links.youtube;

  const videosGrid = document.getElementById("youtube-videos-grid");
  data.youtube.videos.forEach((video) => {
    const card = el("article", "glass-card glass-card-hover video-card");
    if (video.image) {
      const mediaLink = el("a", "media-wrap");
      mediaLink.href = video.url;
      mediaLink.target = "_blank";
      mediaLink.rel = "noopener noreferrer";
      mediaLink.setAttribute("aria-label", `Watch ${video.title} on YouTube`);

      const img = el("img", "card-media");
      img.src = video.image;
      img.alt = video.title;
      img.loading = "lazy";
      mediaLink.appendChild(img);

      const overlay = el("div", "play-overlay");
      overlay.appendChild(el("span", "play-icon", "▶"));
      mediaLink.appendChild(overlay);
      card.appendChild(mediaLink);
    }
    card.appendChild(el("h3", "", video.title));

    const link = el("a", "btn btn-secondary btn-sm");
    link.href = video.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = `${ytSvg}<span>Watch on YouTube</span>`;
    card.appendChild(link);
    videosGrid.appendChild(card);
  });

  // ==========================================================================
  // 8. RENDER CONTACT & FOOTER
  // ==========================================================================
  document.getElementById("contact-heading").textContent = data.contact.heading;
  document.getElementById("contact-subtitle").textContent = data.contact.subtitle;
  document.getElementById("web3forms-key").value = data.contact.web3formsAccessKey;

  const emailLink = document.getElementById("contact-email-link");
  emailLink.href = `mailto:${data.profile.email}`;
  emailLink.textContent = data.profile.email;

  document.getElementById("footer-year").textContent = new Date().getFullYear();
  document.getElementById("footer-name").textContent = data.profile.name;

  // ==========================================================================
  // 9. MOBILE FULL-SCREEN MENU (Focus Trap, Escape, Body Lock)
  // ==========================================================================
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = mobileMenu.querySelectorAll("a, button");

  function openMobileMenu() {
    mobileMenu.hidden = false;
    requestAnimationFrame(() => mobileMenu.classList.add("open"));
    document.body.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuClose.focus();
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    setTimeout(() => {
      mobileMenu.hidden = true;
    }, 250);
    menuToggle.focus();
  }

  menuToggle.addEventListener("click", openMobileMenu);
  menuClose.addEventListener("click", closeMobileMenu);
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileMenu));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileMenu.hidden) closeMobileMenu();
    if (e.key === "Tab" && !mobileMenu.hidden) {
      const first = mobileLinks[0];
      const last = mobileLinks[mobileLinks.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // ==========================================================================
  // 10. SCROLL PROGRESS, TIMELINE FILL, NAVBAR HIDE/SHOW & SLIDING INDICATOR
  // ==========================================================================
  const header = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const timelineProgress = document.getElementById("timeline-progress");
  const navIndicator = document.getElementById("nav-indicator");
  const navItems = document.querySelectorAll(".nav-link");
  let lastScrollY = window.scrollY;

  function moveIndicator(activeLink) {
    if (!activeLink || !navIndicator) return;
    navIndicator.style.width = `${activeLink.offsetWidth}px`;
    navIndicator.style.left = `${activeLink.offsetLeft}px`;
    navIndicator.style.opacity = "1";
  }

  window.addEventListener(
    "scroll",
    () => {
      const currentY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        scrollProgress.style.width = `${(currentY / docHeight) * 100}%`;
      }

      if (currentY > 140 && currentY > lastScrollY) {
        header.classList.add("nav-hidden");
      } else {
        header.classList.remove("nav-hidden");
      }
      lastScrollY = currentY;

      if (timeline && timelineProgress) {
        const rect = timeline.getBoundingClientRect();
        const viewMid = window.innerHeight * 0.65;
        const progress = Math.min(Math.max((viewMid - rect.top) / rect.height, 0), 1);
        timelineProgress.style.height = `${progress * 100}%`;
      }
    },
    { passive: true }
  );

  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          const id = entry.target.getAttribute("id");
          navItems.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", isActive);
            if (isActive) moveIndicator(link);
          });
        }
      });
    },
    { threshold: 0.2 }
  );
  sections.forEach((sec) => observer.observe(sec));

  // ==========================================================================
  // 11. CONTACT FORM VALIDATION, CHARACTER COUNTER & WEB3FORMS SUBMISSION
  // ==========================================================================
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("form-submit-btn");
  const statusEl = document.getElementById("form-status");
  const messageInput = document.getElementById("message");
  const charCounter = document.getElementById("char-counter");
  const serviceSelect = document.getElementById("service");
  const otherServiceGroup = document.getElementById("other-service-group");
  const otherServiceInput = document.getElementById("other-service");
  let lastSubmittedAt = 0;

  // Show/hide "Other" service specification field
  serviceSelect.addEventListener("change", () => {
    const isOther = serviceSelect.value === "Other";
    otherServiceGroup.hidden = !isOther;
    otherServiceInput.required = isOther;
    if (!isOther) {
      otherServiceInput.value = "";
      setError(otherServiceInput, "other-service-error", "");
    } else {
      otherServiceInput.focus();
    }
  });

  // Live character counter
  messageInput.addEventListener("input", () => {
    charCounter.textContent = `${messageInput.value.length} / 1500`;
  });

  function setError(input, errorId, msg) {
    const errEl = document.getElementById(errorId);
    if (msg) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      if (errEl) errEl.textContent = msg;
    } else {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      if (errEl) errEl.textContent = "";
    }
    return !msg;
  }

  function validateField(input) {
    const val = input.value.trim();
    if (input.id === "name") {
      return setError(input, "name-error", val ? "" : "Please enter your full name.");
    }
    if (input.id === "email") {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      return setError(input, "email-error", emailOk ? "" : "Please enter a valid email address.");
    }
    if (input.id === "phone") {
      if (!val) return setError(input, "phone-error", "");
      const phoneOk = /^[+\d\s()-]{6,25}$/.test(val);
      return setError(input, "phone-error", phoneOk ? "" : "Please enter a valid phone number.");
    }
    if (input.id === "location") {
      return setError(input, "location-error", val ? "" : "Please enter your city and country.");
    }
    if (input.id === "service") {
      return setError(input, "service-error", val ? "" : "Please select a service.");
    }
    if (input.id === "other-service" && !otherServiceGroup.hidden) {
      return setError(input, "other-service-error", val ? "" : "Please specify the service you need.");
    }
    if (input.id === "message") {
      if (val.length < 20) {
        return setError(input, "message-error", "Please enter at least 20 characters.");
      }
      return setError(input, "message-error", "");
    }
    return true;
  }

  ["name", "email", "phone", "location", "service", "other-service", "message"].forEach((id) => {
    const field = document.getElementById(id);
    field.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.className = "form-status";
    statusEl.textContent = "";

    // Validate all required/validated fields and focus the first invalid one
    const fieldsToCheck = ["name", "email", "phone", "location", "service", "other-service", "message"].map((id) =>
      document.getElementById(id)
    );
    let firstInvalid = null;
    fieldsToCheck.forEach((field) => {
      if (!validateField(field) && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Simple 30-second client-side rate limit
    const now = Date.now();
    if (now - lastSubmittedAt < 30000) {
      statusEl.classList.add("is-error");
      statusEl.textContent = "Please wait 30 seconds before sending another message.";
      return;
    }

    const key = document.getElementById("web3forms-key").value;
    if (!key || key === "YOUR_WEB3FORMS_ACCESS_KEY") {
      statusEl.classList.add("is-error");
      statusEl.innerHTML = `Form is not configured yet. Please email me directly at <a href="mailto:${data.profile.email}">${data.profile.email}</a>.`;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (response.ok && result.success) {
        lastSubmittedAt = Date.now();
        statusEl.classList.add("is-success");
        statusEl.textContent = "Thank you! Your message has been sent.";
        form.reset();
        charCounter.textContent = "0 / 1500";
      } else {
        statusEl.classList.add("is-error");
        statusEl.innerHTML = `Something went wrong. Please email me directly at <a href="mailto:${data.profile.email}">${data.profile.email}</a>.`;
      }
    } catch {
      statusEl.classList.add("is-error");
      statusEl.innerHTML = `Network error. Please email me directly at <a href="mailto:${data.profile.email}">${data.profile.email}</a>.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send message";
    }
  });

  // ==========================================================================
  // 12. INTERACTIVE CONSTELLATION CANVAS BACKGROUND
  // ==========================================================================
  const canvas = document.getElementById("bg-canvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let animId = null;
    const mouse = { x: null, y: null };
    const rgb = "232, 69, 111";

    function initCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? PARTICLE_CONFIG.mobileCount : PARTICLE_CONFIG.desktopCount;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * PARTICLE_CONFIG.speed,
        vy: (Math.random() - 0.5) * PARTICLE_CONFIG.speed,
        r: Math.random() * 1.6 + 0.8,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < PARTICLE_CONFIG.mouseRadius && dist > 0) {
            p.x -= (dx / dist) * 0.4;
            p.y -= (dy / dist) * 0.4;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.35)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < PARTICLE_CONFIG.connectionDistance) {
            const alpha = (1 - dist / PARTICLE_CONFIG.connectionDistance) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    }

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initCanvas, 200);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && animId) {
        cancelAnimationFrame(animId);
        animId = null;
      } else if (!document.hidden && !animId) {
        draw();
      }
    });

    // Start canvas after first paint so it never blocks initial load
    const startCanvas = () => {
      initCanvas();
      draw();
    };
    if ("requestIdleCallback" in window) {
      requestIdleCallback(startCanvas, { timeout: 500 });
    } else {
      setTimeout(startCanvas, 150);
    }
  }
});
