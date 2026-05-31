const STORAGE_KEYS = {
  projects: "luckycharms-projects",
  posts: "luckycharms-posts",
  partners: "luckycharms-partners",
  session: "luckycharms-admin-session",
};

const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "luckycharms2026",
};

const SUPABASE_CONFIG = window.LUCKYCHARMS_SUPABASE || {};
const SUPABASE_TABLES = {
  projects: "projects",
  posts: "posts",
  partners: "partners",
};

const seedProjects = [
  {
    id: "project-1",
    title: "Midnight Queue",
    category: "Stage",
    year: "2025",
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80",
    tags: ["Direction", "Spatial rhythm", "Audience flow"],
    summary: "도시의 야간 동선을 무대 경험처럼 풀어낸 이머시브 퍼포먼스 프로젝트.",
  },
  {
    id: "project-2",
    title: "Last Train to 47th",
    category: "Film",
    year: "2024",
    image: "https://images.unsplash.com/photo-1499364615650-ec38552f4f34?auto=format&fit=crop&w=1200&q=80",
    tags: ["Film concept", "Visual scripting", "Backstage"],
    summary: "공연 전 40분의 감정을 뉴욕 야경과 교차 편집한 단편 필름 작업.",
  },
  {
    id: "project-3",
    title: "Neon Monologue",
    category: "Live Showcase",
    year: "2024",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    tags: ["Creative direction", "Show pacing", "Editorial"],
    summary: "배우 포트레이트와 쇼 사운드를 한 톤으로 엮은 라이브 쇼케이스.",
  },
];

const seedPosts = [
  {
    id: "post-1",
    title: "Poster walls as a storyboard",
    date: "2026-05-12",
    tag: "Process",
    image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
    excerpt: "뉴욕 포스터 벽의 정보 밀도를 어떻게 웹의 첫 화면 리듬으로 바꿨는지 정리한 메모.",
  },
  {
    id: "post-2",
    title: "Backstage light references",
    date: "2026-05-08",
    tag: "Journal",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
    excerpt: "분장실 조명, 복도 반사광, 무대 대기실의 노이즈를 컬러 팔레트에 반영한 과정 기록.",
  },
  {
    id: "post-3",
    title: "How a callboard becomes a layout",
    date: "2026-05-04",
    tag: "Behind",
    image: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=1200&q=80",
    excerpt: "공연 콜보드 특유의 빠른 가독성을 포트폴리오 카드 구조에 적용한 방식.",
  },
];

const seedPartners = [
  {
    id: "partner-1",
    name: "Broadway Lab",
    category: "Theatre",
    description: "퍼포먼스 개발과 쇼케이스 프로덕션을 함께 진행한 파트너.",
    url: "https://example.com",
  },
  {
    id: "partner-2",
    name: "Noho Studio",
    category: "Creative Studio",
    description: "브랜드 필름과 포트폴리오 비주얼 개발 협업.",
    url: "https://example.com",
  },
  {
    id: "partner-3",
    name: "East Village Stage",
    category: "Venue",
    description: "라이브 리딩과 실험적 쇼케이스 운영 파트너.",
    url: "https://example.com",
  },
  {
    id: "partner-4",
    name: "Mercer & Co.",
    category: "Brand",
    description: "캠페인 톤앤매너와 퍼포먼스형 프레젠테이션 기획 협력.",
    url: "https://example.com",
  },
];

const body = document.body;
const loader = document.getElementById("loader");
const header = document.querySelector(".site-header");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const revealTargets = document.querySelectorAll(".reveal");
const parallaxTarget = document.querySelector("[data-parallax] .hero-media-visual");
const supabaseClient =
  window.supabase &&
  SUPABASE_CONFIG.url &&
  SUPABASE_CONFIG.anonKey
    ? window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey)
    : null;
const contentCache = {
  projects: seedProjects,
  posts: seedPosts,
  partners: seedPartners,
};
const storageKeyMap = {
  [STORAGE_KEYS.projects]: "projects",
  [STORAGE_KEYS.posts]: "posts",
  [STORAGE_KEYS.partners]: "partners",
};
const isSupabaseEnabled = () => Boolean(supabaseClient);

