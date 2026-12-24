// Admin Panel Logic - Full CRUD

let currentData = null;

document.addEventListener("DOMContentLoaded", () => {
  // Check if already logged in
  if (sessionStorage.getItem("priyam_admin_logged") === "true") {
    showDashboard();
  }

  // Live preview for hero image
  document.addEventListener("input", (e) => {
    if (e.target && e.target.id === "hero-bg-image") {
      updateHeroPreview(e.target.value);
    }
  });
});

function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value;
  const data = getSchoolData();

  if (username === data.admin.username && password === data.admin.password) {
    sessionStorage.setItem("priyam_admin_logged", "true");
    showDashboard();
  } else {
    showAlert("login-alert", "Invalid username or password!", "error");
  }
}

function logout() {
  sessionStorage.removeItem("priyam_admin_logged");
  document.getElementById("login-screen").style.display = "flex";
  document.getElementById("dashboard").style.display = "none";
}

function showDashboard() {
  document.getElementById("login-screen").style.display = "none";
  document.getElementById("dashboard").style.display = "flex";
  currentData = getSchoolData();
  showSection("dashboard");
  loadAllForms();
}

function showSection(name) {
  // Hide all
  document.querySelectorAll(".admin-section").forEach(s => s.style.display = "none");
  // Show selected
  const section = document.getElementById("section-" + name);
  if (section) section.style.display = "block";

  // Update menu active
  document.querySelectorAll(".admin-menu a").forEach(a => a.classList.remove("active"));
  const link = document.querySelector(`.admin-menu a[data-section="${name}"]`);
  if (link) link.classList.add("active");

  // Refresh tables
  if (name === "dashboard") renderDashboard();
  if (name === "academics") renderCoursesTable();
  if (name === "faculty") renderFacultyTable();
  if (name === "gallery") renderGalleryTable();
  if (name === "news") renderNewsTable();
  if (name === "enquiries") renderEnquiriesTable();
<<<<<<< HEAD
  if (name === "admission-queries") renderAdmissionQueriesTable();
  if (name === "online-admissions") renderOnlineAdmissionsTable();
=======
>>>>>>> a829100b396a3275704ae0fe9760ec72fdca557a
}

function loadAllForms() {
  currentData = getSchoolData();
  const d = currentData;

  // Site
  setVal("site-name", d.site?.name);
  setVal("site-logo", d.site?.logoText);
  setVal("site-tagline", d.site?.tagline);
  setVal("site-phone", d.site?.phone);
  setVal("site-email", d.site?.email);
  setVal("site-address", d.site?.address);
  setVal("site-facebook", d.site?.facebook);
  setVal("site-instagram", d.site?.instagram);

  // Hero
  setVal("hero-title", d.hero?.title);
  setVal("hero-subtitle", d.hero?.subtitle);
  setVal("hero-btn-text", d.hero?.buttonText);
  setVal("hero-btn-link", d.hero?.buttonLink);
  setVal("hero-bg-image", d.hero?.backgroundImage);
  updateHeroPreview(d.hero?.backgroundImage);

  // About
  setVal("about-title", d.about?.title);
  setVal("about-content", d.about?.content);
  setVal("about-mission", d.about?.mission);
  setVal("about-vision", d.about?.vision);
  if (d.about?.stats) {
    setVal("about-stats", d.about.stats.map(s => `${s.number} | ${s.label}`).join("\n"));
  }

  // Admissions
  setVal("adm-title", d.admissions?.title);
  setVal("adm-content", d.admissions?.content);
  setVal("adm-fee", d.admissions?.feeNote);
  if (d.admissions?.steps) {
    setVal("adm-steps", d.admissions.steps.map(s => `${s.step} | ${s.title} | ${s.desc}`).join("\n"));
  }
  if (d.admissions?.documents) {
    setVal("adm-docs", d.admissions.documents.join(", "));
  }

  // Contact
  setVal("contact-title", d.contact?.title);
  setVal("contact-subtitle", d.contact?.subtitle);
  setVal("contact-hours", d.contact?.workingHours);
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val || "";
}

function showAlert(containerId, msg, type = "success") {
  const el = document.getElementById(containerId || "admin-alert");
  if (!el) return;
  el.innerHTML = `<div class="alert alert-${type}">${msg}</div>`;
  setTimeout(() => { el.innerHTML = ""; }, 4000);
}

