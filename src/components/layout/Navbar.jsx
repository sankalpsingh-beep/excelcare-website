import { Link, useLocation } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Phone,
  MapPin,
  CalendarCheck2,
  ChevronDown,
  Menu,
  X,
  Search,
  ArrowRight,
} from "lucide-react";

import logo from "../../assets/images/Logo inPNG (1).png";


const specialityMenu = [
  {
    group: "Surgical",
    items: [
  "Orthopaedics",
      "Onco",
      "ESMI - Sports Medicine",
      "General Surgery",
    ].sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: "base" })
    ),
  },
  {
    group: "Medical",
    items: [
      "General Medicine",
      "Cardiology",
      "Geriatrics",
      "Pulmonology",
      "Nephrology",
      "Natural Bypass / EECP",
    ].sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: "base" })
    ),
  },
].sort((a, b) =>
  a.group.localeCompare(b.group, undefined, { sensitivity: "base" })
);

const servicesMenu = [
  "24/7 Emergency & Trauma",
  "ICU & Critical Care",
  "Operation Theatres",
  "Homecare Services",
  "Laboratory Services",
  "Pharmacy",
  "Radiology & Imaging / CT Scan",
  "Dialysis Unit",
];

const patientResourcesMenu = [
  "Admission & Discharge Guide",
  "Announcements & Collaborations",
  "Health Packages",
  "Insurance & TPA",
  "Visitor Information",
].sort((a, b) =>
  a.localeCompare(b, undefined, { sensitivity: "base" })
);

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\//g, " ")
    .replace(/-/g, " ")
    .replace(/\s+/g, "-")
    .trim();
}

function getCustomLink(item, title) {
  const cleanItem = item.trim();

  const customLinks = {
    // Specialities
    Ortho: "/specialities/orthopaedics",
    Orthopaedics: "/specialities/orthopaedics",
    Onco: "/specialities/onco-surgery",
    ESMI: "/specialities/esmi",
    "ESMI - Sports Medicine": "/specialities/esmi",
    "General Surgery": "/specialities/general-surgery",
    "General Medicine": "/specialities/general-medicine",
    Cardiology: "/specialities/cardiology",
    Geriatrics: "/specialities/geriatrics",
    Pulmonology: "/specialities/pulmonology",
    Nephrology: "/specialities/nephrology",
    "Natural Bypass / EECP": "/specialities/natural-bypass-eecp",

    // Services
    "24/7 Emergency & Trauma": "/services/emergency-and-trauma",
    "24/7 / Emergency Care / Ambulance":
      "/services/emergency-and-trauma",
    "24/7 / Emergency Care / Ambulance ":
      "/services/emergency-and-trauma",
    "Emergency Care": "/services/emergency-and-trauma",
    "Ambulance Service": "/services/emergency-and-trauma",
    "Trauma Care 24/7": "/services/emergency-and-trauma",
    "ICU & Critical Care": "/services/icu-and-critical-care",
    "Operation Theatres": "/services/operation-theatres",
    "Homecare Services": "/services/homecare-services",
    "Laboratory Services": "/services/laboratory-services",
    Pharmacy: "/services/pharmacy",
    "Radiology & Imaging / CT Scan":
      "/services/radiology-and-imaging",
    "Radiology & Imaging/ CT Scan":
      "/services/radiology-and-imaging",
    "Radiology & Imaging/ CT Scan ":
      "/services/radiology-and-imaging",
    "Dialysis Unit": "/services/dialysis-unit",

    // Resources
    "Announcements & Collaborations": "/announcements",
    "Admission & Discharge Guide": "/admission-discharge",
    "Insurance & TPA": "/resources/insurance-and-tpa",
    "Visitor Information": "/visitor-information",
    "Health Packages": "/health-packages",
  };

  return (
    customLinks[cleanItem] ||
    customLinks[item] ||
    `/${slugify(title)}/${slugify(cleanItem)}`
  );
}

function isDisabledDropdownItem(item, title) {
  if (title !== "Specialities") {
    return false;
  }

  const disabledSpecialities = ["Onco", "Geriatrics"];

  return disabledSpecialities.includes(item.trim());
}

/* =========================================================
   DROPDOWN MENU
========================================================= */