const readLocalCollection = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
};

const saveLocalCollection = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const readCollection = (key) => {
  const collectionName = storageKeyMap[key];
  if (isSupabaseEnabled() && collectionName) {
    return contentCache[collectionName] || [];
  }

  return readLocalCollection(key);
};

const saveCollection = (key, value) => {
  const collectionName = storageKeyMap[key];
  if (isSupabaseEnabled() && collectionName) {
    contentCache[collectionName] = value;
    return;
  }

  saveLocalCollection(key, value);
};

const ensureSeedData = () => {
  if (isSupabaseEnabled()) {
    return;
  }

  if (!localStorage.getItem(STORAGE_KEYS.projects)) {
    saveCollection(STORAGE_KEYS.projects, seedProjects);
  }

  if (!localStorage.getItem(STORAGE_KEYS.posts)) {
    saveCollection(STORAGE_KEYS.posts, seedPosts);
  }

  if (!localStorage.getItem(STORAGE_KEYS.partners)) {
    saveCollection(STORAGE_KEYS.partners, seedPartners);
  }
};

const loadSupabaseCollection = async (collectionName) => {
  if (!isSupabaseEnabled()) {
    return;
  }

  const { data, error } = await supabaseClient
    .from(SUPABASE_TABLES[collectionName])
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  contentCache[collectionName] = data || [];
};

const loadSupabaseCollections = async () => {
  if (!isSupabaseEnabled()) {
    return;
  }

  await Promise.all(
    Object.keys(SUPABASE_TABLES).map((collectionName) =>
      loadSupabaseCollection(collectionName)
    )
  );
};

const createSupabaseItem = async (collectionName, item) => {
  const { data, error } = await supabaseClient
    .from(SUPABASE_TABLES[collectionName])
    .insert(item)
    .select()
    .single();

  if (error) {
    throw error;
  }

  contentCache[collectionName] = [data, ...contentCache[collectionName]];
};

const deleteSupabaseItem = async (collectionName, id) => {
  const { error } = await supabaseClient
    .from(SUPABASE_TABLES[collectionName])
    .delete()
    .eq("id", id);

  if (error) {
    throw error;
  }

  contentCache[collectionName] = contentCache[collectionName].filter(
    (item) => item.id !== id
  );
};

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const formatDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
};

const getInitials = (value) =>
  String(value)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const setMenuState = (isOpen) => {
  if (!menuToggle || !mobileMenu) {
    return;
  }

  menuToggle.classList.toggle("is-active", isOpen);
  mobileMenu.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  body.classList.toggle("menu-open", isOpen);
};

const setupMenu = () => {
  if (!menuToggle || !mobileMenu) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const nextState = !mobileMenu.classList.contains("is-open");
    setMenuState(nextState);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });
};

const setupAnchorScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      const target = targetId ? document.querySelector(targetId) : null;

      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
};

const setupReveal = () => {
  if (!revealTargets.length) {
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -48px 0px",
    }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
};

const updateHeaderState = () => {
  if (!header) {
    return;
  }

  if (header.classList.contains("compact-header")) {
    header.classList.add("is-scrolled");
    return;
  }

  header.classList.toggle("is-scrolled", window.scrollY > 30);
};

const updateParallax = () => {
  if (!parallaxTarget) {
    return;
  }

  const offset = Math.min(window.scrollY * 0.08, 32);
  parallaxTarget.style.transform = `scale(1.08) translateY(${offset}px)`;
};

const highlightActiveNav = () => {
  const page = body.dataset.page;
  if (!page) {
    return;
  }

  document.querySelectorAll(`[data-nav="${page}"]`).forEach((link) => {
    link.classList.add("is-active");
  });
};

