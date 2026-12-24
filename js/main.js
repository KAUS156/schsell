// Frontend rendering logic

document.addEventListener("DOMContentLoaded", () => {
  const data = getSchoolData();
  renderWebsite(data);

  // Mobile menu
  const toggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");
  if (toggle) {
    toggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // Year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Smooth scroll active link
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
});

function renderWebsite(data) {
  // Site info
  if (data.site) {
    setText("site-name", data.site.name);
    setText("logo-text", data.site.logoText || "PIS");
    setText("header-phone", "📞 " + data.site.phone);
    setText("header-email", "✉️ " + data.site.email);
    setText("footer-name", data.site.name);
    setText("footer-tagline", data.site.tagline);
    setText("copyright-name", data.site.name);
    setText("footer-phone", "📞 " + data.site.phone);
    setText("footer-email", "✉️ " + data.site.email);
    setText("footer-address", "📍 " + (data.site.address || "").split(",")[0]);
  }

  // Hero
  if (data.hero) {
    setText("hero-title", data.hero.title);
    setText("hero-subtitle", data.hero.subtitle);
    const btn = document.getElementById("hero-btn");
    if (btn) {
      btn.textContent = data.hero.buttonText || "Apply for Admission";
      btn.href = data.hero.buttonLink || "#admissions";
    }

    // Hero background image
    const heroSection = document.getElementById("home");
    if (heroSection) {
      if (data.hero.backgroundImage && data.hero.backgroundImage.trim() !== "") {
        heroSection.style.backgroundImage = `linear-gradient(rgba(30, 58, 138, 0.75), rgba(30, 64, 175, 0.8)), url('${data.hero.backgroundImage}')`;
        heroSection.style.backgroundSize = "cover";
        heroSection.style.backgroundPosition = "center";
        heroSection.style.backgroundRepeat = "no-repeat";
      } else {
        heroSection.style.backgroundImage = "";
        heroSection.style.background = "linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #3b82f6 100%)";
      }
    }
  }

  // About
  if (data.about) {
    setText("about-title", data.about.title);
    setText("about-content", data.about.content);
    setText("about-mission", data.about.mission);
    setText("about-vision", data.about.vision);

    const statsGrid = document.getElementById("stats-grid");
    if (statsGrid && data.about.stats) {
      statsGrid.innerHTML = data.about.stats.map(s => `
        <div class="stat-card">
          <div class="number">${s.number}</div>
          <div class="label">${s.label}</div>
        </div>
      `).join("");
    }
  }

  // Academics
  if (data.academics) {
    setText("academics-title", data.academics.title);
    setText("academics-subtitle", data.academics.subtitle);

    const grid = document.getElementById("courses-grid");
    if (grid && data.academics.courses) {
      grid.innerHTML = data.academics.courses.map(c => `
        <div class="course-card">
          <div class="course-icon">${c.icon || "📚"}</div>
          <h3>${c.title}</h3>
          <p>${c.description}</p>
        </div>
      `).join("");
    }
  }

  // Admissions
  if (data.admissions) {
    setText("admissions-title", data.admissions.title);
    setText("admissions-content", data.admissions.content);
    setText("fee-note", data.admissions.feeNote || "");

    const stepsGrid = document.getElementById("steps-grid");
    if (stepsGrid && data.admissions.steps) {
      stepsGrid.innerHTML = data.admissions.steps.map(s => `
        <div class="step-card">
          <div class="step-number">${s.step}</div>
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
        </div>
      `).join("");
    }

    const docsList = document.getElementById("documents-list");
    if (docsList && data.admissions.documents) {
      docsList.innerHTML = data.admissions.documents.map(d => `
        <span>${d}</span>
      `).join("");
    }
  }

  // Faculty
  if (data.faculty) {
    setText("faculty-title", data.faculty.title);
    setText("faculty-subtitle", data.faculty.subtitle);

    const grid = document.getElementById("faculty-grid");
    if (grid && data.faculty.members) {
      grid.innerHTML = data.faculty.members.map(m => `
        <div class="faculty-card">
          <div class="faculty-img">${m.image ? `<img src="${m.image}" alt="${m.name}" style="width:100%;height:100%;object-fit:cover;">` : "👨‍🏫"}</div>
          <div class="faculty-info">
            <h3>${m.name}</h3>
            <div class="position">${m.position}</div>
            <div class="qual">${m.qualification || ""}</div>
            <p class="bio">${m.bio || ""}</p>
          </div>
        </div>
      `).join("");
    }
  }

  // Gallery
  if (data.gallery) {
    setText("gallery-title", data.gallery.title);
    setText("gallery-subtitle", data.gallery.subtitle);

    const grid = document.getElementById("gallery-grid");
    if (grid && data.gallery.images) {
      grid.innerHTML = data.gallery.images.map(img => `
        <div class="gallery-item">
          ${img.url ? `<img src="${img.url}" alt="${img.title}" style="width:100%;height:100%;object-fit:cover;">` : `
            <div class="gallery-placeholder">
              <span>🖼️</span>
              ${img.title}
            </div>
          `}
          <div class="gallery-overlay">
            <strong>${img.title}</strong><br>
            <small>${img.category || ""}</small>
          </div>
        </div>
      `).join("");
    }
  }

  // News
  if (data.news) {
    setText("news-title", data.news.title);

    const grid = document.getElementById("news-grid");
    if (grid && data.news.items) {
      grid.innerHTML = data.news.items.map(n => `
        <div class="news-card">
          <div class="news-date">${formatDate(n.date)}</div>
          <h3>${n.title}</h3>
          <p>${n.excerpt || n.content?.substring(0, 120) + "..." || ""}</p>
          <a href="#" class="read-more" onclick="alert('${escapeHtml(n.content || n.excerpt || "")}'); return false;">Read More →</a>
        </div>
      `).join("");
    }
  }

  // Contact
  if (data.contact) {
    setText("contact-title", data.contact.title);
    setText("contact-subtitle", data.contact.subtitle);
    setText("working-hours", data.contact.workingHours || "");
  }

  if (data.site) {
    setText("contact-address", data.site.address);
    setText("contact-phone", data.site.phone);
    setText("contact-email", data.site.email);
  }
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el && text !== undefined && text !== null) {
    el.textContent = text;
  }
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return dateStr;
  }
}