function saveData() {
  saveSchoolData(currentData);
  showAlert("admin-alert", "✅ Changes saved successfully!");
}

// ========== SAVE FUNCTIONS ==========

function saveSite(e) {
  e.preventDefault();
  currentData.site = {
    ...currentData.site,
    name: document.getElementById("site-name").value,
    logoText: document.getElementById("site-logo").value,
    tagline: document.getElementById("site-tagline").value,
    phone: document.getElementById("site-phone").value,
    email: document.getElementById("site-email").value,
    address: document.getElementById("site-address").value,
    facebook: document.getElementById("site-facebook").value,
    instagram: document.getElementById("site-instagram").value
  };
  saveData();
}

function saveHero(e) {
  e.preventDefault();
  currentData.hero = {
    title: document.getElementById("hero-title").value,
    subtitle: document.getElementById("hero-subtitle").value,
    buttonText: document.getElementById("hero-btn-text").value,
    buttonLink: document.getElementById("hero-btn-link").value,
    backgroundImage: document.getElementById("hero-bg-image").value.trim()
  };
  saveData();
  updateHeroPreview(currentData.hero.backgroundImage);
}

function updateHeroPreview(url) {
  const previewBox = document.getElementById("hero-image-preview");
  const previewImg = document.getElementById("hero-preview-img");
  if (!previewBox || !previewImg) return;
  if (url && url.trim() !== "") {
    previewImg.src = url;
    previewBox.style.display = "block";
  } else {
    previewBox.style.display = "none";
  }
}

function saveAbout(e) {
  e.preventDefault();
  const statsText = document.getElementById("about-stats").value;
  const stats = statsText.split("\n").filter(l => l.trim()).map(line => {
    const parts = line.split("|").map(p => p.trim());
    return { number: parts[0] || "", label: parts[1] || "" };
  });

  currentData.about = {
    title: document.getElementById("about-title").value,
    content: document.getElementById("about-content").value,
    mission: document.getElementById("about-mission").value,
    vision: document.getElementById("about-vision").value,
    stats
  };
  saveData();
}

function saveAdmissions(e) {
  e.preventDefault();
  const stepsText = document.getElementById("adm-steps").value;
  const steps = stepsText.split("\n").filter(l => l.trim()).map(line => {
    const parts = line.split("|").map(p => p.trim());
    return { step: parts[0] || "", title: parts[1] || "", desc: parts[2] || "" };
  });

  const docs = document.getElementById("adm-docs").value.split(",").map(d => d.trim()).filter(Boolean);

  currentData.admissions = {
    title: document.getElementById("adm-title").value,
    content: document.getElementById("adm-content").value,
    feeNote: document.getElementById("adm-fee").value,
    steps,
    documents: docs
  };
  saveData();
}

function saveContact(e) {
  e.preventDefault();
  currentData.contact = {
    title: document.getElementById("contact-title").value,
    subtitle: document.getElementById("contact-subtitle").value,
    workingHours: document.getElementById("contact-hours").value
  };
  saveData();
}

// ========== COURSES CRUD ==========