const renderProjects = (selector, limit = null) => {
  const container = document.querySelector(selector);
  if (!container) {
    return;
  }

  const projects = readCollection(STORAGE_KEYS.projects);
  const items = limit ? projects.slice(0, limit) : projects;

  if (!items.length) {
    container.innerHTML = '<div class="empty-card">아직 등록된 포트폴리오 작업이 없습니다.</div>';
    return;
  }

  container.innerHTML = items
    .map(
      (project) => `
        <article class="project-item">
          <div class="card-image">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}">
            <div class="card-stamp">${escapeHtml(project.category)} / ${escapeHtml(project.year)}</div>
          </div>
          <div class="card-body">
            <span class="card-eyebrow">${escapeHtml(project.category)}</span>
            <h3 class="card-title">${escapeHtml(project.title)}</h3>
            <p class="card-text">${escapeHtml(project.summary)}</p>
            <ul class="card-tags">
              ${(project.tags || [])
                .map((tag) => `<li>${escapeHtml(tag)}</li>`)
                .join("")}
            </ul>
          </div>
        </article>
      `
    )
    .join("");
};

const renderPosts = (selector, limit = null) => {
  const container = document.querySelector(selector);
  if (!container) {
    return;
  }

  const posts = readCollection(STORAGE_KEYS.posts);
  const items = limit ? posts.slice(0, limit) : posts;

  if (!items.length) {
    container.innerHTML = '<div class="empty-card">아직 등록된 블로그 글이 없습니다.</div>';
    return;
  }

  container.innerHTML = items
    .map(
      (post) => `
        <article class="post-item">
          <div class="card-image">
            <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}">
          </div>
          <div class="card-body">
            <span class="card-eyebrow">${escapeHtml(post.tag)}</span>
            <h3 class="card-title">${escapeHtml(post.title)}</h3>
            <p class="card-date">${escapeHtml(formatDate(post.date))}</p>
            <p class="card-text">${escapeHtml(post.excerpt)}</p>
          </div>
        </article>
      `
    )
    .join("");
};

const renderPartners = () => {
  const container = document.getElementById("partnersGrid");
  if (!container) {
    return;
  }

  const partners = readCollection(STORAGE_KEYS.partners);

  if (!partners.length) {
    container.innerHTML = '<div class="empty-card">아직 등록된 파트너사가 없습니다.</div>';
    return;
  }

  container.innerHTML = partners
    .map(
      (partner) => `
        <article class="partner-item">
          <span class="partner-mark">${escapeHtml(getInitials(partner.name))}</span>
          <div class="partner-copy">
            <h3>${escapeHtml(partner.name)}</h3>
            <p>${escapeHtml(partner.category)}</p>
          </div>
        </article>
      `
    )
    .join("");
};

const updateMessage = (elementId, message, type) => {
  const target = document.getElementById(elementId);
  if (!target) {
    return;
  }

  target.textContent = message;
  target.className = `form-message ${type}`;
};

const isAdminLoggedIn = () => sessionStorage.getItem(STORAGE_KEYS.session) === "true";

const refreshAdminSession = async () => {
  if (!isSupabaseEnabled()) {
    return;
  }

  const { data } = await supabaseClient.auth.getSession();
  if (data.session) {
    sessionStorage.setItem(STORAGE_KEYS.session, "true");
  } else {
    sessionStorage.removeItem(STORAGE_KEYS.session);
  }
};

const signInAdmin = async (username, password) => {
  if (isSupabaseEnabled()) {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: username,
      password,
    });

    if (error) {
      throw error;
    }

    sessionStorage.setItem(STORAGE_KEYS.session, "true");
    return;
  }

  if (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  ) {
    sessionStorage.setItem(STORAGE_KEYS.session, "true");
    return;
  }

  throw new Error("Invalid local admin credentials");
};

const signOutAdmin = async () => {
  if (isSupabaseEnabled()) {
    await supabaseClient.auth.signOut();
  }

  sessionStorage.removeItem(STORAGE_KEYS.session);
};

