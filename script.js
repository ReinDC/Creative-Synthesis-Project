const traditions = {
  christianity: {
    index: "01",
    name: "Christianity",
    lead:
      "Christians place their faith in one God and center their lives on Jesus Christ: his life, death, and resurrection.",
    sources: "The Bible and the tradition of Christian communities",
    practices: "Prayer, worship, sacrament, service, and love of neighbor",
    gift: "Hope shaped by grace, reconciliation, and self-giving love",
  },
  islam: {
    index: "02",
    name: "Islam",
    lead:
      "Muslims worship the one God (Allah in Arabic) and seek to live in faithful submission to God’s guidance.",
    sources: "The Qur’an, with the Sunnah and the living work of interpretation",
    practices: "The Five Pillars: witness, prayer, almsgiving, fasting, and pilgrimage",
    gift: "Disciplined devotion, generosity, community, and trust in God",
  },
  judaism: {
    index: "03",
    name: "Judaism",
    lead:
      "Jewish life is shaped by covenant with the one God, a people’s long history, and the continuing interpretation of Torah.",
    sources: "The Hebrew Bible, especially Torah, and the rabbinic tradition",
    practices: "Prayer, study, Sabbath, festivals, ethical action, and communal life",
    gift: "Faithful remembrance, argument as devotion, justice, and responsibility",
  },
  hindu: {
    index: "04",
    name: "Hinduism",
    lead:
      "Hinduism holds a rich diversity of beliefs about ultimate reality, divine presence, the self, duty, and liberation.",
    sources: "The Vedas, Upanishads, Bhagavad Gita, epics, Puranas, and more",
    practices: "Devotion, worship, meditation, study, pilgrimage, service, and yoga",
    gift: "Many disciplined paths toward truth, freedom, duty, and spiritual insight",
  },
  buddhist: {
    index: "05",
    name: "Buddhism",
    lead:
      "Buddhism follows the Buddha’s teaching on suffering, its causes, and the path toward awakening and liberation.",
    sources: "Many canons and teachings, including texts such as the Dhammapada",
    practices: "Ethical conduct, meditation, wisdom, compassion, and the Eightfold Path",
    gift: "Attentive compassion, non-attachment, insight, and the easing of suffering",
  },
  other: {
    index: "06",
    name: "Other religions",
    lead:
      "The world includes many other religious and spiritual traditions, such as Sikhism, Jainism, the Bahá’í Faith, Shinto, Indigenous traditions, and others. Each has its own identity.",
    sources: "Distinct scriptures, oral traditions, teachings, and community wisdom",
    practices: "Prayer, meditation, ritual, service, pilgrimage, ethical living, and communal memory",
    gift: "Further ways of understanding faith, identity, responsibility, and the sacred",
  },
};

const compassDirections = {
  ask: {
    label: "Begin by asking",
    text: "“What does this belief or practice mean to you, not just to an observer?”",
  },
  listen: {
    label: "Listen to understand",
    text: "“What part of your answer do I need to hear twice before I respond?”",
  },
  difference: {
    label: "Name difference honestly",
    text: "“Where do our convictions genuinely differ, and how can dignity remain non-negotiable?”",
  },
  act: {
    label: "Find shared work",
    text: "“What good can we protect together without pretending we have the same reasons?”",
  },
};

const conversationPrompts = [
  "What hope from your tradition helps you remain open when trust is difficult?",
  "Which practice has shaped how you care for someone outside your community?",
  "What do people often misunderstand about your beliefs or about your questions?",
  "Where does your tradition ask you to protect another person’s dignity?",
  "What difference between us should be understood rather than solved?",
  "What act of justice could we begin together this week?",
];