function renderCoursesTable() {
  const tbody = document.getElementById("courses-table");
  const courses = currentData.academics?.courses || [];
  tbody.innerHTML = courses.map(c => `
    <tr>
      <td style="font-size:1.5rem">${c.icon || "📚"}</td>
      <td><strong>${c.title}</strong></td>
      <td>${(c.description || "").substring(0, 60)}...</td>
      <td>
        <button class="btn-sm btn-edit" onclick="editCourse(${c.id})">Edit</button>
        <button class="btn-sm btn-delete" onclick="deleteCourse(${c.id})">Delete</button>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="4">No courses yet. Add one!</td></tr>`;
}

function openCourseModal(course = null) {
  document.getElementById("course-modal-title").textContent = course ? "Edit Course" : "Add Course";
  document.getElementById("course-id").value = course?.id || "";
  document.getElementById("course-icon").value = course?.icon || "📚";
  document.getElementById("course-title").value = course?.title || "";
  document.getElementById("course-desc").value = course?.description || "";
  document.getElementById("course-modal").classList.add("active");
}

function editCourse(id) {
  const course = currentData.academics.courses.find(c => c.id === id);
  if (course) openCourseModal(course);
}

function saveCourse(e) {
  e.preventDefault();
  if (!currentData.academics) currentData.academics = { title: "Academics", courses: [] };
  if (!currentData.academics.courses) currentData.academics.courses = [];

  const id = document.getElementById("course-id").value;
  const item = {
    id: id ? Number(id) : Date.now(),
    icon: document.getElementById("course-icon").value,
    title: document.getElementById("course-title").value,
    description: document.getElementById("course-desc").value
  };

  if (id) {
    const idx = currentData.academics.courses.findIndex(c => c.id === Number(id));
    if (idx > -1) currentData.academics.courses[idx] = item;
  } else {
    currentData.academics.courses.push(item);
  }

  saveData();
  closeModal("course-modal");
  renderCoursesTable();
}

function deleteCourse(id) {
  if (!confirm("Delete this course?")) return;
  currentData.academics.courses = currentData.academics.courses.filter(c => c.id !== id);
  saveData();
  renderCoursesTable();
}

// ========== FACULTY CRUD ==========

function renderFacultyTable() {
  const tbody = document.getElementById("faculty-table");
  const members = currentData.faculty?.members || [];
  tbody.innerHTML = members.map(m => `
    <tr>
      <td><strong>${m.name}</strong></td>
      <td>${m.position}</td>
      <td>${m.qualification || "-"}</td>
      <td>
        <button class="btn-sm btn-edit" onclick="editFaculty(${m.id})">Edit</button>
        <button class="btn-sm btn-delete" onclick="deleteFaculty(${m.id})">Delete</button>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="4">No faculty members yet.</td></tr>`;
}

function openFacultyModal(member = null) {
  document.getElementById("faculty-modal-title").textContent = member ? "Edit Faculty" : "Add Faculty";
  document.getElementById("faculty-id").value = member?.id || "";
  document.getElementById("faculty-name").value = member?.name || "";
  document.getElementById("faculty-position").value = member?.position || "";
  document.getElementById("faculty-qual").value = member?.qualification || "";
  document.getElementById("faculty-bio").value = member?.bio || "";
  document.getElementById("faculty-image").value = member?.image || "";
  document.getElementById("faculty-modal").classList.add("active");
}

function editFaculty(id) {
  const m = currentData.faculty.members.find(x => x.id === id);
  if (m) openFacultyModal(m);
}

function saveFaculty(e) {
  e.preventDefault();
  if (!currentData.faculty) currentData.faculty = { title: "Our Faculty", members: [] };
  if (!currentData.faculty.members) currentData.faculty.members = [];

  const id = document.getElementById("faculty-id").value;
  const item = {
    id: id ? Number(id) : Date.now(),
    name: document.getElementById("faculty-name").value,
    position: document.getElementById("faculty-position").value,
    qualification: document.getElementById("faculty-qual").value,
    bio: document.getElementById("faculty-bio").value,
    image: document.getElementById("faculty-image").value
  };

  if (id) {
    const idx = currentData.faculty.members.findIndex(m => m.id === Number(id));
    if (idx > -1) currentData.faculty.members[idx] = item;
  } else {
    currentData.faculty.members.push(item);
  }

  saveData();
  closeModal("faculty-modal");
  renderFacultyTable();
}

function deleteFaculty(id) {
  if (!confirm("Delete this faculty member?")) return;
  currentData.faculty.members = currentData.faculty.members.filter(m => m.id !== id);
  saveData();
  renderFacultyTable();
}

// ========== GALLERY CRUD ==========

function renderGalleryTable() {
  const tbody = document.getElementById("gallery-table");
  const images = currentData.gallery?.images || [];
  tbody.innerHTML = images.map(img => `
    <tr>
      <td><strong>${img.title}</strong></td>
      <td>${img.category || "-"}</td>
      <td>${img.url ? img.url.substring(0, 30) + "..." : "(placeholder)"}</td>
      <td>
        <button class="btn-sm btn-edit" onclick="editGallery(${img.id})">Edit</button>
        <button class="btn-sm btn-delete" onclick="deleteGallery(${img.id})">Delete</button>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="4">No gallery items yet.</td></tr>`;
}

function openGalleryModal(item = null) {
  document.getElementById("gallery-modal-title").textContent = item ? "Edit Image" : "Add Gallery Image";
  document.getElementById("gallery-id").value = item?.id || "";
  document.getElementById("gallery-title").value = item?.title || "";
  document.getElementById("gallery-category").value = item?.category || "";
  document.getElementById("gallery-url").value = item?.url || "";
  document.getElementById("gallery-modal").classList.add("active");
}

function editGallery(id) {
  const item = currentData.gallery.images.find(x => x.id === id);
  if (item) openGalleryModal(item);
}

function saveGallery(e) {
  e.preventDefault();
  if (!currentData.gallery) currentData.gallery = { title: "Gallery", images: [] };
  if (!currentData.gallery.images) currentData.gallery.images = [];

  const id = document.getElementById("gallery-id").value;
  const item = {
    id: id ? Number(id) : Date.now(),
    title: document.getElementById("gallery-title").value,
    category: document.getElementById("gallery-category").value,
    url: document.getElementById("gallery-url").value
  };

  if (id) {
    const idx = currentData.gallery.images.findIndex(x => x.id === Number(id));
    if (idx > -1) currentData.gallery.images[idx] = item;
  } else {
    currentData.gallery.images.push(item);
  }

  saveData();
  closeModal("gallery-modal");
  renderGalleryTable();
}

function deleteGallery(id) {
  if (!confirm("Delete this gallery item?")) return;
  currentData.gallery.images = currentData.gallery.images.filter(x => x.id !== id);
  saveData();
  renderGalleryTable();
}

// ========== NEWS CRUD ==========

function renderNewsTable() {
  const tbody = document.getElementById("news-table");
  const items = currentData.news?.items || [];
  tbody.innerHTML = items.map(n => `
    <tr>
      <td>${n.date || "-"}</td>
      <td><strong>${n.title}</strong></td>
      <td>${(n.excerpt || "").substring(0, 40)}...</td>
      <td>
        <button class="btn-sm btn-edit" onclick="editNews(${n.id})">Edit</button>
        <button class="btn-sm btn-delete" onclick="deleteNews(${n.id})">Delete</button>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="4">No news items yet.</td></tr>`;
}

function openNewsModal(item = null) {
  document.getElementById("news-modal-title").textContent = item ? "Edit News" : "Add News / Event";
  document.getElementById("news-id").value = item?.id || "";
  document.getElementById("news-title-input").value = item?.title || "";
  document.getElementById("news-date").value = item?.date || "";
  document.getElementById("news-excerpt").value = item?.excerpt || "";
  document.getElementById("news-content").value = item?.content || "";
  document.getElementById("news-modal").classList.add("active");
}

function editNews(id) {
  const item = currentData.news.items.find(x => x.id === id);
  if (item) openNewsModal(item);
}

function saveNews(e) {
  e.preventDefault();
  if (!currentData.news) currentData.news = { title: "News & Events", items: [] };
  if (!currentData.news.items) currentData.news.items = [];

  const id = document.getElementById("news-id").value;
  const item = {
    id: id ? Number(id) : Date.now(),
    title: document.getElementById("news-title-input").value,
    date: document.getElementById("news-date").value,
    excerpt: document.getElementById("news-excerpt").value,
    content: document.getElementById("news-content").value
  };

  if (id) {
    const idx = currentData.news.items.findIndex(x => x.id === Number(id));
    if (idx > -1) currentData.news.items[idx] = item;
  } else {
    currentData.news.items.unshift(item);
  }

  saveData();
  closeModal("news-modal");
  renderNewsTable();
}

function deleteNews(id) {
  if (!confirm("Delete this news item?")) return;
  currentData.news.items = currentData.news.items.filter(x => x.id !== id);
  saveData();
  renderNewsTable();
}

// ========== ENQUIRIES ==========

function renderEnquiriesTable() {
  const tbody = document.getElementById("enquiries-table");
  const enquiries = JSON.parse(localStorage.getItem("priyam_enquiries") || "[]");
  tbody.innerHTML = enquiries.map(e => `
    <tr>
      <td>${new Date(e.date).toLocaleDateString("en-IN")}</td>
<<<<<<< HEAD
      <td><strong>${esc(e.name)}</strong></td>
      <td>${esc(e.email)}</td>
      <td>${esc(e.phone) || "-"}</td>
      <td>${esc((e.message || "").substring(0, 50))}...</td>
=======
      <td><strong>${e.name}</strong></td>
      <td>${e.email}</td>
      <td>${e.phone || "-"}</td>
      <td>${(e.message || "").substring(0, 50)}...</td>
>>>>>>> a829100b396a3275704ae0fe9760ec72fdca557a
      <td>
        <button class="btn-sm btn-delete" onclick="deleteEnquiry(${e.id})">Delete</button>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="6">No enquiries received yet.</td></tr>`;
}

function deleteEnquiry(id) {
  if (!confirm("Delete this enquiry?")) return;
  let enquiries = JSON.parse(localStorage.getItem("priyam_enquiries") || "[]");
  enquiries = enquiries.filter(e => e.id !== id);
  localStorage.setItem("priyam_enquiries", JSON.stringify(enquiries));
  renderEnquiriesTable();
  renderDashboard();
}

<<<<<<< HEAD
// ========== ADMISSION QUERIES ==========

function renderAdmissionQueriesTable() {
  const tbody = document.getElementById("admission-queries-table");
  if (!tbody) return;
  const list = JSON.parse(localStorage.getItem("priyam_admission_queries") || "[]");
  tbody.innerHTML = list.map(q => `
    <tr>
      <td>${new Date(q.date).toLocaleDateString("en-IN")}</td>
      <td><strong>${esc(q.parentName)}</strong></td>
      <td>${esc(q.phone)}</td>
      <td>${esc(q.email)}</td>
      <td>${esc(q.childName) || "-"}</td>
      <td>${esc(q.classApplying)}</td>
      <td>${esc(q.session) || "-"}</td>
      <td title="${esc(q.message)}">${esc((q.message || "").substring(0, 40))}${(q.message || "").length > 40 ? "..." : ""}</td>
      <td>
        <select onchange="updateQueryStatus(${q.id}, this.value)" style="padding:4px 8px; border-radius:6px; border:1px solid #e2e8f0; font-size:0.8rem;">
          <option value="New" ${q.status === "New" ? "selected" : ""}>New</option>
          <option value="Contacted" ${q.status === "Contacted" ? "selected" : ""}>Contacted</option>
          <option value="Closed" ${q.status === "Closed" ? "selected" : ""}>Closed</option>
        </select>
      </td>
      <td>
        <button class="btn-sm btn-delete" onclick="deleteAdmissionQuery(${q.id})">Delete</button>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="10">No admission queries yet.</td></tr>`;
}

function updateQueryStatus(id, status) {
  let list = JSON.parse(localStorage.getItem("priyam_admission_queries") || "[]");
  list = list.map(q => q.id === id ? { ...q, status } : q);
  localStorage.setItem("priyam_admission_queries", JSON.stringify(list));
}

function deleteAdmissionQuery(id) {
  if (!confirm("Delete this admission query?")) return;
  let list = JSON.parse(localStorage.getItem("priyam_admission_queries") || "[]");
  list = list.filter(q => q.id !== id);
  localStorage.setItem("priyam_admission_queries", JSON.stringify(list));
  renderAdmissionQueriesTable();
  renderDashboard();
}

// ========== ONLINE ADMISSIONS ==========

function renderOnlineAdmissionsTable() {
  const tbody = document.getElementById("online-admissions-table");
  if (!tbody) return;
  const list = JSON.parse(localStorage.getItem("priyam_admissions") || "[]");
  tbody.innerHTML = list.map(a => `
    <tr>
      <td>${new Date(a.date).toLocaleDateString("en-IN")}</td>
      <td><strong>${esc(a.studentName)}</strong></td>
      <td>${esc(a.classApplying)}</td>
      <td>${esc(a.dob)}</td>
      <td>${esc(a.fatherName)}</td>
      <td>${esc(a.phone)}</td>
      <td>${esc(a.email)}</td>
      <td>
        <select onchange="updateAdmissionStatus(${a.id}, this.value)" style="padding:4px 8px; border-radius:6px; border:1px solid #e2e8f0; font-size:0.8rem;">
          <option value="New" ${a.status === "New" ? "selected" : ""}>New</option>
          <option value="Under Review" ${a.status === "Under Review" ? "selected" : ""}>Under Review</option>
          <option value="Interview" ${a.status === "Interview" ? "selected" : ""}>Interview</option>
          <option value="Selected" ${a.status === "Selected" ? "selected" : ""}>Selected</option>
          <option value="Rejected" ${a.status === "Rejected" ? "selected" : ""}>Rejected</option>
        </select>
      </td>
      <td style="white-space:nowrap;">
        <button class="btn-sm btn-edit" onclick="viewAdmission(${a.id})">View</button>
        <button class="btn-sm btn-delete" onclick="deleteOnlineAdmission(${a.id})">Delete</button>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="9">No online admission applications yet.</td></tr>`;
}

function updateAdmissionStatus(id, status) {
  let list = JSON.parse(localStorage.getItem("priyam_admissions") || "[]");
  list = list.map(a => a.id === id ? { ...a, status } : a);
  localStorage.setItem("priyam_admissions", JSON.stringify(list));
}

function viewAdmission(id) {
  const list = JSON.parse(localStorage.getItem("priyam_admissions") || "[]");
  const a = list.find(x => x.id === id);
  if (!a) return;
  const body = document.getElementById("admission-view-body");
  body.innerHTML = `
    <div style="display:grid; gap:10px;">
      <div><strong>Submitted:</strong> ${new Date(a.date).toLocaleString("en-IN")}</div>
      <div><strong>Status:</strong> ${esc(a.status || "New")}</div>
      <hr style="border:none; border-top:1px solid #e2e8f0; margin:8px 0;" />
      <h4 style="color:#1e3a8a; margin:0;">Student</h4>
      <div><strong>Name:</strong> ${esc(a.studentName)}</div>
      <div><strong>DOB:</strong> ${esc(a.dob)}</div>
      <div><strong>Gender:</strong> ${esc(a.gender)}</div>
      <div><strong>Class Applying:</strong> ${esc(a.classApplying)}</div>
      <div><strong>Previous School:</strong> ${esc(a.previousSchool) || "-"}</div>
      <div><strong>Previous Class/Board:</strong> ${esc(a.previousClass) || "-"}</div>
      <hr style="border:none; border-top:1px solid #e2e8f0; margin:8px 0;" />
      <h4 style="color:#1e3a8a; margin:0;">Parents</h4>
      <div><strong>Father:</strong> ${esc(a.fatherName)}</div>
      <div><strong>Mother:</strong> ${esc(a.motherName)}</div>
      <div><strong>Phone:</strong> ${esc(a.phone)}</div>
      <div><strong>Alt Phone:</strong> ${esc(a.altPhone) || "-"}</div>
      <div><strong>Email:</strong> ${esc(a.email)}</div>
      <div><strong>Occupation:</strong> ${esc(a.occupation) || "-"}</div>
      <div><strong>Address:</strong> ${esc(a.address)}</div>
      <div><strong>Remarks:</strong> ${esc(a.remarks) || "-"}</div>
    </div>
  `;
  document.getElementById("admission-view-modal").classList.add("active");
}

function deleteOnlineAdmission(id) {
  if (!confirm("Delete this admission application?")) return;
  let list = JSON.parse(localStorage.getItem("priyam_admissions") || "[]");
  list = list.filter(a => a.id !== id);
  localStorage.setItem("priyam_admissions", JSON.stringify(list));
  renderOnlineAdmissionsTable();
  renderDashboard();
}

function esc(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

=======
>>>>>>> a829100b396a3275704ae0fe9760ec72fdca557a
// ========== DASHBOARD ==========

function renderDashboard() {
  const d = currentData;
  const enquiries = JSON.parse(localStorage.getItem("priyam_enquiries") || "[]");
<<<<<<< HEAD
  const queries = JSON.parse(localStorage.getItem("priyam_admission_queries") || "[]");
  const applications = JSON.parse(localStorage.getItem("priyam_admissions") || "[]");
=======
>>>>>>> a829100b396a3275704ae0fe9760ec72fdca557a

  document.getElementById("dash-stats").innerHTML = `
    <div class="dash-stat">
      <div class="num">${d.faculty?.members?.length || 0}</div>
      <div class="lbl">Faculty Members</div>
    </div>
    <div class="dash-stat">
      <div class="num">${d.news?.items?.length || 0}</div>
      <div class="lbl">News & Events</div>
    </div>
    <div class="dash-stat">
<<<<<<< HEAD
      <div class="num">${applications.length}</div>
      <div class="lbl">Online Admissions</div>
    </div>
    <div class="dash-stat">
      <div class="num">${queries.length}</div>
      <div class="lbl">Admission Queries</div>
    </div>
    <div class="dash-stat">
      <div class="num">${enquiries.length}</div>
      <div class="lbl">Contact Enquiries</div>
=======
      <div class="num">${d.gallery?.images?.length || 0}</div>
      <div class="lbl">Gallery Items</div>
    </div>
    <div class="dash-stat">
      <div class="num">${enquiries.length}</div>
      <div class="lbl">Enquiries</div>
>>>>>>> a829100b396a3275704ae0fe9760ec72fdca557a
    </div>
  `;

  const recent = document.getElementById("recent-enquiries");
<<<<<<< HEAD
  const recentItems = [];

  applications.slice(0, 3).forEach(a => {
    recentItems.push({
      type: "Admission",
      name: a.studentName,
      detail: a.classApplying + " — " + a.phone,
      date: a.date
    });
  });
  queries.slice(0, 3).forEach(q => {
    recentItems.push({
      type: "Query",
      name: q.parentName,
      detail: q.classApplying + " — " + (q.message || "").substring(0, 40),
      date: q.date
    });
  });
  enquiries.slice(0, 2).forEach(e => {
    recentItems.push({
      type: "Contact",
      name: e.name,
      detail: (e.message || "").substring(0, 50),
      date: e.date
    });
  });

  recentItems.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (recentItems.length === 0) {
    recent.innerHTML = "<p style='color:#64748b'>No enquiries or applications yet.</p>";
  } else {
    recent.innerHTML = recentItems.slice(0, 6).map(item => `
      <div style="padding:12px 0; border-bottom:1px solid #e2e8f0;">
        <span style="font-size:0.75rem; background:#e0e7ff; color:#3730a3; padding:2px 8px; border-radius:99px; font-weight:600;">${item.type}</span>
        <strong style="margin-left:8px;">${esc(item.name)}</strong>
        <span style="color:#64748b; font-size:0.85rem;"> — ${new Date(item.date).toLocaleDateString("en-IN")}</span>
        <br><small style="color:#64748b">${esc(item.detail)}</small>
=======
  if (enquiries.length === 0) {
    recent.innerHTML = "<p style='color:#64748b'>No enquiries yet.</p>";
  } else {
    recent.innerHTML = enquiries.slice(0, 5).map(e => `
      <div style="padding:12px 0; border-bottom:1px solid #e2e8f0;">
        <strong>${e.name}</strong> (${e.email}) — ${new Date(e.date).toLocaleDateString("en-IN")}
        <br><small style="color:#64748b">${(e.message || "").substring(0, 80)}...</small>
>>>>>>> a829100b396a3275704ae0fe9760ec72fdca557a
      </div>
    `).join("");
  }
}

// ========== UTILITIES ==========

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

function changePassword(e) {
  e.preventDefault();
  const curr = document.getElementById("curr-pass").value;
  const newUser = document.getElementById("new-user").value.trim();
  const newPass = document.getElementById("new-pass").value;
  const confirm = document.getElementById("confirm-pass").value;

  if (curr !== currentData.admin.password) {
    showAlert("admin-alert", "Current password is incorrect!", "error");
    return;
  }
  if (newPass !== confirm) {
    showAlert("admin-alert", "New passwords do not match!", "error");
    return;
  }
  if (newPass.length < 4) {
    showAlert("admin-alert", "Password should be at least 4 characters!", "error");
    return;
  }

  if (newUser) currentData.admin.username = newUser;
  currentData.admin.password = newPass;
  saveData();
  showAlert("admin-alert", "✅ Credentials updated successfully!");
  e.target.reset();
}

function resetData() {
  if (!confirm("This will reset ALL content to default. Are you sure?")) return;
  if (!confirm("Final confirmation: Reset everything?")) return;
  currentData = resetToDefault();
  loadAllForms();
  renderDashboard();
  showAlert("admin-alert", "All data has been reset to default.");
}

// Close modal on outside click
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    e.target.classList.remove("active");
  }
});
