import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Handshake,
  Megaphone,
  Search,
  Sparkles,
} from "lucide-react";
import ContactFooter from "../components/home/ContactFooter";

const BRAND_TEAL = "#0D8182";
const BRAND_GOLD = "#D7B56D";

const announcements = [
{
  id: "nayarupa-plastic-reconstructive-surgery",
  category: "Collaboration",
  date: "2026",
  title: "NAYARUPA – Plastic & Reconstructive Surgery",
  subtitle: "Reconstruct • Restore • Renew",
  description:
    "Excelcare Hospital, in collaboration with Nypunya Plastic Surgery LLP, introduces NAYARUPA — dedicated plastic and reconstructive surgery services focused on restoring form, function and confidence.",
  tags: [
    "Plastic Surgery",
    "Reconstructive Surgery",
    "Trauma & Burns",
    "Cancer Reconstruction",
    "Hand & Microsurgery"
  ],
  to: "#",
  featured: true,
},
  {
    id: "esmi-stride-sports-fc-2026",
    category: "Collaboration",
    date: "2026–27",
    title: "ESMI × Stride Sports Football Club",
    subtitle: "Official Medical & Sports Science Partner",
    description:
      "Excelcare Sports Medicine Institute (ESMI) has been appointed the Official Medical & Sports Science Partner to Stride Sports Football Club, with Stride Sports FC named as ESMI’s founding club partner. The partnership provides registered players with priority sports medicine access, injury assessment, rehabilitation, return-to-play support, imaging coordination, telemedicine follow-up and matchday medical support.",
    tags: ["Sports Medicine", "Player Care", "Return to Play", "Matchday Support"],
    to: "/specialities/esmi",
    featured: false,
  },
  {
    id: "bergman-triathlon-2026",
    category: "Collaboration",
    date: "2026",
    title: "ESMI × Bergman Triathlon 2026",
    subtitle: "Proud Sports Medicine Partner",
    description:
      "Excelcare Sports Medicine Institute (ESMI) is proud to partner with Bergman Triathlon 2026, supporting athletes through preparation, performance and recovery.",
    tags: ["Prepare", "Perform", "Recover"],
    to: "/specialities/esmi",
    featured: false,
  },
  {
    id: "esmi-launch",
    category: "Events",
    date: "Launch Event",
    title: "ExcelCare Sports Medicine Institute Launch",
    subtitle: "A new era of movement has begun",
    description:
      "Highlights from the inauguration of ExcelCare Sports Medicine Institute and our advanced Physiotherapy Department, inaugurated by Mr. Anil Kumble, Former Captain and Indian Cricket Icon.",
    tags: ["ESMI Launch", "Physiotherapy", "Sports Medicine"],
    to: "/specialities/esmi",
    featured: false,
  },
];

const categories = ["All", "Collaboration", "Events", "Hospital Updates"];