const methodSteps = {
  see: {
    verb: "See / listen",
    title: "Stay with the person’s reality.",
    body:
      "Notice who was harmed, who had power, who stayed silent, and what assumptions were made. Ask the classmate what they experienced and what support they want. Do not decide for them.",
    question: "What can you learn that is unavailable from a distance?",
  },
  judge: {
    verb: "Judge / discern",
    title: "Test the moment against dignity.",
    body:
      "Ask what conscience, faith, human rights, and the common good demand. Discern with the affected person, not over them. A joke stops being harmless when it makes someone’s belonging conditional.",
    question: "Which response protects dignity without creating another target?",
  },
  act: {
    verb: "Act / repair",
    title: "Move in solidarity, not as a savior.",
    body:
      "Interrupt the mockery without humiliating anyone. Check in privately, follow the classmate’s lead, and help create a safer conversation with clear boundaries and accountable support.",
    question: "What changes the conditions, not only this single moment?",
  },
};

const issues = {
  peace: {
    label: "Shared work 01",
    word: "PEACE",
    title: "Refuse the easy enemy.",
    body:
      "Religion can be entangled with violence, but so can nationalism, political power, fear, inequality, and secular ideologies. Honest peacemaking condemns harm without reducing whole communities to a single cause or stereotype.",
    practice:
      "Replace “What is wrong with them?” with “What history, harm, belief, and power are operating here, and whose safety comes first?”",
  },
  racism: {
    label: "Shared work 02",
    word: "DIGNITY",
    title: "Make solidarity cross borders.",
    body:
      "Racism is not confined to one nation. It turns visible difference into vulnerability and denies full participation. Faithful solidarity insists that no racial, ethnic, or religious community be treated as less worthy of safety or belonging.",
    practice:
      "Listen to the people most affected, challenge prejudice inside your own community, and support structures that make participation and accountability real.",
  },
  climate: {
    label: "Shared work 03",
    word: "HOME",
    title: "Care for the home we share.",
    body:
      "Climate harm crosses religious and national borders, yet its heaviest burdens fall on vulnerable communities. Stewardship joins reverence with responsibility: care for creation, human dignity, and future generations belong together.",
    practice:
      "Choose one local effort involving energy, food, transport, disaster readiness, or habitat, and invite different faith communities to contribute their own reasons and resources.",
  },
};

const menuButton = document.querySelector(".menu-button");
const siteNavigation = document.querySelector(".site-nav");
const siteHeader = document.querySelector(".site-header");

let headerFrame;

const updateStretchingHeader = () => {
  if (!siteHeader) return;

  const pageHeight = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1,
  );
  const progress = Math.min(Math.max(window.scrollY / pageHeight, 0), 1);
  const isMobile = window.innerWidth <= 820;
  const startWidth = isMobile
    ? window.innerWidth - 32
    : Math.min(window.innerWidth - 48, 1240);
  const endWidth = window.innerWidth - (isMobile ? 8 : 16);
  const currentWidth = startWidth + (endWidth - startWidth) * progress;

  siteHeader.style.setProperty("--header-width", `${Math.round(currentWidth)}px`);
  siteHeader.style.setProperty("--scroll-progress", progress.toFixed(4));
  siteHeader.style.setProperty(
    "--header-surface",
    Math.min(progress * 2.4, 0.94).toFixed(3),
  );
  siteHeader.style.setProperty(
    "--header-blur",
    `${Math.min(progress * 28, 18).toFixed(1)}px`,
  );
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
};

const requestHeaderUpdate = () => {
  if (headerFrame) return;

  headerFrame = requestAnimationFrame(() => {
    updateStretchingHeader();
    headerFrame = undefined;
  });
};

window.addEventListener("scroll", requestHeaderUpdate, { passive: true });
window.addEventListener("resize", requestHeaderUpdate);
updateStretchingHeader();

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  siteNavigation.classList.toggle("is-open", !isOpen);
  document.body.style.overflow = isOpen ? "" : "hidden";
});

siteNavigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    siteNavigation.classList.remove("is-open");
    document.body.style.overflow = "";
  });
});

