// Default data for Priyam School Website
// Admin can change everything from Admin Panel

const DEFAULT_DATA = {
  site: {
    name: "Priyam International School",
    tagline: "Excellence in Education • Character • Leadership",
    logoText: "PIS",
    phone: "+91 98765 43210",
    email: "info@priyamschool.edu.in",
    address: "Sector 15, Knowledge Park, New Delhi - 110001",
    facebook: "#",
    instagram: "#",
    youtube: "#",
    twitter: "#"
  },

  hero: {
    title: "Welcome to Priyam International School",
    subtitle: "Nurturing Young Minds for a Brighter Tomorrow",
    buttonText: "Apply for Admission",
    buttonLink: "#admissions",
    backgroundImage: ""
  },

  about: {
    title: "About Our School",
    content: "Priyam International School is a premier educational institution dedicated to providing holistic education. Established with a vision to nurture future leaders, we focus on academic excellence, character building, and overall personality development. Our experienced faculty, modern infrastructure, and student-centric approach make us one of the best schools in the region.",
    mission: "To provide quality education that empowers students to become responsible global citizens.",
    vision: "To be a center of excellence in education that inspires lifelong learning and innovation.",
    stats: [
      { number: "2500+", label: "Students" },
      { number: "120+", label: "Teachers" },
      { number: "25+", label: "Years of Excellence" },
      { number: "50+", label: "Awards" }
    ]
  },

  academics: {
    title: "Academics",
    subtitle: "Comprehensive Curriculum for Holistic Growth",
    courses: [
      {
        id: 1,
        title: "Primary Wing (I - V)",
        description: "Foundation years focusing on basic literacy, numeracy, and creative development through activity-based learning.",
        icon: "📚"
      },
      {
        id: 2,
        title: "Middle Wing (VI - VIII)",
        description: "Building strong academic foundation with introduction to specialized subjects and co-curricular activities.",
        icon: "🔬"
      },
      {
        id: 3,
        title: "Secondary Wing (IX - X)",
        description: "CBSE curriculum with focus on board examination preparation and skill development.",
        icon: "📖"
      },
      {
        id: 4,
        title: "Senior Secondary (XI - XII)",
        description: "Science, Commerce & Humanities streams with career counseling and competitive exam guidance.",
        icon: "🎓"
      }
    ]
  },

  admissions: {
    title: "Admissions Open 2026-27",
    content: "We welcome applications for the academic session 2026-27. Limited seats available in all classes. Early application is recommended.",
    steps: [
      { step: "1", title: "Enquiry", desc: "Fill the online enquiry form or visit school" },
      { step: "2", title: "Registration", desc: "Submit registration form with required documents" },
      { step: "3", title: "Interaction", desc: "Child & parent interaction with admission team" },
      { step: "4", title: "Confirmation", desc: "Fee payment and admission confirmation" }
    ],
    documents: ["Birth Certificate", "Previous School TC", "Aadhaar Card", "Passport Size Photos", "Address Proof"],
    feeNote: "Fee structure and detailed prospectus available on request."
  },

  faculty: {
    title: "Our Faculty",
    subtitle: "Experienced & Dedicated Educators",
    members: [
      {
        id: 1,
        name: "Dr. Anjali Sharma",
        position: "Principal",
        qualification: "Ph.D. Education, M.Ed.",
        image: "",
        bio: "25+ years of experience in school administration and academic leadership."
      },
      {
        id: 2,
        name: "Mr. Rajesh Kumar",
        position: "Vice Principal",
        qualification: "M.Sc. Physics, B.Ed.",
        image: "",
        bio: "Specialist in STEM education and student mentoring."
      },
      {
        id: 3,
        name: "Ms. Priya Mehta",
        position: "Head of Academics",
        qualification: "M.A. English, B.Ed.",
        image: "",
        bio: "Expert in curriculum design and teacher training."
      },
      {
        id: 4,
        name: "Mr. Amit Verma",
        position: "Sports Director",
        qualification: "M.P.Ed.",
        image: "",
        bio: "National level coach with focus on overall fitness."
      }
    ]
  },

  gallery: {
    title: "School Gallery",
    subtitle: "Moments of Learning & Joy",
    images: [
      { id: 1, title: "Annual Day 2025", category: "Events", url: "" },
      { id: 2, title: "Science Exhibition", category: "Academics", url: "" },
      { id: 3, title: "Sports Day", category: "Sports", url: "" },
      { id: 4, title: "Classroom Learning", category: "Campus", url: "" },
      { id: 5, title: "Cultural Fest", category: "Events", url: "" },
      { id: 6, title: "Library", category: "Campus", url: "" }
    ]
  },

  news: {
    title: "News & Events",
    items: [
      {
        id: 1,
        title: "Admissions Open for 2026-27",
        date: "2026-12-01",
        excerpt: "Applications are now open for the new academic session. Limited seats available.",
        content: "Priyam International School is pleased to announce that admissions for the academic year 2026-27 are now open. Interested parents are requested to fill the enquiry form or visit the school office during working hours."
      },
      {
        id: 2,
        title: "Annual Sports Day Celebrated",
        date: "2026-11-15",
        excerpt: "Students showcased their athletic talent in a grand sports day event.",
        content: "The annual sports day was held with great enthusiasm. Students from all classes participated in various track and field events."
      },
      {
        id: 3,
        title: "Science Fair Winners",
        date: "2026-10-20",
        excerpt: "Our students won top prizes at the inter-school science fair.",
        content: "Congratulations to our young scientists who secured first and second positions at the zonal science exhibition."
      }
    ]
  },

  contact: {
    title: "Contact Us",
    subtitle: "We would love to hear from you",
    mapEmbed: "",
    workingHours: "Monday - Saturday: 8:00 AM - 4:00 PM"
  },

  // Admin credentials (change from admin panel recommended)
  admin: {
    username: "admin",
    password: "admin123"
  }
};

// Helper to get data from localStorage or default
function getSchoolData() {
  try {
    const saved = localStorage.getItem("priyam_school_data");
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error("Error loading data", e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

// Save data
function saveSchoolData(data) {
  localStorage.setItem("priyam_school_data", JSON.stringify(data));
}

// Reset to default
function resetToDefault() {
  localStorage.removeItem("priyam_school_data");
  return getSchoolData();
}