export default function AnnouncementsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAnnouncements = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return announcements.filter((item) => {
      const categoryMatches =
        activeCategory === "All" || item.category === activeCategory;

      const searchMatches =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return categoryMatches && searchMatches;
    });
  }, [activeCategory, searchQuery]);

  const featuredAnnouncement = announcements.find((item) => item.featured);

  return (
    <>
      <main className="ann-page">
        <style>{`
          .ann-page,
          .ann-page * {
            box-sizing: border-box;
          }

          .ann-page {
            width: 100%;
            overflow-x: hidden;
            background: #f7fbfa;
            color: #173f40;
            font-family: "DM Sans", Inter, Arial, sans-serif;
          }

          .ann-container {
            width: min(1180px, calc(100% - 40px));
            margin: 0 auto;
          }

          .ann-hero {
            position: relative;
            overflow: hidden;
            padding: 88px 24px 78px;
            background:
              radial-gradient(circle at 15% 15%, rgba(215,181,109,.17), transparent 28%),
              radial-gradient(circle at 85% 20%, rgba(255,255,255,.12), transparent 25%),
              linear-gradient(135deg, #075f63 0%, ${BRAND_TEAL} 55%, #116f73 100%);
          }

          .ann-hero::after {
            content: "";
            position: absolute;
            inset: 0;
            pointer-events: none;
            opacity: .18;
            background-image:
              linear-gradient(rgba(255,255,255,.09) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.09) 1px, transparent 1px);
            background-size: 36px 36px;
          }

          .ann-hero-inner {
            position: relative;
            z-index: 2;
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(300px, 420px);
            align-items: end;
            gap: 54px;
          }

          .ann-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 9px;
            margin-bottom: 16px;
            color: ${BRAND_GOLD};
            font-size: 13px;
            font-weight: 800;
            letter-spacing: .12em;
            text-transform: uppercase;
          }

          .ann-hero h1 {
            max-width: 760px;
            margin: 0;
            color: #ffffff;
            font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
            font-size: clamp(44px, 6vw, 76px);
            font-weight: 400;
            line-height: 1.02;
            letter-spacing: -.035em;
          }

          .ann-hero h1 span {
            color: ${BRAND_GOLD};
            font-style: italic;
          }

          .ann-hero-copy {
            margin: 0;
            color: rgba(255,255,255,.82);
            font-size: 18px;
            line-height: 1.7;
          }

          .ann-toolbar-section {
            padding: 34px 24px 20px;
            background: #f7fbfa;
          }

          .ann-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
          }

          .ann-filter-row {
            display: flex;
            flex-wrap: wrap;
            gap: 9px;
          }

          .ann-filter-btn {
            min-height: 42px;
            padding: 0 16px;
            border: 1px solid rgba(13,129,130,.15);
            border-radius: 999px;
            background: #ffffff;
            color: #416867;
            font-size: 14px;
            font-weight: 700;
            cursor: pointer;
            transition: .2s ease;
          }

          .ann-filter-btn:hover,
          .ann-filter-btn.active {
            border-color: ${BRAND_TEAL};
            background: ${BRAND_TEAL};
            color: #ffffff;
          }

          .ann-search {
            width: min(340px, 100%);
            min-height: 46px;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 0 14px;
            border: 1px solid rgba(13,129,130,.15);
            border-radius: 14px;
            background: #ffffff;
            color: ${BRAND_TEAL};
            box-shadow: 0 8px 24px rgba(13,129,130,.06);
          }

          .ann-search input {
            width: 100%;
            border: 0;
            outline: 0;
            background: transparent;
            color: #254e4d;
            font: inherit;
            font-size: 15px;
          }

          .ann-featured-section {
            padding: 28px 24px 34px;
          }

          .ann-section-kicker {
            display: flex;
            align-items: center;
            gap: 9px;
            margin-bottom: 15px;
            color: ${BRAND_TEAL};
            font-size: 13px;
            font-weight: 900;
            letter-spacing: .1em;
            text-transform: uppercase;
          }

          .ann-featured-card {
            position: relative;
            display: grid;
            grid-template-columns: 290px minmax(0, 1fr);
            overflow: hidden;
            border: 1px solid rgba(13,129,130,.13);
            border-radius: 28px;
            background: #ffffff;
            box-shadow: 0 24px 70px rgba(13,129,130,.11);
          }

          .ann-featured-visual {
            position: relative;
            overflow: hidden;
            min-height: 100%;
            padding: 34px 28px;
            display: flex;
            align-items: center;
            justify-content: center;
            background:
              radial-gradient(circle at 78% 20%, rgba(215,181,109,.24), transparent 30%),
              linear-gradient(150deg, #075f63 0%, ${BRAND_TEAL} 65%, #0b6f73 100%);
          }

          .ann-featured-visual::before {
            content: "";
            position: absolute;
            width: 280px;
            height: 280px;
            right: -80px;
            top: -80px;
            border: 1px solid rgba(255,255,255,.16);
            border-radius: 50%;
          }

          .ann-featured-visual::after {
            content: "";
            position: absolute;
            width: 190px;
            height: 190px;
            right: -35px;
            top: -35px;
            border: 1px solid rgba(215,181,109,.34);
            border-radius: 50%;
          }

          .ann-visual-content {
            position: relative;
            z-index: 2;
            width: 100%;
          }

          .ann-visual-icon {
            width: 58px;
            height: 58px;
            display: grid;
            place-items: center;
            margin-bottom: 18px;
            border: 1px solid rgba(255,255,255,.18);
            border-radius: 18px;
            background: rgba(255,255,255,.11);
            color: ${BRAND_GOLD};
            backdrop-filter: blur(10px);
          }

          .ann-visual-label {
            margin-bottom: 10px;
            color: ${BRAND_GOLD};
            font-size: 13px;
            font-weight: 900;
            letter-spacing: .1em;
            text-transform: uppercase;
          }

          .ann-visual-title {
            margin: 0;
            color: #ffffff;
            font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
            font-size: 27px;
            font-weight: 400;
            line-height: 1.15;
          }

          .ann-featured-content {
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 40px 44px;
          }

          .ann-meta {
            display: flex;
            align-items: center;
            gap: 14px;
            margin-bottom: 16px;
            color: #72908f;
            font-size: 14px;
            font-weight: 700;
          }

          .ann-meta span {
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }

          .ann-featured-content h2 {
            margin: 0 0 8px;
            color: ${BRAND_TEAL};
            font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
            font-size: clamp(34px, 4vw, 50px);
            font-weight: 400;
            line-height: 1.08;
          }

          .ann-subtitle {
            margin: 0 0 17px;
            color: #A47B2F;
            font-size: 17px;
            font-weight: 900;
          }

          .ann-description {
            margin: 0;
            color: #526f6d;
            font-size: 18px;
            line-height: 1.7;
          }

          .ann-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 9px;
            margin-top: 24px;
          }

          .ann-tag {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 38px;
            padding: 0 14px;
            border: 1px solid rgba(13,129,130,.13);
            border-radius: 999px;
            background: rgba(13,129,130,.07);
            color: ${BRAND_TEAL};
            font-size: 13px;
            font-weight: 900;
            letter-spacing: .04em;
            text-transform: uppercase;
          }

          .ann-featured-link {
            width: fit-content;
            min-height: 48px;
            display: inline-flex;
            align-items: center;
            gap: 9px;
            margin-top: 28px;
            padding: 0 19px;
            border-radius: 999px;
            background: ${BRAND_GOLD};
            color: #075f63;
            font-size: 14px;
            font-weight: 900;
            text-decoration: none;
            transition: .2s ease;
          }

          .ann-featured-link:hover {
            transform: translateY(-2px);
            background: ${BRAND_TEAL};
            color: #ffffff;
          }

          .ann-list-section {
            padding: 38px 24px 90px;
          }

          .ann-list-header {
            display: flex;
            align-items: end;
            justify-content: space-between;
            gap: 24px;
            margin-bottom: 26px;
          }

          .ann-list-header h2 {
            margin: 0;
            color: ${BRAND_TEAL};
            font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
            font-size: clamp(34px, 4vw, 48px);
            font-weight: 400;
          }

          .ann-list-header p {
            max-width: 520px;
            margin: 0;
            color: #698482;
            font-size: 16px;
            line-height: 1.65;
          }

          .ann-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 20px;
          }

          .ann-card {
            position: relative;
            display: flex;
            flex-direction: column;
            min-height: 300px;
            padding: 26px;
            overflow: hidden;
            border: 1px solid rgba(13,129,130,.12);
            border-radius: 20px;
            background: #ffffff;
            box-shadow: 0 14px 38px rgba(13,129,130,.07);
          }

          .ann-card::before {
            content: "";
            position: absolute;
            inset: 0 0 auto 0;
            height: 4px;
            background: ${BRAND_GOLD};
          }

          .ann-card-category {
            color: #A47B2F;
            font-size: 12.5px;
            font-weight: 900;
            letter-spacing: .08em;
            text-transform: uppercase;
          }

          .ann-card h3 {
            margin: 15px 0 7px;
            color: ${BRAND_TEAL};
            font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
            font-size: 28px;
            font-weight: 400;
            line-height: 1.12;
          }

          .ann-card-subtitle {
            margin: 0 0 12px;
            color: #A47B2F;
            font-size: 15px;
            font-weight: 800;
          }

          .ann-card p {
            margin: 0;
            color: #607b79;
            font-size: 16px;
            line-height: 1.65;
          }

          .ann-card-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 7px;
            margin-top: 18px;
          }

          .ann-card-tags span {
            display: inline-flex;
            align-items: center;
            min-height: 30px;
            padding: 0 10px;
            border: 1px solid rgba(13,129,130,.12);
            border-radius: 999px;
            background: rgba(13,129,130,.06);
            color: ${BRAND_TEAL};
            font-size: 12px;
            font-weight: 800;
            letter-spacing: .03em;
          }

          .ann-card-footer {
            margin-top: auto;
            padding-top: 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
          }

          .ann-card-date {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: #79918f;
            font-size: 13px;
            font-weight: 700;
          }

          .ann-card-link {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: ${BRAND_TEAL};
            font-size: 14px;
            font-weight: 900;
            text-decoration: none;
          }

          .ann-coming-soon {
            grid-column: 1 / -1;
            min-height: 220px;
            padding: 34px;
            display: grid;
            place-items: center;
            text-align: center;
            border: 1px dashed rgba(13,129,130,.25);
            border-radius: 22px;
            background:
              linear-gradient(145deg, rgba(13,129,130,.045), rgba(215,181,109,.07));
          }

          .ann-coming-soon-inner {
            max-width: 620px;
          }

          .ann-coming-soon-icon {
            width: 54px;
            height: 54px;
            display: grid;
            place-items: center;
            margin: 0 auto 17px;
            border-radius: 16px;
            background: #ffffff;
            color: ${BRAND_GOLD};
            box-shadow: 0 10px 28px rgba(13,129,130,.10);
          }

          .ann-coming-soon h3 {
            margin: 0 0 8px;
            color: ${BRAND_TEAL};
            font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
            font-size: 30px;
            font-weight: 400;
          }

          .ann-coming-soon p {
            margin: 0;
            color: #647f7d;
            font-size: 16px;
            line-height: 1.65;
          }

          .ann-empty {
            grid-column: 1 / -1;
            padding: 50px 24px;
            border-radius: 20px;
            background: #ffffff;
            text-align: center;
            color: #607b79;
          }


          .ann-featured-visual.has-image {
            background-size: cover !important;
            background-position: center !important;
            background-repeat: no-repeat !important;
          }

          .ann-featured-visual.has-image::before,
          .ann-featured-visual.has-image::after {
            display: none;
          }

          .ann-featured-visual.has-image .ann-visual-content {
            width: 100%;
            padding: 18px 20px;
            border-radius: 18px;
            background: linear-gradient(
              180deg,
              rgba(3,56,61,.08),
              rgba(3,56,61,.72)
            );
            backdrop-filter: blur(2px);
          }

          .ann-card-image-wrap {
            margin: -26px -26px 20px;
            aspect-ratio: 16 / 10;
            overflow: hidden;
            background: #eaf4f2;
            border-bottom: 1px solid rgba(13,129,130,.12);
          }

          .ann-card-image {
            width: 100%;
            height: 100%;
            display: block;
            object-fit: cover;
            object-position: center;
          }

          @media (max-width: 700px) {
            .ann-card-image-wrap {
              margin: -26px -26px 18px;
            }

            .ann-featured-visual.has-image {
              min-height: 360px;
              background-position: center top !important;
            }
          }

          @media (max-width: 980px) {
            .ann-hero-inner {
              grid-template-columns: 1fr;
              gap: 24px;
            }

            .ann-hero-copy {
              max-width: 700px;
            }

            .ann-featured-card {
              grid-template-columns: 1fr;
            }

            .ann-featured-visual {
              min-height: 250px;
            }

            .ann-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (max-width: 700px) {
            .ann-container {
              width: min(100% - 24px, 1180px);
            }

            .ann-hero {
              padding: 58px 12px 52px;
            }

            .ann-hero h1 {
              font-size: 44px;
            }

            .ann-hero-copy {
              font-size: 17px;
            }

            .ann-toolbar-section,
            .ann-featured-section,
            .ann-list-section {
              padding-left: 12px;
              padding-right: 12px;
            }

            .ann-toolbar {
              align-items: stretch;
            }

            .ann-filter-row,
            .ann-search {
              width: 100%;
            }

            .ann-filter-row {
              overflow-x: auto;
              flex-wrap: nowrap;
              padding-bottom: 3px;
              scrollbar-width: none;
            }

            .ann-filter-row::-webkit-scrollbar {
              display: none;
            }

            .ann-filter-btn {
              flex: 0 0 auto;
            }

            .ann-featured-card {
              border-radius: 20px;
            }

            .ann-featured-visual {
              min-height: 230px;
              padding: 26px 22px;
            }

            .ann-featured-content {
              padding: 28px 22px 30px;
            }

            .ann-description {
              font-size: 17px;
            }

            .ann-list-header {
              display: block;
            }

            .ann-list-header p {
              margin-top: 10px;
              font-size: 15.5px;
            }

            .ann-grid {
              grid-template-columns: 1fr;
            }

            .ann-card {
              min-height: 270px;
            }
          }

          @media (max-width: 420px) {
            .ann-hero h1 {
              font-size: 39px;
            }

            .ann-hero-copy {
              font-size: 16.5px;
            }

            .ann-featured-content h2 {
              font-size: 34px;
            }

            .ann-visual-title {
              font-size: 25px;
            }

            .ann-featured-link {
              width: 100%;
              justify-content: center;
            }
          }
        `}</style>

        <section className="ann-hero">
          <div className="ann-container ann-hero-inner">
            <div>
              <div className="ann-eyebrow">
                <Megaphone size={16} />
                Excelcare Updates
              </div>

              <h1>
                Announcements & <span>Collaborations</span>
              </h1>
            </div>

            <p className="ann-hero-copy">
              Latest partnerships, events and important updates from Excelcare
              Hospital — all in one place.
            </p>
          </div>
        </section>

        <section className="ann-toolbar-section">
          <div className="ann-container ann-toolbar">
            <div className="ann-filter-row" aria-label="Filter announcements">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`ann-filter-btn${
                    activeCategory === category ? " active" : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <label className="ann-search">
              <Search size={18} />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search announcements"
                aria-label="Search announcements"
              />
            </label>
          </div>
        </section>

        {featuredAnnouncement && activeCategory === "All" && !searchQuery && (
          <section className="ann-featured-section">
            <div className="ann-container">
              <div className="ann-section-kicker">
                <Sparkles size={16} />
                Featured Announcement
              </div>

              <article className="ann-featured-card">
                <div className="ann-featured-visual">
                  <div className="ann-visual-content">
                    <div className="ann-visual-icon">
                      <Handshake size={28} />
                    </div>

                    <div className="ann-visual-label">
                      {featuredAnnouncement.category}
                    </div>

                    <h2 className="ann-visual-title">
                      {featuredAnnouncement.subtitle}
                    </h2>
                  </div>
                </div>

                <div className="ann-featured-content">
                  <div className="ann-meta">
                    <span>
                      <CalendarDays size={15} />
                      {featuredAnnouncement.date}
                    </span>
                    <span>{featuredAnnouncement.category}</span>
                  </div>

                  <h2>{featuredAnnouncement.title}</h2>

                  <p className="ann-subtitle">
                    {featuredAnnouncement.subtitle}
                  </p>

                  <p className="ann-description">
                    {featuredAnnouncement.description}
                  </p>

                  <div className="ann-tags">
                    {featuredAnnouncement.tags.map((tag) => (
                      <span className="ann-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {featuredAnnouncement.id !==
                    "nayarupa-plastic-reconstructive-surgery" && (
                    <Link
                      to={featuredAnnouncement.to}
                      className="ann-featured-link"
                    >
                      Learn More
                      <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              </article>
            </div>
          </section>
        )}

        <section className="ann-list-section">
          <div className="ann-container">
            <div className="ann-list-header">
              <div>
                <div className="ann-section-kicker">Latest Updates</div>
                <h2>What’s happening at Excelcare</h2>
              </div>

              <p>
                New collaborations and hospital updates will be added here as
                they are announced.
              </p>
            </div>

            <div className="ann-grid">
              {filteredAnnouncements.length > 0 ? (
                filteredAnnouncements.map((item) => (
                  <article className="ann-card" key={item.id}>
                    {item.image && (
                      <div className="ann-card-image-wrap">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="ann-card-image"
                          loading="lazy"
                        />
                      </div>
                    )}

                    <div className="ann-card-category">{item.category}</div>

                    <h3>{item.title}</h3>

                    <p className="ann-card-subtitle">{item.subtitle}</p>

                    <p>{item.description}</p>

                    {item.tags?.length > 0 && (
                      <div className="ann-card-tags">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    )}

                    <div className="ann-card-footer">
                      <span className="ann-card-date">
                        <CalendarDays size={14} />
                        {item.date}
                      </span>

                      {item.id !==
                        "nayarupa-plastic-reconstructive-surgery" && (
                        <Link to={item.to} className="ann-card-link">
                          Learn More
                          <ArrowRight size={14} />
                        </Link>
                      )}
                    </div>
                  </article>
                ))
              ) : (
                <div className="ann-empty">
                  No announcements match your current search or filter.
                </div>
              )}

              {activeCategory === "All" && !searchQuery && (
                <div className="ann-coming-soon">
                  <div className="ann-coming-soon-inner">
                    <div className="ann-coming-soon-icon">
                      <Megaphone size={25} />
                    </div>

                    <h3>More announcements coming soon</h3>

                    <p>
                      New collaborations, events and hospital updates will
                      appear here as they are announced.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <ContactFooter />
    </>
  );
}