const toggleAdminView = () => {
  const loginPanel = document.getElementById("adminLoginPanel");
  const dashboard = document.getElementById("adminDashboard");

  if (!loginPanel || !dashboard) {
    return;
  }

  const loggedIn = isAdminLoggedIn();
  loginPanel.classList.toggle("hidden", loggedIn);
  dashboard.classList.toggle("hidden", !loggedIn);
};

const renderAdminList = (selector, items, type) => {
  const container = document.querySelector(selector);
  if (!container) {
    return;
  }

  if (!items.length) {
    container.innerHTML = '<div class="empty-card">등록된 항목이 없습니다.</div>';
    return;
  }

  container.innerHTML = items
    .map((item) => {
      let subtitle = "";

      if (type === "project") {
        subtitle = `${item.category} / ${item.year}`;
      }

      if (type === "post") {
        subtitle = `${item.tag} / ${formatDate(item.date)}`;
      }

      if (type === "partner") {
        subtitle = item.category;
      }

      return `
        <div class="admin-list-item">
          <div class="admin-list-item-info">
            <strong>${escapeHtml(item.title || item.name)}</strong>
            <span>${escapeHtml(subtitle)}</span>
          </div>
          <div class="admin-list-item-actions">
            <button type="button" class="admin-btn-edit" data-edit-type="${type}" data-id="${escapeHtml(item.id)}">Edit</button>
            <button type="button" class="admin-btn-delete" data-delete-type="${type}" data-id="${escapeHtml(item.id)}">Delete</button>
          </div>
        </div>
      `;
    })
    .join("");
};

const renderAdminLists = () => {
  renderAdminList("#adminProjectsList", readCollection(STORAGE_KEYS.projects), "project");
  renderAdminList("#adminPostsList", readCollection(STORAGE_KEYS.posts), "post");
  renderAdminList("#adminPartnersList", readCollection(STORAGE_KEYS.partners), "partner");
};

const saveProject = async (form) => {
  const formData = new FormData(form);
  const editingId = form.dataset.editingId;
  const projectData = {
    title: formData.get("title").trim(),
    category: formData.get("category").trim(),
    year: formData.get("year").trim(),
    image: formData.get("image").trim(),
    tags: formData
      .get("tags")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    summary: formData.get("summary").trim(),
  };

  if (editingId) {
    // UPDATE mode
    if (isSupabaseEnabled()) {
      await updateSupabaseItem("projects", editingId, projectData);
      return;
    }
    const projects = readCollection(STORAGE_KEYS.projects).map((p) =>
      p.id === editingId ? { ...p, ...projectData } : p
    );
    saveCollection(STORAGE_KEYS.projects, projects);
    return;
  }

  // ADD mode
  const newProject = { id: `project-${Date.now()}`, ...projectData };
  if (isSupabaseEnabled()) {
    await createSupabaseItem("projects", newProject);
    return;
  }

  const projects = readCollection(STORAGE_KEYS.projects);
  projects.unshift(newProject);
  saveCollection(STORAGE_KEYS.projects, projects);
};

const savePost = async (form) => {
  const formData = new FormData(form);
  const editingId = form.dataset.editingId;
  const postData = {
    title: formData.get("title").trim(),
    date: formData.get("date").trim(),
    tag: formData.get("tag").trim(),
    image: formData.get("image").trim(),
    excerpt: formData.get("excerpt").trim(),
  };

  if (editingId) {
    if (isSupabaseEnabled()) {
      await updateSupabaseItem("posts", editingId, postData);
      return;
    }
    const posts = readCollection(STORAGE_KEYS.posts).map((p) =>
      p.id === editingId ? { ...p, ...postData } : p
    );
    saveCollection(STORAGE_KEYS.posts, posts);
    return;
  }

  const newPost = { id: `post-${Date.now()}`, ...postData };
  if (isSupabaseEnabled()) {
    await createSupabaseItem("posts", newPost);
    return;
  }

  const posts = readCollection(STORAGE_KEYS.posts);
  posts.unshift(newPost);
  saveCollection(STORAGE_KEYS.posts, posts);
};