const activateTab = (tabs, activeTab) => {
  tabs.forEach((tab) => {
    const isActive = tab === activeTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
};

const supportArrowKeys = (tabs, callback) => {
  tabs.forEach((tab, index) => {
    tab.addEventListener("keydown", (event) => {
      const verticalKeys = ["ArrowDown", "ArrowUp"];
      const horizontalKeys = ["ArrowRight", "ArrowLeft"];
      if (![...verticalKeys, ...horizontalKeys, "Home", "End"].includes(event.key)) {
        return;
      }

      event.preventDefault();
      let nextIndex = index;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      }
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      }
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;

      tabs[nextIndex].focus();
      callback(tabs[nextIndex]);
    });
  });
};

const traditionTabs = [...document.querySelectorAll(".tradition-tab")];
const traditionPanel = document.querySelector(".tradition-panel");

const renderTradition = (tab) => {
  const data = traditions[tab.dataset.tradition];
  if (!data || !traditionPanel) return;

  activateTab(traditionTabs, tab);
  traditionPanel.setAttribute("aria-labelledby", tab.id);
  traditionPanel.innerHTML = `
    <div class="panel-index" aria-hidden="true">${data.index}</div>
    <p class="panel-label">A careful beginning</p>
    <h3>${data.name}</h3>
    <p class="panel-lead">${data.lead}</p>
    <dl class="belief-details">
      <div>
        <dt>Sacred sources</dt>
        <dd>${data.sources}</dd>
      </div>
      <div>
        <dt>Practices to notice</dt>
        <dd>${data.practices}</dd>
      </div>
      <div>
        <dt>A gift for the table</dt>
        <dd>${data.gift}</dd>
      </div>
    </dl>
    <p class="panel-note">
      This is an introduction, not a definition. Every tradition contains many
      communities, interpretations, and lived experiences.
    </p>
  `;
  traditionPanel.classList.remove("panel-swap");
  requestAnimationFrame(() => traditionPanel.classList.add("panel-swap"));
};

traditionTabs.forEach((tab) => tab.addEventListener("click", () => renderTradition(tab)));
supportArrowKeys(traditionTabs, renderTradition);

const compassButtons = [...document.querySelectorAll(".compass-button")];
const compassOutput = document.querySelector(".compass-output");
const compassCard = document.querySelector(".compass-card");
const compass = document.querySelector(".compass");

compassButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const data = compassDirections[button.dataset.compass];
    if (!data || !compassOutput || !compassCard || !compass) return;

    const isFirstSelection = !compassCard.classList.contains("has-selection");
    const startingBox = isFirstSelection ? compass.getBoundingClientRect() : null;

    compassButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    compassCard.classList.add("has-selection");
    compassOutput.hidden = false;
    compass.dataset.direction = button.dataset.compass;
    compassOutput.innerHTML = `
      <p class="output-label">${data.label}</p>
      <blockquote>${data.text}</blockquote>
    `;

    if (
      startingBox &&
      typeof compass.animate === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const endingBox = compass.getBoundingClientRect();
      const offsetX = startingBox.left - endingBox.left;
      const offsetY = startingBox.top - endingBox.top;
      const scale = startingBox.width / endingBox.width;

      compass.animate(
        [
          {
            transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
            transformOrigin: "center",
          },
          {
            transform: "translate(0, 0) scale(1)",
            transformOrigin: "center",
          },
        ],
        {
          duration: 650,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
    }

    compassOutput.classList.remove("panel-swap");
    requestAnimationFrame(() => compassOutput.classList.add("panel-swap"));
  });
});

let promptIndex = 0;
const promptButton = document.querySelector(".prompt-button");
const promptQuestion = document.querySelector(".prompt-question");
const promptCount = document.querySelector(".prompt-count span");