function escapeHtml(text) {
  return String(text).replace(/'/g, "\\'").replace(/\n/g, " ");
}

function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const name = formData.get("name");
  
  // Save enquiry to localStorage
  const enquiries = JSON.parse(localStorage.getItem("priyam_enquiries") || "[]");
  enquiries.unshift({
    id: Date.now(),
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
    date: new Date().toISOString()
  });
  localStorage.setItem("priyam_enquiries", JSON.stringify(enquiries));

  alert(`Thank you ${name}! Your message has been received. We will contact you soon.`);
  form.reset();
}
<<<<<<< HEAD

// ========== ADMISSION FORMS ==========

function openAdmissionTab(type) {
  const area = document.getElementById("admission-forms-area");
  if (!area) return;
  area.style.display = "block";
  area.scrollIntoView({ behavior: "smooth", block: "start" });

  const queryPanel = document.getElementById("form-panel-query");
  const applyPanel = document.getElementById("form-panel-apply");
  const tabQuery = document.getElementById("tab-query");
  const tabApply = document.getElementById("tab-apply");

  if (type === "apply") {
    queryPanel.style.display = "none";
    applyPanel.style.display = "block";
    tabQuery.classList.remove("active");
    tabApply.classList.add("active");
  } else {
    queryPanel.style.display = "block";
    applyPanel.style.display = "none";
    tabQuery.classList.add("active");
    tabApply.classList.remove("active");
  }
}

function handleAdmissionQuery(e) {
  e.preventDefault();
  const form = e.target;
  const fd = new FormData(form);

  const queries = JSON.parse(localStorage.getItem("priyam_admission_queries") || "[]");
  queries.unshift({
    id: Date.now(),
    parentName: fd.get("parentName"),
    phone: fd.get("phone"),
    email: fd.get("email"),
    childName: fd.get("childName") || "",
    classApplying: fd.get("classApplying"),
    session: fd.get("session") || "2026-27",
    message: fd.get("message"),
    date: new Date().toISOString(),
    status: "New"
  });
  localStorage.setItem("priyam_admission_queries", JSON.stringify(queries));

  alert(`Thank you ${fd.get("parentName")}! Your admission query has been submitted. Our team will contact you soon.`);
  form.reset();
}

function handleOnlineAdmission(e) {
  e.preventDefault();
  const form = e.target;
  const fd = new FormData(form);

  const applications = JSON.parse(localStorage.getItem("priyam_admissions") || "[]");
  applications.unshift({
    id: Date.now(),
    studentName: fd.get("studentName"),
    dob: fd.get("dob"),
    gender: fd.get("gender"),
    classApplying: fd.get("classApplying"),
    previousSchool: fd.get("previousSchool") || "",
    previousClass: fd.get("previousClass") || "",
    fatherName: fd.get("fatherName"),
    motherName: fd.get("motherName"),
    phone: fd.get("phone"),
    altPhone: fd.get("altPhone") || "",
    email: fd.get("email"),
    occupation: fd.get("occupation") || "",
    address: fd.get("address"),
    remarks: fd.get("remarks") || "",
    date: new Date().toISOString(),
    status: "New"
  });
  localStorage.setItem("priyam_admissions", JSON.stringify(applications));

  alert(`Thank you! Admission application for ${fd.get("studentName")} has been submitted successfully. We will contact you for the next steps.`);
  form.reset();
}
=======
>>>>>>> a829100b396a3275704ae0fe9760ec72fdca557a