const savePartner = async (form) => {
  const formData = new FormData(form);
  const editingId = form.dataset.editingId;
  const partnerData = {
    name: formData.get("name").trim(),
    category: formData.get("category").trim(),
    url: formData.get("url").trim(),
    description: formData.get("description").trim(),
  };

  if (editingId) {
    if (isSupabaseEnabled()) {
      await updateSupabaseItem("partners", editingId, partnerData);
      return;
    }
    const partners = readCollection(STORAGE_KEYS.partners).map((p) =>
      p.id === editingId ? { ...p, ...partnerData } : p
    );
    saveCollection(STORAGE_KEYS.partners, partners);
    return;
  }

  const newPartner = { id: `partner-${Date.now()}`, ...partnerData };
  if (isSupabaseEnabled()) {
    await createSupabaseItem("partners", newPartner);
    return;
  }

  const partners = readCollection(STORAGE_KEYS.partners);
  partners.unshift(newPartner);
  saveCollection(STORAGE_KEYS.partners, partners);
};

// Helper to update Supabase item — may not exist in original script.js
const updateSupabaseItem = async (table, id, data) => {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from(table).update(data).eq("id", id);
  if (error) throw error;
};

// Helper to enter edit mode — fills form with existing data
const enterEditMode = (type, id) => {
  const keyMap = {
    project: STORAGE_KEYS.projects,
    post: STORAGE_KEYS.posts,
    partner: STORAGE_KEYS.partners,
  };
  const formIdMap = {
    project: "projectForm",
    post: "postForm",
    partner: "partnerForm",
  };
  const submitTextMap = {
    project: "Update Project",
    post: "Update Post",
    partner: "Update Partner",
  };

  const items = readCollection(keyMap[type]);
  const item = items.find((it) => it.id === id);
  if (!item) return;

  const form = document.getElementById(formIdMap[type]);
  if (!form) return;

  form.dataset.editingId = id;
  form.classList.add("editing");

  // Fill form fields
  Object.entries(item).forEach(([key, value]) => {
    const field = form.elements[key];
    if (!field) return;
    if (Array.isArray(value)) {
      field.value = value.join(", ");
    } else {
      field.value = value;
    }
  });

  // Update submit button text
  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.textContent = submitTextMap[type];

  // Scroll to form
  form.scrollIntoView({ behavior: "smooth", block: "start" });
};

const exitEditMode = (form) => {
  delete form.dataset.editingId;
  form.classList.remove("editing");
  form.reset();
  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) {
    const type = form.id.replace("Form", "");
    const labels = {
      project: "Add Project",
      post: "Add Post",
      partner: "Add Partner",
    };
    submitBtn.textContent = labels[type] || "Submit";
  }
};

const removeAdminItem = async (type, id) => {
  const keyMap = {
    project: STORAGE_KEYS.projects,
    post: STORAGE_KEYS.posts,
    partner: STORAGE_KEYS.partners,
  };
  const collectionMap = {
    project: "projects",
    post: "posts",
    partner: "partners",
  };

  if (isSupabaseEnabled() && collectionMap[type]) {
    await deleteSupabaseItem(collectionMap[type], id);
    return;
  }

  const key = keyMap[type];
  if (!key) {
    return;
  }

  const items = readCollection(key).filter((item) => item.id !== id);
  saveCollection(key, items);
};