promptButton?.addEventListener("click", () => {
  promptIndex = (promptIndex + 1) % conversationPrompts.length;
  promptQuestion.textContent = conversationPrompts[promptIndex];
  promptCount.textContent = String(promptIndex + 1);
  promptQuestion.classList.remove("panel-swap");
  requestAnimationFrame(() => promptQuestion.classList.add("panel-swap"));
});

const methodTabs = [...document.querySelectorAll(".method-tab")];
const methodPanel = document.querySelector(".method-panel");

const renderMethod = (tab) => {
  const data = methodSteps[tab.dataset.method];
  if (!data || !methodPanel) return;

  activateTab(methodTabs, tab);
  methodPanel.setAttribute("aria-labelledby", tab.id);
  methodPanel.innerHTML = `
    <p class="method-verb">${data.verb}</p>
    <h4>${data.title}</h4>
    <p>${data.body}</p>
    <p class="method-question">${data.question}</p>
  `;
  methodPanel.classList.remove("panel-swap");
  requestAnimationFrame(() => methodPanel.classList.add("panel-swap"));
};

methodTabs.forEach((tab) => tab.addEventListener("click", () => renderMethod(tab)));
supportArrowKeys(methodTabs, renderMethod);

const issueTabs = [...document.querySelectorAll(".issue-tab")];
const issuePanel = document.querySelector(".issue-panel");

const renderIssue = (tab) => {
  const data = issues[tab.dataset.issue];
  if (!data || !issuePanel) return;

  activateTab(issueTabs, tab);
  issuePanel.setAttribute("aria-labelledby", tab.id);
  issuePanel.innerHTML = `
    <p class="issue-word" aria-hidden="true">${data.word}</p>
    <p class="panel-label">${data.label}</p>
    <h3>${data.title}</h3>
    <p>${data.body}</p>
    <div class="issue-practice">
      <span>Practice</span>
      <p>${data.practice}</p>
    </div>
  `;
  issuePanel.classList.remove("panel-swap");
  requestAnimationFrame(() => issuePanel.classList.add("panel-swap"));
};

issueTabs.forEach((tab) => tab.addEventListener("click", () => renderIssue(tab)));
supportArrowKeys(issueTabs, renderIssue);

const promiseInputs = [...document.querySelectorAll(".promise input")];
const promiseCount = document.querySelector(".promise-count");
const progressBar = document.querySelector(".progress-track");
const progressFill = document.querySelector(".progress-fill");
const covenantMessage = document.querySelector(".covenant-message");
const resetPromises = document.querySelector(".reset-promises");
const storageKey = "faith-in-common-promises";

const messages = [
  "A wide table begins with one deliberate choice.",
  "One promise can change the tone of a conversation.",
  "Curiosity and courage are beginning to travel together.",
  "Respect is becoming a practice, not only an intention.",
  "Your covenant is complete. Now carry it beyond the screen.",
];

const updatePromiseProgress = () => {
  const checked = promiseInputs.filter((input) => input.checked);
  const count = checked.length;

  promiseCount.textContent = String(count);
  progressBar.setAttribute("aria-valuenow", String(count));
  progressFill.style.width = `${(count / promiseInputs.length) * 100}%`;
  covenantMessage.textContent = messages[count];

  try {
    localStorage.setItem(storageKey, JSON.stringify(checked.map((input) => input.value)));
  } catch {
    // The covenant still works if a browser blocks storage for local files.
  }
};

const restorePromises = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    promiseInputs.forEach((input) => {
      input.checked = saved.includes(input.value);
    });
  } catch {
    promiseInputs.forEach((input) => {
      input.checked = false;
    });
  }
  updatePromiseProgress();
};

promiseInputs.forEach((input) => input.addEventListener("change", updatePromiseProgress));

resetPromises?.addEventListener("click", () => {
  promiseInputs.forEach((input) => {
    input.checked = false;
  });
  updatePromiseProgress();
  promiseInputs[0]?.focus();
});

restorePromises();
