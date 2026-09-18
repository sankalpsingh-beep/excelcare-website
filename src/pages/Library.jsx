import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  Download,
  ExternalLink,
  FileText,
  HeartPulse,
  Newspaper,
  Search,
  Stethoscope,
  X,
} from "lucide-react";

const categories = [
  "All",
  "Heart Health",
  "Orthopaedics",
  "Respiratory Care",
  "Women's Health",
  "Digestive Health",
  "Emergency Care",
];

const articles = [
  {
    id: 1,
    title: "When chest pain needs immediate medical attention",
    category: "Heart Health",
    excerpt:
      "Learn the warning signs that should not be ignored and when to seek emergency evaluation.",
    date: "12 June 2026",
    readingTime: "5 min read",
    slug: "when-chest-pain-needs-immediate-care",
    featured: true,
  },
  {
    id: 2,
    title: "Knee replacement: signs it may be time to consult a specialist",
    category: "Orthopaedics",
    excerpt:
      "Persistent pain, reduced mobility and difficulty with everyday activities may require expert assessment.",
    date: "8 June 2026",
    readingTime: "6 min read",
    slug: "knee-replacement-signs",
  },
  {
    id: 3,
    title: "Breathlessness: common causes and when to see a pulmonologist",
    category: "Respiratory Care",
    excerpt:
      "Breathlessness can have several causes. Early evaluation helps identify the right course of care.",
    date: "2 June 2026",
    readingTime: "5 min read",
    slug: "breathlessness-common-causes",
  },
  {
    id: 4,
    title: "Understanding preventive health checks for women",
    category: "Women's Health",
    excerpt:
      "A practical guide to routine screenings and health checks across different stages of life.",
    date: "28 May 2026",
    readingTime: "7 min read",
    slug: "preventive-health-checks-for-women",
  },
  {
    id: 5,
    title: "Acidity, reflux or something more serious?",
    category: "Digestive Health",
    excerpt:
      "Know the difference between occasional discomfort and symptoms that may need a gastroenterology consultation.",
    date: "20 May 2026",
    readingTime: "4 min read",
    slug: "acidity-reflux-or-more",
  },
  {
    id: 6,
    title: "What to do during the first few minutes of a medical emergency",
    category: "Emergency Care",
    excerpt:
      "Simple actions taken before medical help arrives can make a meaningful difference.",
    date: "14 May 2026",
    readingTime: "5 min read",
    slug: "first-minutes-medical-emergency",
  },
];

const mediaMentions = [
  {
    id: 1,
    publication: "The Bangalore Health Chronicle",
    title:
      "Excelcare Hospital expands specialist services for South Bangalore",
    date: "5 June 2026",
    type: "Newspaper Feature",
    href: "#",
  },
  {
    id: 2,
    publication: "City Medical Review",
    title:
      "Multidisciplinary care is reshaping community hospital services",
    date: "22 May 2026",
    type: "Expert Commentary",
    href: "#",
  },
  {
    id: 3,
    publication: "Healthcare Today",
    title:
      "Excelcare specialists discuss the importance of timely emergency care",
    date: "9 May 2026",
    type: "Media Interview",
    href: "#",
  },
];

const guides = [
  {
    id: 1,
    title: "Patient Admission Guide",
    description:
      "What to carry, registration steps and important information before admission.",
  },
  {
    id: 2,
    title: "Preparing for Surgery",
    description:
      "A practical pre-surgery checklist for patients and caregivers.",
  },
  {
    id: 3,
    title: "Home Care After Discharge",
    description:
      "General guidance for medicines, follow-up and recovery at home.",
  },
];