const setupAdmin = () => {
  if (body.dataset.page !== "admin") {
    return;
  }

  toggleAdminView();

  const loginForm = document.getElementById("loginForm");
  const logoutButton = document.getElementById("logoutButton");
  const projectForm = document.getElementById("projectForm");
  const postForm = document.getElementById("postForm");
  const partnerForm = document.getElementById("partnerForm");

  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(loginForm);
      const username = formData.get("username").trim();
      const password = formData.get("password").trim();

      try {
        await signInAdmin(username, password);
        updateMessage("loginMessage", "로그인되었습니다.", "success");
        toggleAdminView();

        // Run seed data on first login if database is empty
        if (typeof window.LUCKYCHARMS_SEED_PROJECTS === "function" && supabaseClient) {
          try {
            await window.LUCKYCHARMS_SEED_PROJECTS(supabaseClient);
            await loadSupabaseCollections();
          } catch (e) {
            console.warn("Seed failed:", e);
          }
        }

        renderPageCollections();
        renderAdminLists();
      } catch (error) {
        updateMessage("loginMessage", "아이디 또는 비밀번호가 맞지 않습니다.", "error");
      }
    });
  }

  if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
      await signOutAdmin();
      toggleAdminView();
    });
  }

  if (projectForm) {
    projectForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      try {
        const isEdit = !!projectForm.dataset.editingId;
        await saveProject(projectForm);
        exitEditMode(projectForm);
        updateMessage("projectMessage", isEdit ? "프로젝트가 수정되었습니다." : "프로젝트가 추가되었습니다.", "success");
        renderPageCollections();
        renderAdminLists();
      } catch (error) {
        updateMessage("projectMessage", "저장 중 문제가 발생했습니다.", "error");
      }
    });
  }

  if (postForm) {
    postForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      try {
        const isEdit = !!postForm.dataset.editingId;
        await savePost(postForm);
        exitEditMode(postForm);
        updateMessage("postMessage", isEdit ? "글이 수정되었습니다." : "글이 추가되었습니다.", "success");
        renderPageCollections();
        renderAdminLists();
      } catch (error) {
        updateMessage("postMessage", "저장 중 문제가 발생했습니다.", "error");
      }
    });
  }

  if (partnerForm) {
    partnerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      try {
        const isEdit = !!partnerForm.dataset.editingId;
        await savePartner(partnerForm);
        exitEditMode(partnerForm);
        updateMessage("partnerMessage", isEdit ? "파트너가 수정되었습니다." : "파트너가 추가되었습니다.", "success");
        renderPageCollections();
        renderAdminLists();
      } catch (error) {
        updateMessage("partnerMessage", "저장 중 문제가 발생했습니다.", "error");
      }
    });
  }

  // Delete handler
  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-delete-type]");
    if (!button || !isAdminLoggedIn()) {
      return;
    }
    if (!confirm("정말 삭제하시겠어요?")) return;

    button.disabled = true;
    try {
      await removeAdminItem(button.dataset.deleteType, button.dataset.id);
      renderPageCollections();
      renderAdminLists();
    } catch (error) {
      button.disabled = false;
    }
  });

  // Edit handler
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-edit-type]");
    if (!button || !isAdminLoggedIn()) {
      return;
    }
    enterEditMode(button.dataset.editType, button.dataset.id);
  });

  // Cancel edit handler
  document.addEventListener("click", (event) => {
    const cancelBtn = event.target.closest(".admin-cancel-edit");
    if (!cancelBtn) return;
    const form = cancelBtn.closest("form");
    if (form) exitEditMode(form);
  });
  if (isAdminLoggedIn()) {
    renderAdminLists();
  }
};

const renderPageCollections = () => {
  renderProjects("#featuredProjects", 3);
  renderProjects("#portfolioGrid");
  renderPosts("#featuredPosts", 3);
  renderPosts("#blogGrid");
  renderPartners();
};

window.addEventListener("load", () => {
  window.setTimeout(() => {
    body.classList.add("loaded");
    if (loader) {
      loader.setAttribute("aria-hidden", "true");
    }
  }, 500);
});

const initSite = async () => {
  ensureSeedData();
  setupMenu();
  setupAnchorScroll();
  setupReveal();
  highlightActiveNav();
  renderPageCollections();

  try {
    await refreshAdminSession();
    await loadSupabaseCollections();
    renderPageCollections();
  } catch (error) {
    console.error("Supabase content load failed", error);
  }

  setupAdmin();
  updateHeaderState();
  updateParallax();
};

initSite();

window.addEventListener("scroll", () => {
  updateHeaderState();
  updateParallax();
});