function DropdownMenu({
  items,
  title,
  viewAllLink,
  onNavigate,
}) {
  const isGrouped =
    Array.isArray(items) &&
    items.length > 0 &&
    typeof items[0] === "object";

  const [openGroup, setOpenGroup] = useState(null);

  return (
    <div className="navbar-dropdown-menu">
      <div className="navbar-dropdown-title">{title}</div>

      {isGrouped
        ? items.map((section) => {
            const isOpen = openGroup === section.group;

            return (
              <div
                className={`navbar-dropdown-section${
                  isOpen ? " is-open" : ""
                }`}
                key={section.group}
                onMouseEnter={() => setOpenGroup(section.group)}
              >
                <button
                  type="button"
                  className="navbar-dropdown-group-title"
                  onClick={() =>
                    setOpenGroup((current) =>
                      current === section.group ? null : section.group
                    )
                  }
                  aria-expanded={isOpen}
                >
                  <span>{section.group}</span>

                  <ChevronDown
                    size={15}
                    className={
                      isOpen
                        ? "navbar-dropdown-group-chevron navbar-dropdown-group-chevron-open"
                        : "navbar-dropdown-group-chevron"
                    }
                  />
                </button>

                {isOpen && (
                  <div className="navbar-dropdown-group-items">
                    {section.items.map((item) =>
                      isDisabledDropdownItem(item, title) ? (
                        <span
                          key={item}
                          className="navbar-dropdown-item navbar-dropdown-item-disabled"
                          aria-disabled="true"
                        >
                          {item}
                        </span>
                      ) : (
                        <Link
                          key={item}
                          to={getCustomLink(item, title)}
                          className="navbar-dropdown-item"
                          onClick={onNavigate}
                        >
                          {item}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            );
          })
        : items.map((item) =>
            isDisabledDropdownItem(item, title) ? (
              <span
                key={item}
                className="navbar-dropdown-item navbar-dropdown-item-disabled"
                aria-disabled="true"
              >
                {item}
              </span>
            ) : (
              <Link
                key={item}
                to={getCustomLink(item, title)}
                className="navbar-dropdown-item"
                onClick={onNavigate}
              >
                {item}
              </Link>
            )
          )}

      {viewAllLink && (
        <Link
          to={viewAllLink}
          className="navbar-dropdown-view-all"
          onClick={onNavigate}
        >
          <span>View All {title}</span>
          <span>→</span>
        </Link>
      )}
    </div>
  );
}

/* =========================================================
   MAIN NAVBAR
========================================================= */

export default function Navbar() {
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [mobileSpecialityGroup, setMobileSpecialityGroup] = useState(null);

  /* DESKTOP DROPDOWN HOVER TIMER */
  const dropdownCloseTimer = useRef(null);

  const openDesktopDropdown = (dropdown) => {
    if (dropdownCloseTimer.current) {
      window.clearTimeout(dropdownCloseTimer.current);
      dropdownCloseTimer.current = null;
    }

    setOpenDropdown(dropdown);
  };

  const scheduleDesktopDropdownClose = () => {
    if (dropdownCloseTimer.current) {
      window.clearTimeout(dropdownCloseTimer.current);
    }

    dropdownCloseTimer.current = window.setTimeout(() => {
      setOpenDropdown(null);
      dropdownCloseTimer.current = null;
    }, 220);
  };

  const cancelDesktopDropdownClose = () => {
    if (dropdownCloseTimer.current) {
      window.clearTimeout(dropdownCloseTimer.current);
      dropdownCloseTimer.current = null;
    }
  };

  /* SEARCH STATES */
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);

  const navLinks = [
    {
      label: "Home",
      to: "/",
    },
    {
      label: "About",
      to: "/about",
    },
    {
      label: "Specialities",
      dropdown: "specialities",
      items: specialityMenu,
      viewAllLink: "/specialities",
    },
    {
      label: "Doctors",
      to: "/doctors",
    },
    {
      label: "Services",
      dropdown: "services",
      items: servicesMenu,
      viewAllLink: "/services",
    },
    {
      label: "Resources",
      dropdown: "resources",
      items: patientResourcesMenu,
    },
    {
      label: "Careers",
      to: "/careers",
    },
    {
      label: "Contact",
      to: "/contact",
    },
  ];

  /* =========================================================
     SCROLL
  ========================================================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (dropdownCloseTimer.current) {
        window.clearTimeout(dropdownCloseTimer.current);
      }
    };
  }, []);

  /* =========================================================
     ROUTE CHANGE
  ========================================================= */

  useEffect(() => {
    setMobileOpen(false);
    setMobileDropdown(null);
    setMobileSpecialityGroup(null);
    setOpenDropdown(null);
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
    setSearchPerformed(false);
    setSearchSuggestions([]);
  }, [location.pathname]);

  /* Exact-section navigation for search results */
  useEffect(() => {
    let timers = [];

    const scrollToCurrentHash = () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers = [];

      const targetId = decodeURIComponent(window.location.hash.slice(1));
      if (!targetId) return;

      [100, 300, 700, 1200, 2000].forEach((delay, index) => {
        timers.push(
          window.setTimeout(() => {
            const target = document.getElementById(targetId);
            if (!target) return;

            const top =
              window.scrollY + target.getBoundingClientRect().top - 150;

            window.scrollTo({
              top: Math.max(0, top),
              left: 0,
              behavior: index === 0 ? "smooth" : "auto",
            });
          }, delay)
        );
      });
    };

    scrollToCurrentHash();
    window.addEventListener("hashchange", scrollToCurrentHash);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("hashchange", scrollToCurrentHash);
    };
  }, [location.pathname]);

  /* =========================================================
     BODY LOCK
  ========================================================= */

  useEffect(() => {
    if (mobileOpen || searchOpen) {
      document.body.classList.add("navbar-menu-open");
    } else {
      document.body.classList.remove("navbar-menu-open");
    }

    return () => {
      document.body.classList.remove("navbar-menu-open");
    };
  }, [mobileOpen, searchOpen]);

  /* =========================================================
     DESKTOP RESPONSIVE
  ========================================================= */

  useEffect(() => {
    const desktopQuery = window.matchMedia(
      "(min-width: 901px)"
    );

    const closeMobileMenuOnDesktop = (event) => {
      if (!event.matches) return;

      setMobileOpen(false);
      setMobileDropdown(null);
    };

    desktopQuery.addEventListener(
      "change",
      closeMobileMenuOnDesktop
    );

    return () => {
      desktopQuery.removeEventListener(
        "change",
        closeMobileMenuOnDesktop
      );
    };
  }, []);

  /* =========================================================
     ESCAPE KEY
  ========================================================= */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
        setSearchResults([]);
        setSearchPerformed(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* =========================================================
     ACTIVE LINK
  ========================================================= */

  const isActive = (to) => {
    if (to === "/") {
      return location.pathname === "/";
    }

    return location.pathname.startsWith(to);
  };

  /* =========================================================
     CLOSE NAVIGATION
  ========================================================= */

  const closeNavigation = () => {
    cancelDesktopDropdownClose();
    setMobileOpen(false);
    setMobileDropdown(null);
    setMobileSpecialityGroup(null);
    setOpenDropdown(null);
  };

  /* =========================================================
     LOGO CLICK
  ========================================================= */

  const handleLogoClick = () => {
    closeNavigation();
    setSearchOpen(false);

    window.setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }, 0);
  };

  /* =========================================================
     OPEN SEARCH
  ========================================================= */

  const openSearch = () => {
    setMobileOpen(false);
    setMobileDropdown(null);
    setOpenDropdown(null);
    setSearchOpen(true);

    window.setTimeout(() => {
      const input = document.querySelector(
        ".navbar-search-input"
      );

      if (input) {
        input.focus();
      }
    }, 100);
  };

  /* =========================================================
     CLOSE SEARCH
  ========================================================= */

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
    setSearchPerformed(false);
    setSearchSuggestions([]);
  };

  /* =========================================================
     BUILD SEARCHABLE NAV DATA
  ========================================================= */

  const searchableNavigation = useMemo(() => {
    const result = [];

    navLinks.forEach((link) => {
      if (link.to) {
        result.push({
          title: link.label,
          category: "Navigation",
          to: link.to,
        });
      }

      if (link.dropdown && Array.isArray(link.items)) {
        if (
          link.items.length > 0 &&
          typeof link.items[0] === "object"
        ) {
          link.items.forEach((section) => {
            section.items.forEach((item) => {
              if (
                !isDisabledDropdownItem(
                  item,
                  link.label
                )
              ) {
                result.push({
                  title: item,
                  category: link.label,
                  to: getCustomLink(
                    item,
                    link.label
                  ),
                });
              }
            });
          });
        } else {
          link.items.forEach((item) => {
            result.push({
              title: item,
              category: link.label,
              to: getCustomLink(
                item,
                link.label
              ),
            });
          });
        }
      }

      if (link.viewAllLink) {
        result.push({
          title: `View All ${link.label}`,
          category: link.label,
          to: link.viewAllLink,
        });
      }
    });

    return result;
  }, []);

  /* =========================================================
     GLOBAL SITE KEYWORD SEARCH

     These are useful site-wide destinations that may not be
     present as normal Navbar menu items or visible text.
  ========================================================= */

  const siteKeywordSearchIndex = [
    {
      keywords: [
        "location",
        "map",
        "hospital location",
        "hospital map",
        "address",
        "directions",
        "find us",
        "where are you",
      ],
      title: "Location & Map",
      category: "Contact",
      to: "/contact",
    },
    {
      keywords: [
        "testimonial",
        "testimonials",
        "review",
        "reviews",
        "patient reviews",
        "patient testimonials",
        "patient feedback",
      ],
      title: "Patient Testimonials",
      category: "Home",
      to: "/#patient-testimonials",
      targetId: "patient-testimonials",
    },
    {
      keywords: [
        "health package",
        "health packages",
        "package",
        "packages",
        "health checkup",
        "preventive health package",
      ],
      title: "Health Packages",
      category: "Resources",
      to: "/health-packages",
    },
    {
      keywords: [
        "appointment",
        "book appointment",
        "book an appointment",
        "request appointment",
        "request an appointment",
        "req appointment",
        "req an appointment",
        "appointment booking",
      ],
      title: "Request an Appointment",
      category: "Appointments",
      to: "/book-appointment",
    },
    {
      keywords: [
        "phone",
        "call",
        "contact number",
        "contact us",
      ],
      title: "Contact Us",
      category: "Contact",
      to: "/contact",
    },

    // -----------------------------
    // Specialities / departments
    // -----------------------------
    {
      keywords: [
        "heart",
        "heart doctor",
        "cardiac",
        "cardiology",
        "chest pain",
        "heart checkup",
      ],
      title: "Cardiology",
      category: "Specialities",
      to: "/specialities/cardiology",
    },
    {
      keywords: [
        "general medicine",
        "physician",
        "general physician",
        "internal medicine",
        "fever",
        "diabetes",
        "blood pressure",
      ],
      title: "General Medicine",
      category: "Specialities",
      to: "/specialities/general-medicine",
    },
    {
      keywords: [
        "kidney",
        "kidney doctor",
        "nephrology",
        "renal",
        "kidney disease",
      ],
      title: "Nephrology",
      category: "Specialities",
      to: "/specialities/nephrology",
    },
    {
      keywords: [
        "lung",
        "lungs",
        "lung doctor",
        "pulmonology",
        "asthma",
        "breathing",
        "respiratory",
      ],
      title: "Pulmonology",
      category: "Specialities",
      to: "/specialities/pulmonology",
    },
    {
      keywords: [
        "orthopaedics",
        "orthopedics",
        "ortho",
        "bone",
        "bones",
        "joint pain",
        "knee pain",
        "shoulder pain",
        "fracture",
        "knee replacement",
        "total knee replacement",
        "tkr",
        "hip replacement",
        "total hip replacement",
        "thr",
        "joint replacement",
        "joint replacement surgery",
        "knee surgery",
        "hip surgery",
        "knee arthritis",
        "osteoarthritis",
      ],
      title: "Orthopaedics",
      category: "Specialities",
      to: "/specialities/orthopaedics",
    },
    {
      keywords: [
        "sports medicine",
        "esmi",
        "physiotherapy",
        "physio",
        "sports injury",
        "rehab",
        "rehabilitation",
        "performance recovery",
      ],
      title: "ESMI - Sports Medicine",
      category: "Specialities",
      to: "/specialities/esmi",
    },
    {
      keywords: [
        "general surgery",
        "surgeon",
        "surgery",
        "laparoscopic surgery",
        "hernia",
        "gallbladder",
      ],
      title: "General Surgery",
      category: "Specialities",
      to: "/specialities/general-surgery",
    },
    {
      keywords: [
        "eecp",
        "natural bypass",
        "non surgical heart treatment",
        "non-surgical heart treatment",
        "eecp treatment",
        "enhanced external counterpulsation",
        "heart block treatment without surgery",
        "angina treatment",
        "chest pain treatment",
        "cardiac rehabilitation",
      ],
      title: "Natural Bypass / EECP",
      category: "Specialities",
      to: "/specialities/natural-bypass-eecp",
    },

    {
      keywords: [
        "geriatrics",
        "geriatric",
        "elderly care",
        "senior citizen care",
        "old age care",
        "elderly doctor",
        "geriatric physician",
        "memory issues elderly",
        "frailty",
        "falls in elderly",
        "multiple medicines",
      ],
      title: "Geriatrics",
      category: "Specialities",
      to: "/specialities/geriatrics",
    },
    {
      keywords: [
        "oncology",
        "cancer",
        "cancer doctor",
        "cancer specialist",
        "tumour",
        "tumor",
        "cancer surgery",
        "oncology consultation",
        "cancer screening",
      ],
      title: "Oncology",
      category: "Specialities",
      to: "/specialities/onco-surgery",
    },

    // -----------------------------
    // Services
    // -----------------------------
    {
      keywords: [
        "emergency",
        "trauma",
        "24/7 emergency",
        "ambulance",
        "accident",
        "urgent care",
      ],
      title: "24/7 Emergency & Trauma",
      category: "Services",
      to: "/services/emergency-and-trauma",
    },
    {
      keywords: [
        "icu",
        "critical care",
        "intensive care",
        "ventilator",
        "critical patient",
      ],
      title: "ICU & Critical Care",
      category: "Services",
      to: "/services/icu-and-critical-care",
    },
    {
      keywords: [
        "operation theatre",
        "operation theatres",
        "ot",
        "surgery theatre",
      ],
      title: "Operation Theatres",
      category: "Services",
      to: "/services/operation-theatres",
    },
    {
      keywords: [
        "homecare",
        "home care",
        "home nursing",
        "home visit",
        "home sample collection",
      ],
      title: "Homecare Services",
      category: "Services",
      to: "/services/homecare-services",
    },
    {
      keywords: [
        "lab",
        "laboratory",
        "blood test",
        "blood tests",
        "diagnostic test",
        "lab test",
      ],
      title: "Laboratory Services",
      category: "Services",
      to: "/services/laboratory-services",
    },
    {
      keywords: [
        "pharmacy",
        "medicine",
        "medicines",
        "medical store",
      ],
      title: "Pharmacy",
      category: "Services",
      to: "/services/pharmacy",
    },
    {
      keywords: [
        "radiology",
        "imaging",
        "ct",
        "ct scan",
        "scan",
        "x ray",
        "x-ray",
        "ultrasound",
      ],
      title: "Radiology & Imaging / CT Scan",
      category: "Services",
      to: "/services/radiology-and-imaging",
    },
    {
      keywords: [
        "dialysis",
        "dialysis unit",
        "kidney dialysis",
        "hemodialysis",
      ],
      title: "Dialysis Unit",
      category: "Services",
      to: "/services/dialysis-unit",
    },

    // -----------------------------
    // Patient resources
    // -----------------------------
    {
      keywords: [
        "announcement",
        "announcements",
        "collaboration",
        "collaborations",
        "partnership",
        "partnerships",
        "hospital updates",
        "news",
        "latest updates",
      ],
      title: "Announcements & Collaborations",
      category: "Resources",
      to: "/announcements",
    },
    {
      keywords: [
        "admission",
        "discharge",
        "admission process",
        "discharge process",
        "hospital admission",
      ],
      title: "Admission & Discharge Guide",
      category: "Resources",
      to: "/admission-discharge",
    },
    {
      keywords: [
        "insurance",
        "tpa",
        "cashless",
        "cashless insurance",
        "insurance companies",
      ],
      title: "Insurance & TPA",
      category: "Resources",
      to: "/resources/insurance-and-tpa",
    },
    {
      keywords: [
        "visitor",
        "visitors",
        "visiting hours",
        "visitor information",
      ],
      title: "Visitor Information",
      category: "Resources",
      to: "/visitor-information",
    },

    // -----------------------------
    // More symptom-based searches
    // -----------------------------
    {
      keywords: [
        "chest discomfort",
        "palpitations",
        "fast heartbeat",
        "slow heartbeat",
        "high bp",
        "hypertension",
        "shortness of breath",
        "heart screening",
        "ecg",
        "echo",
        "echocardiography",
        "angiogram",
        "angiography",
        "angioplasty",
        "stent",
        "pacemaker",
        "heart attack",
        "coronary artery disease",
        "cad",
        "arrhythmia",
        "heart failure",
        "cardiac checkup",
        "cardiac consultation",
      ],
      title: "Cardiology",
      category: "Symptoms & Care",
      to: "/specialities/cardiology",
    },
    {
      keywords: [
        "cough",
        "chronic cough",
        "wheezing",
        "breathlessness",
        "sleep apnea",
        "snoring",
        "lung infection",
        "pneumonia",
        "copd",
        "bronchitis",
        "pulmonary function test",
        "pft",
        "spirometry",
        "oxygen therapy",
        "lung function test",
        "asthma treatment",
        "copd treatment",
        "sleep study",
        "sleep apnea treatment",
        "respiratory infection",
      ],
      title: "Pulmonology",
      category: "Symptoms & Care",
      to: "/specialities/pulmonology",
    },
    {
      keywords: [
        "back pain",
        "neck pain",
        "joint stiffness",
        "arthritis",
        "sports pain",
        "sprain",
        "ligament injury",
        "acl",
        "meniscus",
        "shoulder injury",
        "hip pain",
        "ankle pain",
        "knee replacement",
        "hip replacement",
        "joint replacement",
        "knee replacement surgery",
        "hip replacement surgery",
        "total knee replacement",
        "total hip replacement",
        "tkr",
        "thr",
        "osteoarthritis knee",
        "severe knee arthritis",
      ],
      title: "Orthopaedics",
      category: "Symptoms & Care",
      to: "/specialities/orthopaedics",
    },
    {
      keywords: [
        "fever",
        "viral fever",
        "infection",
        "fatigue",
        "weakness",
        "body pain",
        "sugar",
        "diabetes treatment",
        "thyroid",
        "cholesterol",
        "general checkup",
        "hypertension treatment",
        "diabetes management",
        "thyroid treatment",
        "infection treatment",
        "fever treatment",
        "adult medicine",
        "internal medicine consultation",
        "medical checkup",
      ],
      title: "General Medicine",
      category: "Symptoms & Care",
      to: "/specialities/general-medicine",
    },
    {
      keywords: [
        "kidney failure",
        "creatinine",
        "high creatinine",
        "protein in urine",
        "swelling legs",
        "kidney stones",
        "renal failure",
        "ckd",
        "chronic kidney disease",
        "kidney biopsy",
        "nephrotic syndrome",
        "nephritis",
        "electrolyte imbalance",
        "kidney infection",
        "renal consultation",
        "dialysis consultation",
        "kidney function",
      ],
      title: "Nephrology",
      category: "Symptoms & Care",
      to: "/specialities/nephrology",
    },
    {
      keywords: [
        "gallstones",
        "gall stone",
        "hernia surgery",
        "appendix",
        "appendicitis",
        "piles",
        "fissure",
        "fistula",
        "laser surgery",
        "laparoscopy",
        "diabetic foot",
        "appendix surgery",
        "appendectomy",
        "gallbladder surgery",
        "laparoscopic gallbladder surgery",
        "cholecystectomy",
        "hernia repair",
        "piles surgery",
        "fissure treatment",
        "fistula surgery",
        "laser piles surgery",
        "minor surgery",
        "surgical consultation",
      ],
      title: "General Surgery",
      category: "Symptoms & Care",
      to: "/specialities/general-surgery",
    },
    {
      keywords: [
        "sports rehab",
        "knee rehab",
        "shoulder rehab",
        "post surgery rehab",
        "post-operative rehab",
        "strength training",
        "mobility",
        "return to sport",
        "athlete recovery",
        "pain rehabilitation",
        "sports physiotherapy",
        "physiotherapy treatment",
        "post injury rehab",
        "post operative physiotherapy",
        "acl rehabilitation",
        "knee physiotherapy",
        "shoulder physiotherapy",
        "back rehabilitation",
        "strength and conditioning",
        "sports performance",
        "injury prevention",
      ],
      title: "ESMI - Sports Medicine",
      category: "Symptoms & Care",
      to: "/specialities/esmi",
    },

    // -----------------------------
    // Emergency / urgent symptoms
    // -----------------------------
    {
      keywords: [
        "severe chest pain",
        "unconscious",
        "loss of consciousness",
        "stroke symptoms",
        "seizure",
        "road accident",
        "bleeding",
        "major injury",
        "emergency room",
        "er",
        "casualty",
        "ambulance number",
      ],
      title: "24/7 Emergency & Trauma",
      category: "Emergency",
      to: "/services/emergency-and-trauma",
    },

    // -----------------------------
    // Diagnostics / tests
    // -----------------------------
    {
      keywords: [
        "ct scan",
        "brain scan",
        "chest ct",
        "abdomen ct",
        "radiology test",
        "diagnostic imaging",
        "scan centre",
        "scan center",
      ],
      title: "Radiology & Imaging / CT Scan",
      category: "Diagnostics",
      to: "/services/radiology-and-imaging",
    },
    {
      keywords: [
        "cbc",
        "blood sugar test",
        "hba1c",
        "thyroid test",
        "kidney function test",
        "liver function test",
        "urine test",
        "lab reports",
        "pathology",
      ],
      title: "Laboratory Services",
      category: "Diagnostics",
      to: "/services/laboratory-services",
    },

    // -----------------------------
    // Hospital facilities
    // -----------------------------
    {
      keywords: [
        "icu bed",
        "critical care bed",
        "hdu",
        "ventilator support",
        "intensive monitoring",
        "critical patient care",
      ],
      title: "ICU & Critical Care",
      category: "Facilities",
      to: "/services/icu-and-critical-care",
    },
    {
      keywords: [
        "surgery room",
        "operation room",
        "operating theatre",
        "operating room",
        "modular ot",
      ],
      title: "Operation Theatres",
      category: "Facilities",
      to: "/services/operation-theatres",
    },
    {
      keywords: [
        "dialysis center",
        "dialysis centre",
        "24/7 dialysis",
        "icu dialysis",
        "renal dialysis",
      ],
      title: "Dialysis Unit",
      category: "Facilities",
      to: "/services/dialysis-unit",
    },

    // -----------------------------
    // Access / hospital information
    // -----------------------------
    {
      keywords: [
        "hospital address",
        "excelcare address",
        "banashankari hospital",
        "hospital near banashankari",
        "directions to hospital",
        "google maps",
        "how to reach",
      ],
      title: "Location & Map",
      category: "Contact",
      to: "/contact",
    },
    {
      keywords: [
        "hospital phone number",
        "excelcare phone number",
        "reception number",
        "contact hospital",
        "enquiry number",
        "enquiries",
      ],
      title: "Contact Us",
      category: "Contact",
      to: "/contact",
    },
    {
      keywords: [
        "book doctor",
        "doctor appointment",
        "consultation booking",
        "opd appointment",
        "schedule appointment",
        "see doctor",
        "consult doctor",
      ],
      title: "Request an Appointment",
      category: "Appointments",
      to: "/book-appointment",
    },
    {
      keywords: [
        "doctor",
        "doctors",
        "consultant",
        "consultants",
        "specialist",
        "specialists",
        "find doctor",
        "find specialist",
        "medical team",
      ],
      title: "Find a Doctor",
      category: "Doctors",
      to: "/doctors",
    },

    // -----------------------------
    // Insurance / billing / visit
    // -----------------------------
    {
      keywords: [
        "cashless treatment",
        "cashless hospital",
        "insurance approval",
        "tpa desk",
        "insurance desk",
        "mediclaim",
        "health insurance",
      ],
      title: "Insurance & TPA",
      category: "Resources",
      to: "/resources/insurance-and-tpa",
    },
    {
      keywords: [
        "patient admission",
        "hospital discharge",
        "room admission",
        "admission documents",
        "discharge summary",
        "hospital stay",
      ],
      title: "Admission & Discharge Guide",
      category: "Resources",
      to: "/admission-discharge",
    },
    {
      keywords: [
        "checkup package",
        "full body checkup",
        "master health checkup",
        "preventive checkup",
        "executive health checkup",
        "annual health check",
      ],
      title: "Health Packages",
      category: "Resources",
      to: "/health-packages",
    },

    // -----------------------------
    // Homecare / pharmacy
    // -----------------------------
    {
      keywords: [
        "nurse at home",
        "nursing at home",
        "doctor home visit",
        "sample collection at home",
        "medicine delivery",
        "home healthcare",
      ],
      title: "Homecare Services",
      category: "Services",
      to: "/services/homecare-services",
    },
    {
      keywords: [
        "drug store",
        "hospital pharmacy",
        "buy medicine",
        "medicine counter",
        "prescription medicine",
      ],
      title: "Pharmacy",
      category: "Services",
      to: "/services/pharmacy",
    },

    // -----------------------------
    // About / careers
    // -----------------------------
    {
      keywords: [
        "about excelcare",
        "about hospital",
        "hospital information",
        "who we are",
        "excelcare hospital",
      ],
      title: "About ExcelCare",
      category: "Navigation",
      to: "/about",
    },
    {
      keywords: [
        "jobs",
        "job openings",
        "vacancy",
        "vacancies",
        "career",
        "careers",
        "work with us",
        "hospital jobs",
      ],
      title: "Careers",
      category: "Navigation",
      to: "/careers",
    },
  ];

  /* =========================================================
     SEARCH NAVIGATION + SITE KEYWORDS
  ========================================================= */

  const normalizeSearchText = (value = "") =>
    value
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();

  const performSearch = () => {
    const query = normalizeSearchText(searchQuery);

    if (!query) {
      setSearchResults([]);
      setSearchPerformed(false);
      return;
    }

    const results = [];
    const seen = new Set();

    /* -----------------------------------------
       0. SITE-WIDE KEYWORD DESTINATIONS
    ----------------------------------------- */

    siteKeywordSearchIndex.forEach((item) => {
      const matches = item.keywords.some((keyword) => {
        const normalizedKeyword = normalizeSearchText(keyword);

        const queryWords = query.split(" ").filter(Boolean);
        const keywordWords = normalizedKeyword.split(" ").filter(Boolean);

        const everyQueryWordMatches = queryWords.every((word) =>
          keywordWords.some(
            (keywordWord) =>
              keywordWord === word ||
              keywordWord.startsWith(word) ||
              word.startsWith(keywordWord)
          )
        );

        return (
          normalizedKeyword === query ||
          normalizedKeyword.startsWith(query) ||
          normalizedKeyword.includes(query) ||
          query.includes(normalizedKeyword) ||
          everyQueryWordMatches
        );
      });

      if (matches) {
        const key = `site-${item.title}-${item.to}`;

        if (!seen.has(key)) {
          seen.add(key);

          results.push({
            title: item.title,
            category: item.category,
            to: item.to,
            targetId: item.targetId,
            source: "site",
          });
        }
      }
    });

    /* -----------------------------------------
       1. NAVBAR / NAVIGATION RESULTS
    ----------------------------------------- */

    searchableNavigation.forEach((item) => {
      const title = normalizeSearchText(item.title);

      if (
        title === query ||
        title.startsWith(query) ||
        title.includes(query)
      ) {
        const key = `navigation-${title}-${item.to}`;

        if (!seen.has(key)) {
          seen.add(key);

          results.push({
            ...item,
            source: "navigation",
          });
        }
      }
    });

    /* -----------------------------------------
       2. KEYWORD RESULTS FROM THE CURRENT PAGE
       Only meaningful content is searched.
       This avoids random duplicate DOM text.
    ----------------------------------------- */

    const pageSelectors = [
      "main h1",
      "main h2",
      "main h3",
      "main h4",
      "main p",
      "main li",
      "main [data-search]",
      "main [id]",
    ].join(", ");

    const elements = Array.from(
      document.querySelectorAll(pageSelectors)
    );

    elements.forEach((element) => {
      // Skip hidden elements and the search modal itself.
      if (
        element.closest(
          ".navbar-search-overlay, .navbar-search-modal"
        )
      ) {
        return;
      }

      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);

      if (
        style.display === "none" ||
        style.visibility === "hidden" ||
        rect.width === 0 ||
        rect.height === 0
      ) {
        return;
      }

      const text = element.innerText?.replace(/\s+/g, " ").trim();

      if (!text || text.length < 3) return;

      const normalized = normalizeSearchText(text);

      if (!normalized.includes(query)) return;

      // Avoid returning huge parent containers when a smaller
      // heading/paragraph already contains the keyword.
      const childMatch = elements.some((child) => {
        if (child === element || !element.contains(child)) return false;

        const childText = child.innerText?.replace(/\s+/g, " ").trim();

        return (
          childText &&
          childText.length >= 3 &&
          normalizeSearchText(childText).includes(query) &&
          childText.length < text.length
        );
      });

      if (childMatch && element.tagName !== "H1") return;

      const heading =
        element.closest("section")?.querySelector(
          "h1, h2, h3"
        )?.innerText?.trim() || "";

      const title =
        element.tagName.match(/^H[1-4]$/)
          ? text
          : text.length > 100
          ? `${text.substring(0, 100)}...`
          : text;

      const key = `page-${normalizeSearchText(title)}`;

      if (seen.has(key)) return;

      seen.add(key);

      results.push({
        title,
        category: heading
          ? `This Page • ${heading}`
          : "This Page",
        source: "page",
        element,
      });
    });

    setSearchResults(results.slice(0, 40));
    setSearchPerformed(true);
  };

  /* =========================================================
     AUTOCOMPLETE SUGGESTIONS
  ========================================================= */

  const buildSearchSuggestions = (value) => {
    const query = normalizeSearchText(value);

    if (query.length < 2) {
      return [];
    }

    const suggestions = [];
    const seen = new Set();

    const addSuggestion = (title, category, to) => {
      const key = `${normalizeSearchText(title)}-${to || ""}`;

      if (seen.has(key)) return;
      seen.add(key);

      suggestions.push({
        title,
        category,
        to,
      });
    };

    // 1. Prioritize starts-with matches from main navigation
    searchableNavigation.forEach((item) => {
      const title = normalizeSearchText(item.title);

      if (title.startsWith(query)) {
        addSuggestion(item.title, item.category, item.to);
      }
    });

    // 2. Then match titles that contain the query
    searchableNavigation.forEach((item) => {
      const title = normalizeSearchText(item.title);

      if (!title.startsWith(query) && title.includes(query)) {
        addSuggestion(item.title, item.category, item.to);
      }
    });

    // 3. Then use site keyword synonyms, but show the destination title
    siteKeywordSearchIndex.forEach((item) => {
      const keywordMatches = item.keywords.some((keyword) => {
        const normalizedKeyword = normalizeSearchText(keyword);

        const queryWords = query.split(" ").filter(Boolean);
        const keywordWords = normalizedKeyword.split(" ").filter(Boolean);

        return (
          normalizedKeyword.startsWith(query) ||
          normalizedKeyword.includes(query) ||
          queryWords.every((word) =>
            keywordWords.some(
              (keywordWord) =>
                keywordWord === word ||
                keywordWord.startsWith(word) ||
                word.startsWith(keywordWord)
            )
          )
        );
      });

      if (keywordMatches) {
        addSuggestion(item.title, item.category, item.to);
      }
    });

    return suggestions.slice(0, 6);
  };

  const chooseSearchSuggestion = (suggestion) => {
    setSearchQuery(suggestion.title);
    setSearchSuggestions([]);

    if (suggestion.to) {
      closeSearch();
      window.location.href = suggestion.to;
    }
  };

  /* =========================================================
     SEARCH INPUT
  ========================================================= */

  const handleSearchInput = (event) => {
    const value = event.target.value;

    setSearchQuery(value);
    setSearchSuggestions(buildSearchSuggestions(value));

    if (!value.trim()) {
      setSearchResults([]);
      setSearchPerformed(false);
      setSearchSuggestions([]);
    }
  };

  /* =========================================================
     SEARCH RESULT CLICK
  ========================================================= */

  const handleSearchResultClick = (result) => {
    if (
      (result.source === "site" ||
        result.source === "navigation") &&
      result.to
    ) {
      closeSearch();
      // Use the hash target for site-wide sections. On the homepage,
      // dispatch a hashchange as pushState does not fire one by itself.
      const destination = new URL(result.to, window.location.origin);

      if (
        result.targetId &&
        destination.pathname === location.pathname
      ) {
        window.history.pushState(
          null,
          "",
          `${destination.pathname}${destination.hash}`
        );
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      } else {
        window.location.href = result.to;
      }
      return;
    }

    if (result.source === "page" && result.element) {
      closeSearch();

      window.setTimeout(() => {
        result.element.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        result.element.classList.add(
          "navbar-search-highlight"
        );

        window.setTimeout(() => {
          result.element.classList.remove(
            "navbar-search-highlight"
          );
        }, 2200);
      }, 50);
    }
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      {/* =====================================================
          SEARCH OVERLAY
      ===================================================== */}

      {searchOpen && (
        <div
          className="navbar-search-overlay"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeSearch();
            }
          }}
        >
          <div className="navbar-search-panel">
            <div className="navbar-search-panel-header">
              <div className="navbar-search-heading">
                <Search size={22} />
                <div>
                  <strong>Search ExcelCare</strong>
                  <span>
                    Search this page and hospital services
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="navbar-search-close"
                onClick={closeSearch}
                aria-label="Close search"
              >
                <X size={22} />
              </button>
            </div>

            <form
              className="navbar-search-form"
              onSubmit={(event) => {
                event.preventDefault();
                setSearchSuggestions([]);
                performSearch();
              }}
            >
              <Search
                className="navbar-search-form-icon"
                size={20}
              />

              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchInput}
                placeholder="Search doctors, specialities, services, departments..."
                className="navbar-search-input"
                autoComplete="off"
              />

              {searchQuery && (
                <button
                  type="button"
                  className="navbar-search-clear"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchResults([]);
                    setSearchPerformed(false);
                    setSearchSuggestions([]);
                  }}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}

              <button
                type="submit"
                className="navbar-search-submit"
              >
                Search
              </button>
            </form>

            {searchSuggestions.length > 0 && !searchPerformed && (
              <div className="navbar-search-autocomplete">
                {searchSuggestions.map((suggestion, index) => (
                  <button
                    key={`${suggestion.title}-${index}`}
                    type="button"
                    className="navbar-search-autocomplete-item"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => chooseSearchSuggestion(suggestion)}
                  >
                    <Search size={15} />
                    <span className="navbar-search-autocomplete-copy">
                      <strong>{suggestion.title}</strong>
                      <small>{suggestion.category}</small>
                    </span>
                    <ArrowRight size={14} />
                  </button>
                ))}
              </div>
            )}

            <div className="navbar-search-hint">
              Press <kbd>Enter</kbd> to search
              <span>•</span>
              Press <kbd>Esc</kbd> to close
            </div>

            {searchPerformed && (
              <div className="navbar-search-results">
                <div className="navbar-search-results-header">
                  <span>
                    {searchResults.length} result
                    {searchResults.length !== 1
                      ? "s"
                      : ""}
                  </span>

                  {searchQuery && (
                    <strong>
                      for "{searchQuery}"
                    </strong>
                  )}
                </div>

                {searchResults.length === 0 ? (
                  <div className="navbar-search-empty">
                    <div className="navbar-search-empty-icon">
                      <Search size={25} />
                    </div>

                    <strong>
                      No results found
                    </strong>

                    <span>
                      Try another keyword such as
                      knee replacement, cardiology,
                      emergency, doctors, pharmacy
                      or appointment.
                    </span>
                  </div>
                ) : (
                  <div className="navbar-search-result-list">
                    {searchResults.map(
                      (result, index) => (
                        <button
                          key={`${result.title}-${index}`}
                          type="button"
                          className="navbar-search-result"
                          onClick={() =>
                            handleSearchResultClick(
                              result
                            )
                          }
                        >
                          <div className="navbar-search-result-icon">
                            {result.source === "site" ? (
                              <MapPin size={17} />
                            ) : result.source ===
                            "page" ? (
                              <Search size={17} />
                            ) : (
                              <ArrowRight size={17} />
                            )}
                          </div>

                          <div className="navbar-search-result-content">
                            <strong>
                              {result.title}
                            </strong>

                            <span>
                              {result.category}
                            </span>
                          </div>

                          <ArrowRight
                            size={16}
                            className="navbar-search-result-arrow"
                          />
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            )}

            {!searchPerformed && (
              <div className="navbar-search-popular">
                <div className="navbar-search-popular-title">
                  Popular searches
                </div>

                <div className="navbar-search-tags">
                  {[
                    "Cardiology",
                    "Orthopaedics",
                    "Emergency",
                    "Doctors",
                    "Physiotherapy",
                    "CT Scan",
                    "Laboratory",
                    "Dialysis",
                    "Pharmacy",
                    "ICU & Critical Care",
                    "Health Packages",
                    "Request an Appointment",
                  ].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        if (item === "Health Packages") {
                          closeSearch();
                          window.location.href = "/health-packages";
                          return;
                        }

                        if (item === "Request an Appointment") {
                          closeSearch();
                          window.location.href = "/book-appointment";
                          return;
                        }

                        setSearchQuery(item);
                        setSearchSuggestions(buildSearchSuggestions(item));

                        window.setTimeout(() => {
                          const input =
                            document.querySelector(
                              ".navbar-search-input"
                            );

                          if (input) {
                            input.focus();
                          }
                        }, 50);
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <div
        className={`navbar-sticky-shell${
          scrolled ? " is-scrolled" : ""
        }`}
      >
        {/* ===================================================
            UTILITY BAR
        =================================================== */}

        <div className="navbar-utility-bar">
          <div className="navbar-utility-inner">
            {location.pathname === "/" && (
              <div className="navbar-emergency-box">
                <Phone
                  className="navbar-emergency-call-icon"
                  aria-hidden="true"
                />

                <span className="navbar-emergency-label">
                  24/7 Emergency:
                </span>

                <a
                  href="tel:08049058810"
                  className="navbar-emergency-number"
                  aria-label="Call ambulance"
                >
                  <span className="navbar-emergency-number-desktop">
                    080 4905 8810
                  </span>

                  <span className="navbar-emergency-number-mobile">
                    Call Emergency
                  </span>
                </a>
              </div>
            )}

            <div className="navbar-quick-actions">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Excelcare+Hospital+Banashankari+Bangalore"
                target="_blank"
                rel="noreferrer"
                className="navbar-quick-action"
                aria-label="Get directions"
                title="Directions"
              >
                <MapPin size={16} />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================
            MAIN HEADER
        =================================================== */}

        <header className="navbar-main-header">
          <div className="navbar-inner">
            {/* BRAND */}
            <Link
              to="/"
              className="navbar-brand"
              onClick={handleLogoClick}
              aria-label="Go to Excelcare Hospital homepage"
            >
              <img
                src={logo}
                alt="ExcelCare Multispeciality Hospital"
                className="navbar-brand-logo"
              />

              <div className="navbar-brand-text">
                <div className="navbar-brand-name">
                  Excelcare Hospital
                </div>
              </div>
            </Link>

            {/* =================================================
                DESKTOP NAV
            ================================================= */}

            <nav
              className="navbar-desktop-nav"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div
                    key={link.label}
                    className={`navbar-dropdown-wrap navbar-dropdown-wrap-${link.dropdown}`}
                    onMouseEnter={() => {
                      cancelDesktopDropdownClose();
                      openDesktopDropdown(link.dropdown);
                    }}
                    onMouseLeave={scheduleDesktopDropdownClose}
                    onFocusCapture={() => {
                      cancelDesktopDropdownClose();
                      openDesktopDropdown(link.dropdown);
                    }}
                    onBlurCapture={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        scheduleDesktopDropdownClose();
                      }
                    }}
                  >
                    <button
                      type="button"
                      className={`navbar-nav-link navbar-nav-button${
                        openDropdown ===
                        link.dropdown
                          ? " active"
                          : ""
                      }`}
                      aria-expanded={
                        openDropdown ===
                        link.dropdown
                      }
                      onClick={() => {
                        cancelDesktopDropdownClose();

                        setOpenDropdown((current) =>
                          current === link.dropdown
                            ? null
                            : link.dropdown
                        );
                      }}
                    >
                      <span>{link.label}</span>

                      <ChevronDown
                        size={13}
                        className={
                          openDropdown ===
                          link.dropdown
                            ? "navbar-chevron-open"
                            : ""
                        }
                      />
                    </button>

                    {openDropdown ===
                      link.dropdown && (
                      <DropdownMenu
                        title={link.label}
                        items={link.items}
                        viewAllLink={
                          link.viewAllLink
                        }
                        onNavigate={
                          closeNavigation
                        }
                      />
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`navbar-nav-link${
                      isActive(link.to)
                        ? " active"
                        : ""
                    }`}
                    onClick={closeNavigation}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* =================================================
                DESKTOP CTA
                NABH REPLACED WITH SEARCH
            ================================================= */}

            <div className="navbar-desktop-cta">
              <button
                type="button"
                className="navbar-search-button"
                onClick={openSearch}
                aria-label="Search website"
                title="Search"
              >
                <Search size={18} />
                <span>Search</span>
              </button>

              <Link
                to="/doctors"
                className="navbar-find-button"
              >
                Find Doctor
              </Link>

              <Link
                to="/book-appointment"
                className="navbar-book-button"
              >
                Request an Appointment
                <span>→</span>
              </Link>
            </div>

            {/* =================================================
                MOBILE SEARCH
                NABH REPLACED WITH SEARCH
            ================================================= */}

            <Link
              to="/book-appointment"
              className="navbar-mobile-appointment-button"
              aria-label="Book an appointment"
              title="Book Appointment"
              onClick={closeNavigation}
            >
              <CalendarCheck2 size={19} />
            </Link>

            <button
              type="button"
              className="navbar-mobile-search-button"
              onClick={openSearch}
              aria-label="Search website"
              title="Search"
            >
              <Search size={20} />
            </button>

            {/* MOBILE MENU */}
            <button
              type="button"
              className="navbar-mobile-toggle"
              onClick={() => {
                setMobileOpen(
                  (current) => !current
                );

                setMobileDropdown(null);
                setMobileSpecialityGroup(null);
              }}
              aria-label={
                mobileOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X size={25} />
              ) : (
                <Menu size={25} />
              )}
            </button>
          </div>

          <div className="navbar-accent-line" />
        </header>

        {/* ===================================================
            MOBILE MENU
        =================================================== */}

        {mobileOpen && (
          <div className="navbar-mobile-menu">
            <div className="navbar-mobile-menu-inner">
              {/* MOBILE SEARCH FIELD */}
              <div className="navbar-mobile-search-box">
                <Search size={18} />

                <input
                  type="search"
                  placeholder="Search ExcelCare..."
                  value={searchQuery}
                  onChange={handleSearchInput}
                  onFocus={() => {
                    if (!searchOpen) {
                      openSearch();
                    }
                  }}
                />

                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Open full search"
                >
                  <ArrowRight size={18} />
                </button>
              </div>

              {navLinks.map((link) =>
                link.dropdown ? (
                  <div
                    key={link.label}
                    className="navbar-mobile-dropdown"
                  >
                    <button
                      type="button"
                      className="navbar-mobile-link navbar-mobile-dropdown-button"
                      onClick={() =>
                        {
                          setMobileDropdown(
                            (current) =>
                              current === link.dropdown
                                ? null
                                : link.dropdown
                          );
                          setMobileSpecialityGroup(null);
                        }
                      }
                      aria-expanded={
                        mobileDropdown ===
                        link.dropdown
                      }
                    >
                      <span>{link.label}</span>

                      <ChevronDown
                        size={17}
                        className={
                          mobileDropdown ===
                          link.dropdown
                            ? "navbar-mobile-chevron-open"
                            : ""
                        }
                      />
                    </button>

                    {mobileDropdown ===
                      link.dropdown && (
                      <div className="navbar-mobile-submenu">
                        {link.viewAllLink && (
                          <Link
                            to={
                              link.viewAllLink
                            }
                            className="navbar-mobile-view-all"
                            onClick={
                              closeNavigation
                            }
                          >
                            View All{" "}
                            {link.label}
                            <span>→</span>
                          </Link>
                        )}

                        {Array.isArray(
                          link.items
                        ) &&
                        link.items.length >
                          0 &&
                        typeof link.items[0] ===
                          "object"
                          ? link.items.map(
                              (section) => {
                                const isGroupOpen =
                                  mobileSpecialityGroup ===
                                  section.group;

                                return (
                                  <div
                                    className={`navbar-mobile-submenu-section${
                                      isGroupOpen
                                        ? " is-open"
                                        : ""
                                    }`}
                                    key={
                                      section.group
                                    }
                                  >
                                    <button
                                      type="button"
                                      className="navbar-mobile-submenu-title"
                                      onClick={() =>
                                        setMobileSpecialityGroup(
                                          (current) =>
                                            current ===
                                            section.group
                                              ? null
                                              : section.group
                                        )
                                      }
                                      aria-expanded={
                                        isGroupOpen
                                      }
                                    >
                                      <span>
                                        {
                                          section.group
                                        }
                                      </span>

                                      <ChevronDown
                                        size={15}
                                        className={
                                          isGroupOpen
                                            ? "navbar-mobile-group-chevron navbar-mobile-group-chevron-open"
                                            : "navbar-mobile-group-chevron"
                                        }
                                      />
                                    </button>

                                    {isGroupOpen && (
                                      <div className="navbar-mobile-group-items">
                                        {section.items.map(
                                          (item) =>
                                            isDisabledDropdownItem(
                                              item,
                                              link.label
                                            ) ? (
                                              <span
                                                key={
                                                  item
                                                }
                                                className="navbar-mobile-submenu-link navbar-mobile-submenu-link-disabled"
                                                aria-disabled="true"
                                              >
                                                {item}
                                              </span>
                                            ) : (
                                              <Link
                                                key={
                                                  item
                                                }
                                                to={getCustomLink(
                                                  item,
                                                  link.label
                                                )}
                                                className="navbar-mobile-submenu-link"
                                                onClick={
                                                  closeNavigation
                                                }
                                              >
                                                {item}
                                              </Link>
                                            )
                                        )}
                                      </div>
                                    )}
                                  </div>
                                );
                              }
                            )
                          : link.items.map(
                              (item) =>
                                isDisabledDropdownItem(
                                  item,
                                  link.label
                                ) ? (
                                  <span
                                    key={item}
                                    className="navbar-mobile-submenu-link navbar-mobile-submenu-link-disabled"
                                    aria-disabled="true"
                                  >
                                    {item}
                                  </span>
                                ) : (
                                  <Link
                                    key={item}
                                    to={getCustomLink(
                                      item,
                                      link.label
                                    )}
                                    className="navbar-mobile-submenu-link"
                                    onClick={
                                      closeNavigation
                                    }
                                  >
                                    {item}
                                  </Link>
                                )
                            )}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`navbar-mobile-link${
                      isActive(link.to)
                        ? " active"
                        : ""
                    }`}
                    onClick={closeNavigation}
                  >
                    {link.label}
                  </Link>
                )
              )}

              {/* MOBILE CTA */}
              <div className="navbar-mobile-cta-box">
                <Link
                  to="/doctors"
                  className="navbar-mobile-find-button"
                  onClick={closeNavigation}
                >
                  Find Doctor
                </Link>

                <Link
                  to="/book-appointment"
                  className="navbar-mobile-book-button"
                  onClick={closeNavigation}
                >
                  Request an Appointment
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================
          STYLES
      ===================================================== */}

      <style>{`
        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body.navbar-menu-open {
          overflow: hidden;
        }

        /* =====================================================
           NAVBAR SHELL
        ===================================================== */

        .navbar-sticky-shell {
          position: sticky;
          top: 0;
          z-index: 9999;
          width: 100%;
          font-family: "DM Sans", sans-serif;
          isolation: isolate;
          transition: box-shadow 220ms ease;
        }

        .navbar-sticky-shell.is-scrolled {
          box-shadow:
            0 12px 34px rgba(15, 43, 39, 0.16);
        }

        /* =====================================================
           UTILITY BAR
        ===================================================== */

        .navbar-utility-bar {
          position: relative;
          z-index: 3;
          width: 100%;
          min-height: 38px;
          padding: 8px 0;
          background:
            linear-gradient(
              110deg,
              #B93F45 0%,
              #D94F55 52%,
              #B93F45 100%
            );
          border-bottom:
            1px solid rgba(255, 255, 255, 0.16);
        }

        .navbar-utility-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 22px;
          padding-right:
            max(24px, env(safe-area-inset-right));
          padding-left:
            max(24px, env(safe-area-inset-left));
          gap: 20px;
        }

        .navbar-emergency-box {
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
        }

        .navbar-emergency-call-icon {
          width: 17px !important;
          height: 17px !important;
          flex: 0 0 17px !important;
          color: #ffffff !important;
          stroke-width: 2.4 !important;
        }

        .navbar-emergency-label {
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
        }

        .navbar-emergency-number {
          color: #fff4d6;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.25px;
          text-decoration: none;
        }

        .navbar-emergency-number-mobile {
          display: none;
        }

        .navbar-quick-actions {
          display: flex;
          align-items: center;
          gap: 23px;
        }

        .navbar-quick-action {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: rgba(255, 255, 255, 0.86);
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
          transition:
            color 180ms ease,
            transform 180ms ease;
        }

        .navbar-quick-action:hover {
          color: #d7b56d;
          transform: translateY(-1px);
        }

        .navbar-quick-action svg {
          width: 20px !important;
          height: 20px !important;
        }

        /* =====================================================
           MAIN HEADER
        ===================================================== */


        .navbar-main-header {
          position: relative;
          z-index: 2;
          width: 100%;
          background: rgba(255, 255, 255, 0.97);
          border-bottom:
            1px solid rgba(26, 122, 110, 0.09);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          width: 100%;
          min-height: 96px;
          padding-right:
            max(28px, env(safe-area-inset-right));
          padding-left:
            max(28px, env(safe-area-inset-left));
        }

        /* =====================================================
           BRAND
        ===================================================== */

        .navbar-brand {
          display: flex;
          align-items: center;
          width: 315px;
          flex-shrink: 0;
          gap: 13px;
          color: inherit;
          text-decoration: none;
        }

        .navbar-brand-logo {
          display: block;
          width: 68px;
          height: 68px;
          flex: 0 0 68px;
          object-fit: contain;
          border-radius: 4px;
        }

        .navbar-brand-text {
          min-width: 0;
          white-space: nowrap;
        }

        .navbar-brand-name {
          color: #1a7a6e;
          font-family:
            "DM Serif Display",
            Georgia,
            serif;
          font-size: 32px;
          font-weight: 700;
          line-height: 1.02;
          letter-spacing: -0.45px;
          white-space: nowrap;
        }

        /* =====================================================
           DESKTOP NAV
        ===================================================== */

        .navbar-desktop-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
          flex: 1;
          gap: 1px;
          padding: 0 10px;
        }

        .navbar-dropdown-wrap {
          position: relative;
          flex-shrink: 0;
        }

        /* Invisible hover bridge between nav button and dropdown.
           Prevents the menu from disappearing while the pointer
           moves from the button into the dropdown panel. */
        .navbar-dropdown-wrap::after {
          content: "";
          position: absolute;
          top: 100%;
          right: -8px;
          left: -8px;
          z-index: 10000;
          height: 12px;
          pointer-events: auto;
        }

        .navbar-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          min-height: 39px;
          padding: 8px 10px;
          border-radius: 7px;
          color: #2c2c2c;
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          transition:
            color 190ms ease,
            background 190ms ease;
        }

        .navbar-nav-link::after {
          content: "";
          position: absolute;
          right: 11px;
          bottom: 4px;
          left: 11px;
          height: 2px;
          border-radius: 999px;
          background: #1a7a6e;
          transform: scaleX(0);
          transform-origin: center;
          transition:
            transform 220ms
            cubic-bezier(0.4, 0, 0.2, 1);
        }

        .navbar-nav-link:hover,
        .navbar-nav-link:focus-visible,
        .navbar-nav-link.active {
          color: #1a7a6e;
          background: rgba(26, 122, 110, 0.065);
        }

        .navbar-nav-link:hover::after,
        .navbar-nav-link:focus-visible::after,
        .navbar-nav-link.active::after {
          transform: scaleX(1);
        }

        .navbar-nav-button {
          border: none;
          outline: none;
          cursor: pointer;
          background: transparent;
        }

        .navbar-nav-button svg {
          transition: transform 180ms ease;
        }

        .navbar-chevron-open {
          transform: rotate(180deg);
        }

        /* =====================================================
           DESKTOP CTA
        ===================================================== */

        .navbar-desktop-cta {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          width: 345px;
          flex-shrink: 0;
          gap: 7px;
        }

        /* =====================================================
           SEARCH BUTTON
        ===================================================== */

        .navbar-search-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          min-height: 40px;
          padding: 0 13px;
          border: 1.5px solid #1a7a6e;
          border-radius: 8px;
          background: #ffffff;
          color: #1a7a6e;
          font-family: inherit;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
          transition:
            color 180ms ease,
            background 180ms ease,
            transform 180ms ease,
            box-shadow 180ms ease;
        }

        .navbar-search-button:hover {
          background: #e8f5f3;
          transform: translateY(-1px);
          box-shadow:
            0 7px 16px rgba(26, 122, 110, 0.12);
        }

        /* =====================================================
           FIND DOCTOR
        ===================================================== */

        .navbar-find-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 39px;
          padding: 0 11px;
          border: 1.5px solid #1a7a6e;
          border-radius: 7px;
          background: #ffffff;
          color: #1a7a6e;
          font-size: 11px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
          transition:
            color 190ms ease,
            background 190ms ease;
        }

        .navbar-find-button:hover {
          background: #e8f5f3;
        }

        /* =====================================================
           BOOK APPOINTMENT
        ===================================================== */

        .navbar-book-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 40px;
          padding: 0 14px;
          border: 1.5px solid #1a7a6e;
          border-radius: 999px;
          background: #1a7a6e;
          color: #ffffff;
          font-size: 11px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
          box-shadow:
            0 8px 20px rgba(26, 122, 110, 0.17);
          transition:
            transform 190ms ease,
            background 190ms ease,
            border-color 190ms ease,
            box-shadow 190ms ease;
        }

        .navbar-book-button:hover {
          transform: translateY(-2px);
          border-color: #0f2b27;
          background: #0f2b27;
          box-shadow:
            0 12px 26px rgba(15, 43, 39, 0.22);
        }

        /* =====================================================
           ACCENT
        ===================================================== */

        .navbar-accent-line {
          width: 100%;
          height: 2px;
          background:
            linear-gradient(
              90deg,
              #1a7a6e 0%,
              #2b9789 54%,
              #d7b56d 100%
            );
        }

        /* =====================================================
           DROPDOWN
        ===================================================== */

        .navbar-dropdown-menu {
          position: absolute;
          top: calc(100% + 6px);
          left: 50%;
          z-index: 10001;
          width: min(300px, calc(100vw - 32px));
          max-width: calc(100vw - 32px);
          max-height: min(620px, calc(100dvh - 160px));
          overflow-x: hidden;
          overflow-y: auto;
          overscroll-behavior: contain;
          scrollbar-width: thin;
          border: 1px solid #dcebe7;
          border-top: 3px solid #1a7a6e;
          border-radius: 0 0 12px 12px;
          background: #ffffff;
          box-shadow:
            0 20px 50px rgba(15, 43, 39, 0.17);
          transform: translateX(-50%);
          transform-origin: top center;
          animation: navbarDropdownIn 180ms ease both;
        }

        /* Resources dropdown: keep it directly below the Resources button */
        .navbar-dropdown-wrap-resources .navbar-dropdown-menu {
          right: auto;
          left: 50%;
          transform: translateX(-50%);
          transform-origin: top center;
        }

        /* Give the Specialities menu a little more room */
        .navbar-dropdown-wrap-specialities .navbar-dropdown-menu {
          width: min(320px, calc(100vw - 32px));
        }

        .navbar-dropdown-menu::-webkit-scrollbar {
          width: 7px;
        }

        .navbar-dropdown-menu::-webkit-scrollbar-thumb {
          border-radius: 999px;
          background: rgba(26, 122, 110, 0.28);
        }

        .navbar-dropdown-title {
          padding: 13px 18px 11px;
          border-bottom: 1px solid #e8f5f3;
          color: #4a6b67;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .navbar-dropdown-section {
          border-bottom: 1px solid rgba(26, 122, 110, 0.08);
        }

        .navbar-dropdown-group-title {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 18px;
          border: 0;
          background: #fff8ee;
          color: #1a7a6e;
          font-family: inherit;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1px;
          text-align: left;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 170ms ease, color 170ms ease;
        }

        .navbar-dropdown-group-title:hover,
        .navbar-dropdown-group-title:focus-visible,
        .navbar-dropdown-section.is-open .navbar-dropdown-group-title {
          background: #f4eee2;
          color: #0f6259;
          outline: none;
        }

        .navbar-dropdown-group-chevron {
          flex: 0 0 auto;
          transition: transform 180ms ease;
        }

        .navbar-dropdown-group-chevron-open {
          transform: rotate(180deg);
        }

        .navbar-dropdown-group-items {
          overflow: hidden;
          background: #ffffff;
          animation: navbarGroupItemsIn 160ms ease both;
        }

        .navbar-dropdown-item {
          display: block;
          width: 100%;
          padding: 10px 18px;
          border-bottom: 1px solid #f1f7f5;
          background: #ffffff;
          color: #1a1a1a;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition:
            color 170ms ease,
            background 170ms ease,
            padding-left 170ms ease;
        }

        .navbar-dropdown-item:hover {
          padding-left: 22px;
          background: #e8f5f3;
          color: #1a7a6e;
        }

        .navbar-dropdown-item-disabled {
          pointer-events: none;
          color: rgba(26, 26, 26, 0.48);
          background: #f8fbfa;
        }

        .navbar-dropdown-view-all {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 18px;
          background: #e8f5f3;
          color: #1a7a6e;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
        }

        @keyframes navbarGroupItemsIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* =====================================================
           MOBILE SEARCH BUTTON
        ===================================================== */

        .navbar-mobile-appointment-button {
          display: none;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          flex: 0 0 42px;
          margin-left: auto;
          border: 1.5px solid #0D8182;
          border-radius: 10px;
          background: #0D8182;
          color: #ffffff;
          text-decoration: none;
          box-shadow: 0 6px 16px rgba(13,129,130,.16);
          transition: transform 180ms ease, background 180ms ease, box-shadow 180ms ease;
        }

        .navbar-mobile-appointment-button:hover {
          transform: translateY(-1px);
          background: #086D6E;
          box-shadow: 0 9px 20px rgba(13,129,130,.22);
        }

        .navbar-mobile-search-button {
          display: none;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          flex: 0 0 42px;
          margin-left: auto;
          border: 1.5px solid #1a7a6e;
          border-radius: 8px;
          background: #e8f5f3;
          color: #1a7a6e;
          cursor: pointer;
        }

        /* =====================================================
           MOBILE TOGGLE
        ===================================================== */

        .navbar-mobile-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          flex: 0 0 44px;
          margin-left: 10px;
          border: 1.5px solid #1a7a6e;
          border-radius: 7px;
          background: #e8f5f3;
          color: #1a7a6e;
          cursor: pointer;
        }

        /* =====================================================
           MOBILE MENU
        ===================================================== */

        .navbar-mobile-menu {
          position: absolute;
          top: 100%;
          right: 0;
          left: 0;
          z-index: 1;
          display: none;
          max-height: calc(100vh - 120px);
          overflow-y: auto;
          border-top: 1px solid #e8f5f3;
          background: #ffffff;
          box-shadow:
            0 20px 45px rgba(15, 43, 39, 0.19);
          overscroll-behavior: contain;
          animation:
            navbarMobileMenuIn 220ms ease both;
        }

        .navbar-mobile-menu-inner {
          display: flex;
          flex-direction: column;
          padding: 13px 18px 27px;
        }

        /* =====================================================
           MOBILE SEARCH FIELD
        ===================================================== */

        .navbar-mobile-search-box {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 10px;
          padding: 4px 6px 4px 12px;
          border: 1.5px solid #d6e9e5;
          border-radius: 10px;
          background: #f7fbfa;
          color: #1a7a6e;
        }

        .navbar-mobile-search-box input {
          min-width: 0;
          flex: 1;
          height: 42px;
          border: none;
          outline: none;
          background: transparent;
          color: #1a1a1a;
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
        }

        .navbar-mobile-search-box input::placeholder {
          color: #79918d;
        }

        .navbar-mobile-search-box button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border: none;
          border-radius: 7px;
          background: #1a7a6e;
          color: #ffffff;
          cursor: pointer;
        }

        /* =====================================================
           MOBILE LINKS
        ===================================================== */

        .navbar-mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 49px;
          padding: 12px;
          border: none;
          border-bottom: 1px solid #e8f5f3;
          background: transparent;
          color: #1a1a1a;
          cursor: pointer;
          font-family: inherit;
          font-size: 14px;
          font-weight: 800;
          text-align: left;
          text-decoration: none;
        }

        .navbar-mobile-link.active {
          color: #1a7a6e;
        }

        .navbar-mobile-dropdown-button svg {
          transition: transform 180ms ease;
        }

        .navbar-mobile-chevron-open {
          transform: rotate(180deg);
        }

        .navbar-mobile-submenu {
          padding: 11px;
          border-bottom:
            1px solid rgba(26, 122, 110, 0.16);
          background: #e8f5f3;
        }

        .navbar-mobile-view-all {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin-bottom: 8px;
          padding: 11px 10px;
          border-radius: 5px;
          background: #ffffff;
          color: #1a7a6e;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
        }

        .navbar-mobile-submenu-section {
          margin-top: 8px;
        }

        .navbar-mobile-submenu-title {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 3px;
          padding: 11px 10px;
          border: 0;
          border-radius: 6px;
          background: #fff8ee;
          color: #1a7a6e;
          font-family: inherit;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.8px;
          text-align: left;
          text-transform: uppercase;
          cursor: pointer;
        }

        .navbar-mobile-submenu-section.is-open
          .navbar-mobile-submenu-title {
          background: #f4eee2;
        }

        .navbar-mobile-group-chevron {
          flex: 0 0 auto;
          transition: transform 180ms ease;
        }

        .navbar-mobile-group-chevron-open {
          transform: rotate(180deg);
        }

        .navbar-mobile-group-items {
          overflow: hidden;
          animation: navbarGroupItemsIn 160ms ease both;
        }

        .navbar-mobile-submenu-link {
          display: block;
          width: 100%;
          padding: 10px 8px;
          border-bottom:
            1px solid rgba(26, 122, 110, 0.13);
          color: #4a6b67;
          font-size: 12px;
          font-weight: 700;
          line-height: 1.4;
          text-decoration: none;
        }

        .navbar-mobile-submenu-link-disabled {
          pointer-events: none;
          color: rgba(74, 107, 103, 0.5);
        }

        /* =====================================================
           MOBILE CTA
        ===================================================== */

        .navbar-mobile-cta-box {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          gap: 9px;
          margin-top: 17px;
        }

        .navbar-mobile-find-button,
        .navbar-mobile-book-button {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 46px;
          padding: 0 12px;
          border-radius: 7px;
          font-size: 12px;
          font-weight: 800;
          text-align: center;
          text-decoration: none;
        }

        .navbar-mobile-find-button {
          border: 1.5px solid #1a7a6e;
          background: #ffffff;
          color: #1a7a6e;
        }

        .navbar-mobile-book-button {
          border: 1.5px solid #1a7a6e;
          background: #1a7a6e;
          color: #ffffff;
        }

        /* =====================================================
           SEARCH OVERLAY
        ===================================================== */

        /* =====================================================
           SEARCH AUTOCOMPLETE
        ===================================================== */

        .navbar-search-autocomplete {
          margin-top: 8px;
          overflow: hidden;
          border: 1px solid #dcebe7;
          border-radius: 12px;
          background: #ffffff;
          box-shadow: 0 14px 34px rgba(15, 43, 39, 0.12);
        }

        .navbar-search-autocomplete-item {
          width: 100%;
          display: grid;
          grid-template-columns: 22px minmax(0, 1fr) 18px;
          align-items: center;
          gap: 10px;
          padding: 11px 14px;
          border: 0;
          border-bottom: 1px solid #edf4f2;
          background: #ffffff;
          color: #243330;
          text-align: left;
          cursor: pointer;
          transition: background 160ms ease;
        }

        .navbar-search-autocomplete-item:last-child {
          border-bottom: 0;
        }

        .navbar-search-autocomplete-item:hover,
        .navbar-search-autocomplete-item:focus-visible {
          background: #f3f9f8;
          outline: none;
        }

        .navbar-search-autocomplete-item > svg:first-child {
          color: #1a7a6e;
        }

        .navbar-search-autocomplete-copy {
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .navbar-search-autocomplete-copy strong {
          overflow: hidden;
          color: #1f2d2b;
          font-size: 13px;
          font-weight: 700;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .navbar-search-autocomplete-copy small {
          color: #718481;
          font-size: 10.5px;
          font-weight: 600;
        }

        .navbar-search-autocomplete-item > svg:last-child {
          color: #8ba09c;
        }

        .navbar-search-overlay {
          position: fixed;
          inset: 0;
          z-index: 100000;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding:
            105px 20px 30px;
          background:
            rgba(15, 43, 39, 0.54);
          backdrop-filter: blur(7px);
          -webkit-backdrop-filter: blur(7px);
          animation:
            navbarSearchOverlayIn 180ms ease both;
        }

        .navbar-search-panel {
          width: min(760px, 100%);
          max-height:
            calc(100vh - 135px);
          overflow-y: auto;
          border:
            1px solid rgba(26, 122, 110, 0.18);
          border-radius: 18px;
          background: #ffffff;
          box-shadow:
            0 30px 90px
            rgba(0, 0, 0, 0.28);
          animation:
            navbarSearchPanelIn 220ms
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .navbar-search-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 20px 22px 16px;
          border-bottom:
            1px solid #e8f5f3;
        }

        .navbar-search-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #1a7a6e;
        }

        .navbar-search-heading > div {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .navbar-search-heading strong {
          color: #163b36;
          font-size: 17px;
          font-weight: 900;
        }

        .navbar-search-heading span {
          color: #6c8581;
          font-size: 11px;
          font-weight: 600;
        }

        .navbar-search-close {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          flex: 0 0 38px;
          border: 1px solid #dcebe7;
          border-radius: 8px;
          background: #f7fbfa;
          color: #1a7a6e;
          cursor: pointer;
          transition:
            background 180ms ease,
            color 180ms ease;
        }

        .navbar-search-close:hover {
          background: #1a7a6e;
          color: #ffffff;
        }

        /* =====================================================
           SEARCH FORM
        ===================================================== */

        .navbar-search-form {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          margin:
            18px 22px 0;
          padding: 5px;
          border:
            1.5px solid #cfe4df;
          border-radius: 11px;
          background: #f8fcfb;
          transition:
            border-color 180ms ease,
            box-shadow 180ms ease;
        }

        .navbar-search-form:focus-within {
          border-color: #1a7a6e;
          box-shadow:
            0 0 0 4px
            rgba(26, 122, 110, 0.08);
        }

        .navbar-search-form-icon {
          margin-left: 10px;
          flex: 0 0 auto;
          color: #1a7a6e;
        }

        .navbar-search-input {
          min-width: 0;
          flex: 1;
          height: 44px;
          border: none;
          outline: none;
          background: transparent;
          color: #172e2a;
          font-family: inherit;
          font-size: 14px;
          font-weight: 600;
        }

        .navbar-search-input::placeholder {
          color: #819692;
          font-weight: 500;
        }

        .navbar-search-clear {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border: none;
          border-radius: 7px;
          background: transparent;
          color: #718884;
          cursor: pointer;
        }

        .navbar-search-clear:hover {
          background: #e8f5f3;
          color: #1a7a6e;
        }

        .navbar-search-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 88px;
          height: 42px;
          padding: 0 15px;
          border: none;
          border-radius: 8px;
          background: #1a7a6e;
          color: #ffffff;
          font-family: inherit;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition:
            background 180ms ease,
            transform 180ms ease;
        }

        .navbar-search-submit:hover {
          background: #0f2b27;
          transform: translateY(-1px);
        }

        /* =====================================================
           SEARCH HINT
        ===================================================== */

        .navbar-search-hint {
          display: flex;
          align-items: center;
          gap: 7px;
          margin:
            9px 23px 0;
          color: #80938f;
          font-size: 10px;
          font-weight: 600;
        }

        .navbar-search-hint kbd {
          padding:
            2px 6px;
          border:
            1px solid #d8e6e3;
          border-radius: 4px;
          background: #f5f9f8;
          color: #49645f;
          font-family: inherit;
          font-size: 9px;
          font-weight: 800;
        }

        /* =====================================================
           POPULAR SEARCHES
        ===================================================== */

        .navbar-search-popular {
          padding:
            22px;
        }

        .navbar-search-popular-title {
          margin-bottom: 11px;
          color: #526d68;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }

        .navbar-search-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .navbar-search-tags button {
          padding:
            8px 11px;
          border:
            1px solid #d9e9e5;
          border-radius: 999px;
          background: #f7fbfa;
          color: #1a7a6e;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition:
            background 170ms ease,
            border-color 170ms ease,
            color 170ms ease;
        }

        .navbar-search-tags button:hover {
          border-color: #1a7a6e;
          background: #e8f5f3;
        }

        /* =====================================================
           RESULTS
        ===================================================== */

        .navbar-search-results {
          margin-top: 18px;
          border-top:
            1px solid #e8f5f3;
        }

        .navbar-search-results-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding:
            14px 22px;
          background: #f8fcfb;
          color: #718783;
          font-size: 11px;
          font-weight: 700;
        }

        .navbar-search-results-header strong {
          color: #1a7a6e;
          font-weight: 800;
        }

        .navbar-search-result-list {
          padding:
            8px 12px 15px;
        }

        .navbar-search-result {
          display: flex;
          align-items: center;
          width: 100%;
          gap: 12px;
          padding:
            12px 10px;
          border: none;
          border-bottom:
            1px solid #edf5f3;
          background: #ffffff;
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition:
            background 160ms ease,
            padding-left 160ms ease;
        }

        .navbar-search-result:hover {
          padding-left: 14px;
          background: #f1f9f7;
        }

        .navbar-search-result-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          border-radius: 8px;
          background: #e8f5f3;
          color: #1a7a6e;
        }

        .navbar-search-result-content {
          min-width: 0;
          flex: 1;
        }

        .navbar-search-result-content strong {
          display: block;
          overflow: hidden;
          color: #1c302d;
          font-size: 12px;
          font-weight: 800;
          line-height: 1.4;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .navbar-search-result-content span {
          display: block;
          margin-top: 2px;
          color: #7a8f8b;
          font-size: 10px;
          font-weight: 600;
        }

        .navbar-search-result-arrow {
          flex: 0 0 auto;
          color: #9aafaa;
          transition:
            color 160ms ease,
            transform 160ms ease;
        }

        .navbar-search-result:hover
        .navbar-search-result-arrow {
          color: #1a7a6e;
          transform: translateX(3px);
        }

        /* =====================================================
           EMPTY SEARCH
        ===================================================== */

        .navbar-search-empty {
          display: flex;
          align-items: center;
          flex-direction: column;
          padding:
            35px 25px 40px;
          text-align: center;
        }

        .navbar-search-empty-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 58px;
          height: 58px;
          margin-bottom: 12px;
          border-radius: 50%;
          background: #e8f5f3;
          color: #1a7a6e;
        }

        .navbar-search-empty strong {
          color: #1d3632;
          font-size: 15px;
          font-weight: 900;
        }

        .navbar-search-empty span {
          max-width: 430px;
          margin-top: 5px;
          color: #718783;
          font-size: 11px;
          line-height: 1.5;
        }

        /* =====================================================
           SEARCH HIGHLIGHT
        ===================================================== */

        .navbar-search-highlight {
          animation:
            navbarSearchHighlight 2.2s ease both;
          scroll-margin-top: 150px;
        }

        /* =====================================================
           ANIMATIONS
        ===================================================== */

        @keyframes navbarDropdownIn {
          from {
            opacity: 0;
            transform:
              translate(-50%, -8px);
          }

          to {
            opacity: 1;
            transform:
              translate(-50%, 0);
          }
        }

        @keyframes navbarMobileMenuIn {
          from {
            opacity: 0;
            transform:
              translateY(-8px);
          }

          to {
            opacity: 1;
            transform:
              translateY(0);
          }
        }

        @keyframes navbarSearchOverlayIn {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @keyframes navbarSearchPanelIn {
          from {
            opacity: 0;
            transform:
              translateY(-18px)
              scale(0.98);
          }

          to {
            opacity: 1;
            transform:
              translateY(0)
              scale(1);
          }
        }

        @keyframes navbarSearchHighlight {
          0% {
            background:
              rgba(215, 181, 109, 0.65);
          }

          60% {
            background:
              rgba(215, 181, 109, 0.35);
          }

          100% {
            background:
              transparent;
          }
        }

        /* =====================================================
           1400
        ===================================================== */

        @media (max-width: 1400px) {
          .navbar-inner {
            padding-right:
              max(18px, env(safe-area-inset-right));
            padding-left:
              max(18px, env(safe-area-inset-left));
          }

          .navbar-brand {
            width: 270px;
          }

          .navbar-brand-logo {
            width: 60px;
            height: 60px;
            flex-basis: 60px;
          }

          .navbar-brand-name {
            font-size: 27px;
          }

          .navbar-desktop-nav {
            padding: 0 5px;
          }

          .navbar-nav-link {
            padding-right: 8px;
            padding-left: 8px;
            font-size: 11.5px;
          }

          .navbar-desktop-cta {
            width: 320px;
            gap: 5px;
          }

          .navbar-find-button,
          .navbar-book-button,
          .navbar-search-button {
            font-size: 10.5px;
          }
        }

        /* =====================================================
           1280
        ===================================================== */

        @media (max-width: 1280px) {
          .navbar-inner {
            min-height: 88px;
            padding-right:
              max(12px, env(safe-area-inset-right));
            padding-left:
              max(12px, env(safe-area-inset-left));
          }

          .navbar-brand {
            width: 235px;
            gap: 9px;
          }

          .navbar-brand-logo {
            width: 56px;
            height: 56px;
            flex-basis: 56px;
          }

          .navbar-brand-name {
            font-size: 24px;
          }

          .navbar-desktop-nav {
            gap: 0;
            padding: 0 3px;
          }

          .navbar-nav-link {
            min-height: 37px;
            padding-right: 6px;
            padding-left: 6px;
            font-size: 10.5px;
          }

          .navbar-desktop-cta {
            width: 285px;
            gap: 4px;
          }

          .navbar-search-button {
            min-height: 38px;
            padding-right: 8px;
            padding-left: 8px;
          }

          .navbar-find-button,
          .navbar-book-button {
            min-height: 38px;
            padding-right: 8px;
            padding-left: 8px;
            font-size: 9.5px;
          }
        }

        /* =====================================================
           1050
        ===================================================== */

        @media (max-width: 1050px) {
          .navbar-brand {
            width: 205px;
            gap: 7px;
          }

          .navbar-brand-logo {
            width: 50px;
            height: 50px;
            flex-basis: 50px;
          }

          .navbar-brand-name {
            font-size: 20px;
          }

          .navbar-nav-link {
            padding-right: 4px;
            padding-left: 4px;
            font-size: 9.25px;
          }

          .navbar-desktop-cta {
            width: 245px;
            gap: 3px;
          }

          .navbar-search-button {
            min-height: 36px;
            padding-right: 6px;
            padding-left: 6px;
            font-size: 8.7px;
          }

          .navbar-find-button,
          .navbar-book-button {
            min-height: 36px;
            padding-right: 6px;
            padding-left: 6px;
            font-size: 8.7px;
          }
        }

        /* =====================================================
           MOBILE 900
        ===================================================== */

        @media (max-width: 900px) {
          .navbar-desktop-nav,
          .navbar-desktop-cta {
            display: none;
          }

          .navbar-mobile-appointment-button,
          .navbar-mobile-search-button {
            display: inline-flex;
          }

          .navbar-mobile-toggle {
            display: inline-flex;
          }

          .navbar-brand {
            width: auto;
          }

          .navbar-inner {
            min-height: 84px;
            padding-right:
              max(18px, env(safe-area-inset-right));
            padding-left:
              max(18px, env(safe-area-inset-left));
          }

          .navbar-brand-logo {
            width: 58px;
            height: 58px;
            flex-basis: 58px;
          }

          .navbar-brand-name {
            font-size: 24px;
          }

          .navbar-mobile-menu {
            display: block;
          }
        }

        /* =====================================================
           MOBILE 768
        ===================================================== */

        @media (max-width: 768px) {
          .navbar-utility-bar {
            padding: 7px 0;
          }

          .navbar-utility-inner {
            justify-content: space-between;
            padding-right:
              max(12px, env(safe-area-inset-right));
            padding-left:
              max(12px, env(safe-area-inset-left));
            gap: 10px;
          }

          .navbar-emergency-box {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            min-height: 34px;
            padding: 0 13px;
            border:
              1px solid rgba(255,255,255,.24);
            border-radius: 999px;
            background:
              rgba(255,255,255,.08);
          }

          .navbar-emergency-label {
            display: none;
          }

          .navbar-emergency-call-icon {
            width: 16px !important;
            height: 16px !important;
            flex: 0 0 16px !important;
          }

          .navbar-emergency-number {
            display: inline-flex;
            align-items: center;
            color: #ffffff;
            font-size: 12.5px;
            font-weight: 700;
            line-height: 1;
          }

          .navbar-emergency-number-desktop {
            display: none;
          }

          .navbar-emergency-number-mobile {
            display: inline;
          }

          .navbar-quick-actions {
            gap: 7px;
          }

          .navbar-quick-action {
            width: 36px;
            height: 36px;
            flex: 0 0 36px;
            justify-content: center;
            padding: 0;
            border:
              1px solid rgba(255,255,255,.24);
            border-radius: 50%;
            background:
              rgba(255,255,255,.07);
          }

          .navbar-quick-action span {
            display: none;
          }

          .navbar-quick-action svg {
            width: 19px !important;
            height: 19px !important;
          }

          .navbar-inner {
            min-height: 78px;
            padding-right:
              max(15px, env(safe-area-inset-right));
            padding-left:
              max(15px, env(safe-area-inset-left));
          }

          .navbar-brand {
            gap: 10px;
          }

          .navbar-brand-logo {
            width: 58px;
            height: 58px;
            flex-basis: 58px;
          }

          .navbar-brand-name {
            font-size: 22px;
          }

          .navbar-mobile-appointment-button,
          .navbar-mobile-search-button {
            width: 38px;
            height: 38px;
            flex-basis: 38px;
          }

          .navbar-mobile-toggle {
            width: 42px;
            height: 42px;
            flex-basis: 42px;
            margin-left: 7px;
          }

          .navbar-mobile-menu {
            max-height:
              calc(100vh - 105px);
          }

          .navbar-mobile-menu-inner {
            padding-right: 15px;
            padding-left: 15px;
          }

          .navbar-search-overlay {
            align-items: flex-start;
            padding:
              12px 10px 20px;
          }

          .navbar-search-panel {
            max-height:
              calc(100vh - 24px);
            border-radius: 15px;
          }

          .navbar-search-panel-header {
            padding:
              16px 15px 13px;
          }

          .navbar-search-form {
            margin:
              14px 14px 0;
          }

          .navbar-search-input {
            font-size: 13px;
          }

          .navbar-search-submit {
            min-width: 72px;
            padding: 0 11px;
          }

          .navbar-search-hint {
            margin-left: 15px;
            margin-right: 15px;
          }

          .navbar-search-popular {
            padding: 18px 15px;
          }

          .navbar-search-results-header {
            padding:
              12px 15px;
          }

          .navbar-search-result-list {
            padding:
              6px 8px 12px;
          }
        }

        /* =====================================================
           MOBILE 480
        ===================================================== */

        @media (max-width: 480px) {
          .navbar-emergency-box {
            padding: 0 10px;
          }

          .navbar-emergency-number {
            font-size: 12px;
          }

          .navbar-quick-actions {
            gap: 5px;
          }

          .navbar-quick-action {
            width: 34px;
            height: 34px;
            flex-basis: 34px;
          }

          .navbar-quick-action svg {
            width: 18px !important;
            height: 18px !important;
          }

          .navbar-brand-logo {
            width: 52px;
            height: 52px;
            flex-basis: 52px;
          }

          .navbar-brand-name {
            font-size: 20px;
          }

          .navbar-mobile-appointment-button,
          .navbar-mobile-search-button {
            width: 36px;
            height: 36px;
            flex-basis: 36px;
          }

          .navbar-mobile-toggle {
            width: 40px;
            height: 40px;
            flex-basis: 40px;
          }

          .navbar-mobile-cta-box {
            grid-template-columns: 1fr;
          }

          .navbar-search-heading strong {
            font-size: 15px;
          }

          .navbar-search-heading span {
            display: none;
          }

          .navbar-search-form {
            gap: 4px;
          }

          .navbar-search-form-icon {
            margin-left: 7px;
          }

          .navbar-search-submit {
            min-width: 64px;
            font-size: 11px;
          }

          .navbar-search-hint {
            display: none;
          }

          .navbar-search-result-content strong {
            white-space: normal;
          }
        }

        /* =====================================================
           REDUCED MOTION
        ===================================================== */

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }

        /* Appointment moved from red utility strip to white header */
        @media (max-width: 900px) {
          .navbar-mobile-appointment-button {
            margin-left: auto !important;
            margin-right: 7px !important;
          }

          .navbar-mobile-search-button {
            margin-left: 0 !important;
          }
        }

      `}</style>
    </>
  );
}