export default function Library() {
  const [activeTab, setActiveTab] = useState("Articles");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const featuredArticle = articles.find((article) => article.featured);

  const filteredArticles = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" ||
        article.category === selectedCategory;

      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategory("All");
  }

  return (
    <main className="library-page">
      {/* HERO */}
      <section className="library-hero">
        <div className="library-hero-glow library-glow-one" />
        <div className="library-hero-glow library-glow-two" />

        <div className="library-container library-hero-grid">
          <div className="library-hero-content">
            <div className="library-eyebrow">
              <BookOpen size={15} />
              Excelcare Health Library
            </div>

            <h1>
              Trusted health information,
              <em> made easier to understand.</em>
            </h1>

            <p>
              Explore doctor-reviewed articles, practical patient guides,
              health updates and media coverage from Excelcare Hospital.
            </p>
          </div>

          <div className="library-hero-card">
            <HeartPulse size={34} />

            <span>Patient Education</span>

            <h2>Reliable information for better health decisions.</h2>

            <p>
              Our content is written to help patients and families understand
              symptoms, treatments, prevention and hospital care.
            </p>
          </div>
        </div>
      </section>

      {/* TAB NAVIGATION */}
      <section className="library-tab-section">
        <div className="library-container library-tabs">
          {["Articles", "Media Mentions", "Patient Guides"].map((tab) => (
            <button
              key={tab}
              type="button"
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "Articles" && <FileText size={17} />}
              {tab === "Media Mentions" && <Newspaper size={17} />}
              {tab === "Patient Guides" && <Download size={17} />}
              {tab}
            </button>
          ))}
        </div>
      </section>

      {activeTab === "Articles" && (
        <>
          {/* FEATURED ARTICLE */}
          {featuredArticle && (
            <section className="library-featured-section">
              <div className="library-container">
                <article className="library-featured-card">
                  <div className="library-featured-visual">
                    <div className="library-featured-pattern" />

                    <div className="library-featured-icon">
                      <Stethoscope size={34} />
                    </div>

                    <span>Featured Health Article</span>
                  </div>

                  <div className="library-featured-content">
                    <span className="library-category">
                      {featuredArticle.category}
                    </span>

                    <h2>{featuredArticle.title}</h2>

                    <p>{featuredArticle.excerpt}</p>

                    <div className="library-meta">
                      <span>
                        <CalendarDays size={15} />
                        {featuredArticle.date}
                      </span>

                      <span>
                        <Clock3 size={15} />
                        {featuredArticle.readingTime}
                      </span>
                    </div>

                    <Link
                      to={`/library/${featuredArticle.slug}`}
                      className="library-primary-btn"
                    >
                      Read Article
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              </div>
            </section>
          )}

          {/* SEARCH AND FILTER */}
          <section className="library-filter-section">
            <div className="library-container">
              <div className="library-heading-row">
                <div>
                  <span className="library-section-label">
                    Health Articles
                  </span>

                  <h2>Explore by topic</h2>
                </div>

                <div className="library-search">
                  <Search size={18} />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) =>
                      setSearchTerm(event.target.value)
                    }
                    placeholder="Search health topics"
                    aria-label="Search health articles"
                  />

                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      aria-label="Clear search"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>
              </div>

              <div className="library-categories">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={
                      selectedCategory === category ? "active" : ""
                    }
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ARTICLE GRID */}
          <section className="library-articles-section">
            <div className="library-container">
              <div className="library-results-row">
                <span>
                  Showing <strong>{filteredArticles.length}</strong>{" "}
                  articles
                </span>

                {(selectedCategory !== "All" || searchTerm) && (
                  <button type="button" onClick={clearFilters}>
                    <X size={14} />
                    Clear filters
                  </button>
                )}
              </div>

              {filteredArticles.length > 0 ? (
                <div className="library-article-grid">
                  {filteredArticles.map((article) => (
                    <article
                      className="library-article-card"
                      key={article.id}
                    >
                      <div className="library-article-top">
                        <span className="library-category">
                          {article.category}
                        </span>

                        <span className="library-article-number">
                          {String(article.id).padStart(2, "0")}
                        </span>
                      </div>

                      <h3>{article.title}</h3>

                      <p>{article.excerpt}</p>

                      <div className="library-meta">
                        <span>
                          <CalendarDays size={14} />
                          {article.date}
                        </span>

                        <span>
                          <Clock3 size={14} />
                          {article.readingTime}
                        </span>
                      </div>

                      <Link
                        to={`/library/${article.slug}`}
                        className="library-text-link"
                      >
                        Read Article
                        <ChevronRight size={16} />
                      </Link>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="library-empty-state">
                  <Search size={30} />
                  <h3>No articles found</h3>
                  <p>
                    Try another keyword or select a different health topic.
                  </p>

                  <button type="button" onClick={clearFilters}>
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {activeTab === "Media Mentions" && (
        <section className="library-media-section">
          <div className="library-container">
            <div className="library-centered-heading">
              <span className="library-section-label">
                In the News
              </span>

              <h2>Newspaper and media mentions</h2>

              <p>
                Coverage, expert commentary and healthcare updates featuring
                Excelcare Hospital and its medical team.
              </p>
            </div>

            <div className="library-media-grid">
              {mediaMentions.map((item) => (
                <article
                  className="library-media-card"
                  key={item.id}
                >
                  <div className="library-media-icon">
                    <Newspaper size={25} />
                  </div>

                  <span className="library-media-type">
                    {item.type}
                  </span>

                  <h3>{item.title}</h3>

                  <div className="library-media-publication">
                    <strong>{item.publication}</strong>
                    <span>{item.date}</span>
                  </div>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Coverage
                    <ExternalLink size={15} />
                  </a>
                </article>
              ))}
            </div>

            <div className="library-media-note">
              <Newspaper size={22} />

              <div>
                <h3>Media enquiries</h3>

                <p>
                  Journalists and media organisations can contact the
                  hospital communications team for expert comments,
                  interviews and official information.
                </p>
              </div>

              <a href="mailto:media@excelcarehospital.com">
                Contact Media Team
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      )}

      {activeTab === "Patient Guides" && (
        <section className="library-guides-section">
          <div className="library-container">
            <div className="library-centered-heading">
              <span className="library-section-label">
                Patient Resources
              </span>

              <h2>Helpful guides for patients and families</h2>

              <p>
                Download practical hospital guides designed to make your
                care journey clearer and more comfortable.
              </p>
            </div>

            <div className="library-guides-grid">
              {guides.map((guide, index) => (
                <article
                  className="library-guide-card"
                  key={guide.id}
                >
                  <span className="library-guide-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="library-guide-icon">
                    <FileText size={27} />
                  </div>

                  <h3>{guide.title}</h3>

                  <p>{guide.description}</p>

                  <a href="#" download>
                    Download PDF
                    <Download size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEWSLETTER CTA */}
      <section className="library-newsletter">
        <div className="library-container library-newsletter-grid">
          <div>
            <span>Health Updates</span>

            <h2>Stay informed with trusted health guidance.</h2>

            <p>
              Receive new articles, hospital updates and practical health
              information from Excelcare Hospital.
            </p>
          </div>

          <form
            className="library-newsletter-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
            />

            <button type="submit">
              Subscribe
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>

      <style>{`
        .library-page {
          --lib-dark: #0F2B27;
          --lib-teal: #1A7A6E;
          --lib-light: #E8F5F3;
          --lib-amber: #d7b56d;
          --lib-amber-pale: #FFF8EE;
          --lib-text: #17332F;
          --lib-muted: #61736F;
          --lib-border: #DDE8E6;
          min-height: 100vh;
          background: #FFFFFF;
          color: var(--lib-text);
          font-family: "DM Sans", sans-serif;
        }

        .library-page *,
        .library-page *::before,
        .library-page *::after {
          box-sizing: border-box;
        }

        .library-container {
          width: min(100% - 48px, 1280px);
          margin: 0 auto;
        }

        .library-hero {
          position: relative;
          overflow: hidden;
          padding: 95px 0;
          color: #FFFFFF;
          background:
            radial-gradient(
              circle at 88% 18%,
              rgba(244, 161, 53, 0.18),
              transparent 27%
            ),
            linear-gradient(125deg, #0F2B27 0%, #123E37 62%, #1A7A6E 145%);
        }

        .library-hero-glow {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .library-glow-one {
          width: 380px;
          height: 380px;
          right: -160px;
          top: -170px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .library-glow-two {
          width: 270px;
          height: 270px;
          left: -120px;
          bottom: -140px;
          background: rgba(26, 122, 110, 0.22);
        }

        .library-hero-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 380px;
          align-items: center;
          gap: 75px;
        }

        .library-eyebrow,
        .library-section-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--lib-amber);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .library-hero-content h1 {
          max-width: 810px;
          margin: 18px 0 22px;
          font-family: "DM Serif Display", serif;
          font-size: clamp(48px, 6vw, 76px);
          line-height: 1;
          font-weight: 400;
          letter-spacing: -0.04em;
        }

        .library-hero-content h1 em {
          color: var(--lib-amber);
          font-weight: 400;
        }

        .library-hero-content > p {
          max-width: 680px;
          margin: 0;
          color: rgba(255, 255, 255, 0.78);
          font-size: 17px;
          line-height: 1.75;
        }

        .library-hero-card {
          padding: 32px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 26px;
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.22);
          backdrop-filter: blur(14px);
        }

        .library-hero-card > svg {
          color: var(--lib-amber);
        }

        .library-hero-card > span {
          display: block;
          margin-top: 24px;
          color: var(--lib-amber);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .library-hero-card h2 {
          margin: 12px 0;
          font-family: "DM Serif Display", serif;
          font-size: 31px;
          line-height: 1.15;
          font-weight: 400;
        }

        .library-hero-card p {
          margin: 0;
          color: rgba(255, 255, 255, 0.7);
          font-size: 13px;
          line-height: 1.75;
        }

        .library-tab-section {
          position: sticky;
          top: 0;
          z-index: 20;
          border-bottom: 1px solid var(--lib-border);
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(12px);
        }

        .library-tabs {
          display: flex;
          gap: 9px;
          padding-top: 17px;
          padding-bottom: 17px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .library-tabs::-webkit-scrollbar {
          display: none;
        }

        .library-tabs button {
          flex: 0 0 auto;
          min-height: 43px;
          padding: 0 18px;
          border: 1px solid var(--lib-border);
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FFFFFF;
          color: var(--lib-dark);
          font-family: inherit;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        .library-tabs button.active {
          border-color: var(--lib-teal);
          background: var(--lib-teal);
          color: #FFFFFF;
        }

        .library-featured-section {
          padding: 75px 0 45px;
          background: #F5F9F8;
        }

        .library-featured-card {
          overflow: hidden;
          border: 1px solid var(--lib-border);
          border-radius: 28px;
          display: grid;
          grid-template-columns: 0.82fr 1.18fr;
          background: #FFFFFF;
          box-shadow: 0 22px 60px rgba(15, 43, 39, 0.07);
        }

        .library-featured-visual {
          position: relative;
          min-height: 420px;
          padding: 38px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          color: #FFFFFF;
          background:
            radial-gradient(
              circle at 76% 20%,
              rgba(244, 161, 53, 0.23),
              transparent 23%
            ),
            var(--lib-dark);
        }

        .library-featured-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.12;
          background-image:
            linear-gradient(
              rgba(255, 255, 255, 0.1) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.1) 1px,
              transparent 1px
            );
          background-size: 60px 60px;
        }

        .library-featured-icon {
          position: relative;
          width: 70px;
          height: 70px;
          margin-bottom: 24px;
          border-radius: 21px;
          display: grid;
          place-items: center;
          background: var(--lib-amber);
        }

        .library-featured-visual > span {
          position: relative;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .library-featured-content {
          padding: 50px;
          align-self: center;
        }

        .library-category {
          color: var(--lib-teal);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .library-featured-content h2 {
          margin: 14px 0 18px;
          color: var(--lib-dark);
          font-family: "DM Serif Display", serif;
          font-size: clamp(35px, 4vw, 50px);
          line-height: 1.08;
          font-weight: 400;
        }

        .library-featured-content > p {
          margin: 0;
          color: var(--lib-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        .library-meta {
          margin-top: 20px;
          display: flex;
          gap: 18px;
          flex-wrap: wrap;
        }

        .library-meta span {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #7A8C88;
          font-size: 11px;
          font-weight: 700;
        }

        .library-meta svg {
          color: var(--lib-amber);
        }

        .library-primary-btn {
          min-height: 53px;
          margin-top: 27px;
          padding: 0 22px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: var(--lib-amber);
          color: #FFFFFF;
          text-decoration: none;
          font-size: 13px;
          font-weight: 900;
        }

        .library-filter-section {
          padding: 48px 0 25px;
          background: #FFFFFF;
        }

        .library-heading-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
        }

        .library-heading-row h2,
        .library-centered-heading h2 {
          margin: 10px 0 0;
          color: var(--lib-dark);
          font-family: "DM Serif Display", serif;
          font-size: clamp(37px, 4vw, 52px);
          line-height: 1.1;
          font-weight: 400;
        }

        .library-search {
          width: min(100%, 390px);
          height: 52px;
          padding: 0 16px;
          border: 1px solid var(--lib-border);
          border-radius: 999px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: #F8FBFA;
          color: var(--lib-teal);
        }

        .library-search input {
          width: 100%;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: var(--lib-text);
          font-family: inherit;
        }

        .library-search button {
          width: 28px;
          height: 28px;
          border: none;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: var(--lib-light);
          color: var(--lib-dark);
          cursor: pointer;
        }

        .library-categories {
          margin-top: 25px;
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 5px;
          scrollbar-width: none;
        }

        .library-categories::-webkit-scrollbar {
          display: none;
        }

        .library-categories button {
          flex: 0 0 auto;
          min-height: 40px;
          padding: 0 16px;
          border: 1px solid var(--lib-border);
          border-radius: 999px;
          background: #FFFFFF;
          color: var(--lib-dark);
          font-family: inherit;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
        }

        .library-categories button.active {
          border-color: var(--lib-dark);
          background: var(--lib-dark);
          color: #FFFFFF;
        }

        .library-articles-section {
          padding: 20px 0 95px;
        }

        .library-results-row {
          margin-bottom: 22px;
          display: flex;
          justify-content: space-between;
          gap: 20px;
          color: var(--lib-muted);
          font-size: 12px;
        }

        .library-results-row strong {
          color: var(--lib-dark);
        }

        .library-results-row button {
          border: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          color: var(--lib-teal);
          font-family: inherit;
          font-weight: 800;
          cursor: pointer;
        }

        .library-article-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .library-article-card {
          min-height: 390px;
          padding: 28px;
          border: 1px solid var(--lib-border);
          border-radius: 22px;
          display: flex;
          flex-direction: column;
          background: #FFFFFF;
          transition:
            transform 0.22s ease,
            box-shadow 0.22s ease;
        }

        .library-article-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 45px rgba(15, 43, 39, 0.08);
        }

        .library-article-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .library-article-number {
          color: #C6D4D1;
          font-family: "DM Serif Display", serif;
          font-size: 22px;
        }

        .library-article-card h3 {
          margin: 24px 0 14px;
          color: var(--lib-dark);
          font-family: "DM Serif Display", serif;
          font-size: 28px;
          line-height: 1.16;
          font-weight: 400;
        }

        .library-article-card > p {
          margin: 0;
          color: var(--lib-muted);
          font-size: 13px;
          line-height: 1.75;
        }

        .library-article-card .library-meta {
          margin-top: auto;
          padding-top: 22px;
        }

        .library-text-link {
          margin-top: 19px;
          padding-top: 18px;
          border-top: 1px solid var(--lib-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: var(--lib-teal);
          text-decoration: none;
          font-size: 12px;
          font-weight: 900;
        }

        .library-empty-state {
          padding: 70px 24px;
          border: 1px dashed var(--lib-border);
          border-radius: 22px;
          text-align: center;
          background: #F8FBFA;
          color: var(--lib-muted);
        }

        .library-empty-state svg {
          color: var(--lib-teal);
        }

        .library-empty-state h3 {
          margin: 15px 0 7px;
          color: var(--lib-dark);
          font-family: "DM Serif Display", serif;
          font-size: 27px;
          font-weight: 400;
        }

        .library-empty-state p {
          margin: 0;
        }

        .library-empty-state button {
          margin-top: 18px;
          min-height: 42px;
          padding: 0 17px;
          border: none;
          border-radius: 999px;
          background: var(--lib-teal);
          color: #FFFFFF;
          font-family: inherit;
          font-weight: 800;
          cursor: pointer;
        }

        .library-media-section,
        .library-guides-section {
          padding: 85px 0 100px;
          background: #F5F9F8;
        }

        .library-centered-heading {
          max-width: 760px;
          margin: 0 auto 46px;
          text-align: center;
        }

        .library-centered-heading > p {
          margin: 16px auto 0;
          color: var(--lib-muted);
          font-size: 15px;
          line-height: 1.75;
        }

        .library-media-grid,
        .library-guides-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .library-media-card,
        .library-guide-card {
          min-height: 350px;
          padding: 29px;
          border: 1px solid var(--lib-border);
          border-radius: 22px;
          display: flex;
          flex-direction: column;
          background: #FFFFFF;
        }

        .library-media-icon,
        .library-guide-icon {
          width: 54px;
          height: 54px;
          border-radius: 17px;
          display: grid;
          place-items: center;
          background: var(--lib-light);
          color: var(--lib-teal);
        }

        .library-media-type {
          margin-top: 24px;
          color: var(--lib-amber);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .library-media-card h3,
        .library-guide-card h3 {
          margin: 13px 0;
          color: var(--lib-dark);
          font-family: "DM Serif Display", serif;
          font-size: 26px;
          line-height: 1.2;
          font-weight: 400;
        }

        .library-media-publication {
          margin-top: auto;
          padding-top: 22px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          color: var(--lib-muted);
          font-size: 11px;
        }

        .library-media-publication strong {
          color: var(--lib-dark);
          font-size: 13px;
        }

        .library-media-card > a,
        .library-guide-card > a {
          margin-top: 20px;
          padding-top: 17px;
          border-top: 1px solid var(--lib-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: var(--lib-teal);
          text-decoration: none;
          font-size: 12px;
          font-weight: 900;
        }

        .library-media-note {
          margin-top: 28px;
          padding: 25px;
          border: 1px solid #F2DFC5;
          border-radius: 20px;
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: center;
          gap: 20px;
          background: var(--lib-amber-pale);
        }

        .library-media-note > svg {
          color: var(--lib-amber);
        }

        .library-media-note h3 {
          margin: 0 0 5px;
          color: var(--lib-dark);
          font-family: "DM Serif Display", serif;
          font-size: 22px;
          font-weight: 400;
        }

        .library-media-note p {
          margin: 0;
          color: var(--lib-muted);
          font-size: 12px;
          line-height: 1.65;
        }

        .library-media-note a {
          min-height: 44px;
          padding: 0 17px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--lib-amber);
          color: #FFFFFF;
          text-decoration: none;
          font-size: 11px;
          font-weight: 900;
        }

        .library-guide-card {
          min-height: 320px;
          position: relative;
        }

        .library-guide-number {
          position: absolute;
          top: 25px;
          right: 25px;
          color: #C8D5D2;
          font-family: "DM Serif Display", serif;
          font-size: 22px;
        }

        .library-guide-card > p {
          margin: 0;
          color: var(--lib-muted);
          font-size: 13px;
          line-height: 1.75;
        }

        .library-newsletter {
          padding: 75px 0;
          color: #FFFFFF;
          background:
            radial-gradient(
              circle at 90% 20%,
              rgba(244, 161, 53, 0.2),
              transparent 24%
            ),
            var(--lib-dark);
        }

        .library-newsletter-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(380px, 0.7fr);
          align-items: center;
          gap: 55px;
        }

        .library-newsletter span {
          color: var(--lib-amber);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .library-newsletter h2 {
          margin: 11px 0 13px;
          font-family: "DM Serif Display", serif;
          font-size: clamp(37px, 4vw, 52px);
          line-height: 1.08;
          font-weight: 400;
        }

        .library-newsletter p {
          margin: 0;
          color: rgba(255, 255, 255, 0.67);
          font-size: 14px;
          line-height: 1.75;
        }

        .library-newsletter-form {
          padding: 7px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 999px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          background: rgba(255, 255, 255, 0.08);
        }

        .library-newsletter-form input {
          min-width: 0;
          height: 48px;
          padding: 0 17px;
          border: none;
          outline: none;
          background: transparent;
          color: #FFFFFF;
          font-family: inherit;
        }

        .library-newsletter-form input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .library-newsletter-form button {
          min-height: 48px;
          padding: 0 19px;
          border: none;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--lib-amber);
          color: #FFFFFF;
          font-family: inherit;
          font-size: 12px;
          font-weight: 900;
          cursor: pointer;
        }

        @media (max-width: 1000px) {
          .library-hero-grid {
            grid-template-columns: minmax(0, 1fr) 330px;
            gap: 42px;
          }

          .library-article-grid,
          .library-media-grid,
          .library-guides-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .library-newsletter-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 780px) {
          .library-container {
            width: min(100% - 36px, 1280px);
          }

          .library-hero-grid,
          .library-featured-card {
            grid-template-columns: 1fr;
          }

          .library-hero-card {
            max-width: 600px;
          }

          .library-featured-visual {
            min-height: 280px;
          }

          .library-heading-row {
            align-items: stretch;
            flex-direction: column;
          }

          .library-search {
            width: 100%;
          }

          .library-media-note {
            grid-template-columns: auto minmax(0, 1fr);
          }

          .library-media-note a {
            grid-column: 2;
            justify-self: start;
          }
        }

        @media (max-width: 620px) {
          .library-container {
            width: min(100% - 28px, 1280px);
          }

          .library-hero {
            padding: 68px 0;
          }

          .library-hero-content h1 {
            font-size: 43px;
          }

          .library-featured-section {
            padding-top: 48px;
          }

          .library-featured-content {
            padding: 28px 22px;
          }

          .library-article-grid,
          .library-media-grid,
          .library-guides-grid {
            grid-template-columns: 1fr;
          }

          .library-article-card {
            min-height: auto;
          }

          .library-media-note {
            padding: 21px;
            grid-template-columns: 1fr;
          }

          .library-media-note a {
            width: 100%;
            grid-column: auto;
            justify-content: center;
          }

          .library-newsletter-form {
            padding: 0;
            border: none;
            border-radius: 0;
            grid-template-columns: 1fr;
            gap: 10px;
            background: transparent;
          }

          .library-newsletter-form input {
            border: 1px solid rgba(255, 255, 255, 0.16);
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.08);
          }

          .library-newsletter-form button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </main>
  );
}
