import React, { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000";

const departments = [
  "General Medicine",
  "Cardiology",
  "Orthopedics",
  "Gynecology",
  "Pediatrics",
  "Dermatology",
  "ENT",
  "Dental",
];

const statusOptions = [
  "New",
  "Contacted",
  "Appointment Confirmed",
  "Visited",
  "Not Reachable",
  "Cancelled",
  "Converted",
];

function getUTMData() {
  const params = new URLSearchParams(window.location.search);

  return {
    utm_source: params.get("utm_source") || "Website Direct",
    utm_medium: params.get("utm_medium") || "direct",
    utm_campaign: params.get("utm_campaign") || "none",
    utm_content: params.get("utm_content") || "",
    utm_term: params.get("utm_term") || "",
    landing_page_url: window.location.href,
  };
}

function WebsitePage({ goToAdmin }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    department: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const [successLead, setSuccessLead] = useState(null);
  const [loading, setLoading] = useState(false);

  const utmData = getUTMData();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessLead(null);

    try {
      const response = await fetch(`${API_URL}/api/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          ...utmData,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit appointment enquiry");
      }

      const data = await response.json();

      console.log("book_appointment_submit", data.lead);

      setSuccessLead(data.lead.id);

      setFormData({
        name: "",
        phone: "",
        department: "",
        preferredDate: "",
        preferredTime: "",
        message: "",
      });
    } catch (error) {
      alert("Something went wrong. Please check backend server.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="site">
      <header className="navbar">
        <div className="logoWrap">
          <div className="logoMark">+</div>
          <div>
            <div className="logo">Client Hospital</div>
            <small>Lead Tracking Website</small>
          </div>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#departments">Departments</a>
          <a href="#doctors">Doctors</a>
          <a href="#appointment">Book Appointment</a>
          <a href="#contact">Contact</a>
          <button className="adminLoginBtn" onClick={goToAdmin}>
            Admin Login
          </button>
        </nav>
      </header> 

      <section id="home" className="hero">
        <div className="heroContent">
          <div className="trustBadge">Lead Source Tracking Enabled</div>

          <h1>Hospital Website With Smart Appointment Tracking</h1>

          <p>
            This demo website captures patient appointment enquiries and tracks
            whether each lead came from Instagram, Facebook, Google Ads,
            WhatsApp, or direct website visits.
          </p>

          <div className="heroActions">
            <a href="#appointment" className="primaryBtn">
           Request an Appointment
            </a>
            <a href="#departments" className="secondaryBtn">
              View Departments
            </a>
          </div>
        </div>

        <div className="trackingCard">
          <div className="pulseDot"></div>
          <h3>Current Visitor Source</h3>

          <div className="trackRow">
            <span>Source</span>
            <strong>{utmData.utm_source}</strong>
          </div>

          <div className="trackRow">
            <span>Medium</span>
            <strong>{utmData.utm_medium}</strong>
          </div>

          <div className="trackRow">
            <span>Campaign</span>
            <strong>{utmData.utm_campaign}</strong>
          </div>

          <p className="trackNote">
            This source data will be saved with the patient enquiry.
          </p>
        </div>
      </section>

      <section id="departments" className="section">
        <p className="sectionTag">Departments</p>
        <h2>Popular Specialities</h2>

        <div className="grid">
          {departments.map((dept) => (
            <div className="deptCard" key={dept}>
              <div className="deptIcon">{dept.charAt(0)}</div>
              <h3>{dept}</h3>
              <p>Book an enquiry for {dept} consultation.</p>
            </div>
          ))}
        </div>
      </section>

      <section id="doctors" className="section softBg">
        <p className="sectionTag">Doctors</p>
        <h2>Doctor Consultation</h2>

        <div className="doctorMockGrid">
          <div className="doctorCard">
            <div className="doctorAvatar"></div>
            <h3>Doctor Profile</h3>
            <p>Doctor speciality and availability can be added here.</p>
          </div>

          <div className="doctorCard">
            <div className="doctorAvatar"></div>
            <h3>Doctor Profile</h3>
            <p>Doctor speciality and availability can be added here.</p>
          </div>

          <div className="doctorCard">
            <div className="doctorAvatar"></div>
            <h3>Doctor Profile</h3>
            <p>Doctor speciality and availability can be added here.</p>
          </div>
        </div>
      </section>

      <section id="appointment" className="section appointmentSection">
        <div className="formIntro">
          <p className="sectionTag">Request an Appointment</p>
          <h2>Patient Appointment Enquiry</h2>
          <p>
            This form captures patient details and campaign source. Reception
            can later call the patient and update the status from admin
            dashboard.
          </p>

          {utmData.utm_source !== "Website Direct" ? (
            <div className="campaignBox">
              Campaign detected from <strong>{utmData.utm_source}</strong>.
              Campaign name: <strong>{utmData.utm_campaign}</strong>.
            </div>
          ) : (
            <div className="campaignBox muted">
              No campaign source detected. This lead will be saved as{" "}
              <strong>Website Direct</strong>.
            </div>
          )}
        </div>

        <form className="appointmentForm" onSubmit={handleSubmit}>
          <div className="formGroup">
            <label>Patient Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter patient name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter mobile number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label>Department</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select department</option>
              {departments.map((dept) => (
                <option value={dept} key={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="formRow">
            <div className="formGroup">
              <label>Preferred Date</label>
              <input
                type="date"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="formGroup">
              <label>Preferred Time</label>
              <input
                type="time"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="formGroup">
            <label>Health Concern / Message</label>
            <textarea
              name="message"
              placeholder="Briefly describe the concern"
              value={formData.message}
              onChange={handleChange}
              rows="4"
            ></textarea>
          </div>

          <button type="submit" className="submitBtn" disabled={loading}>
            {loading ? "Submitting..." : "Submit Appointment Enquiry"}
          </button>

          {successLead && (
            <div className="successBox">
              Appointment enquiry submitted successfully.
              <br />
              Lead ID: <strong>{successLead}</strong>
            </div>
          )}
        </form>
      </section>

      <section id="contact" className="section contactSection">
        <p className="sectionTag">Contact</p>
        <h2>Need Help?</h2>
        <p>
          Phone number, WhatsApp, Google Map, and emergency contact details can
          be added here.
        </p>
      </section>
    </div>
  );
}

function AdminDashboard({ goToWebsite }) {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchLeads = async () => {
    try {
      const response = await fetch(`${API_URL}/api/leads`);
      const data = await response.json();
      setLeads(data);
    } catch (error) {
      alert("Unable to fetch leads. Please check backend server.");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const updateLead = async (id, field, value) => {
    try {
      const response = await fetch(`${API_URL}/api/leads/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ [field]: value }),
      });

      if (!response.ok) {
        throw new Error("Failed to update lead");
      }

      fetchLeads();
    } catch (error) {
      alert("Unable to update lead.");
      console.error(error);
    }
  };

  const deleteLead = async (id) => {
    const confirmDelete = window.confirm("Delete this lead?");

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/api/leads/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete lead");
      }

      fetchLeads();
    } catch (error) {
      alert("Unable to delete lead.");
      console.error(error);
    }
  };

  const downloadCSVReport = () => {
    window.open(`${API_URL}/api/leads/export`, "_blank");
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search);

    const matchesSource =
      sourceFilter === "All" || lead.utm_source === sourceFilter;

    const matchesStatus =
      statusFilter === "All" || lead.status === statusFilter;

    return matchesSearch && matchesSource && matchesStatus;
  });

  const getCount = (source) =>
    leads.filter((lead) => lead.utm_source === source).length;

  const confirmedLeads = leads.filter(
    (lead) => lead.status === "Appointment Confirmed"
  ).length;

  const visitedLeads = leads.filter((lead) => lead.status === "Visited").length;

  const uniqueSources = ["All", ...new Set(leads.map((lead) => lead.utm_source))];

  return (
    <div className="adminPage">
      <div className="adminTop">
        <div>
          <p className="eyebrow">Reception Dashboard</p>
          <h1>Appointment Lead Dashboard</h1>
          <p>
            View patient enquiries, source, campaign name, and follow-up status.
          </p>
        </div>

        <div className="adminActions">
          <button className="downloadBtn" onClick={downloadCSVReport}>
            Download Report
          </button>

          <button className="backBtn" onClick={goToWebsite}>
            Back to Website
          </button>
        </div>
      </div>

      <div className="reportGrid">
        <div className="reportCard">
          <span>Total Leads</span>
          <strong>{leads.length}</strong>
        </div>

        <div className="reportCard">
          <span>Instagram</span>
          <strong>{getCount("instagram")}</strong>
        </div>

        <div className="reportCard">
          <span>Facebook</span>
          <strong>{getCount("facebook")}</strong>
        </div>

        <div className="reportCard">
          <span>Google Ads</span>
          <strong>{getCount("google")}</strong>
        </div>

        <div className="reportCard">
          <span>Website Direct</span>
          <strong>{getCount("Website Direct")}</strong>
        </div>

        <div className="reportCard">
          <span>Confirmed</span>
          <strong>{confirmedLeads}</strong>
        </div>

        <div className="reportCard">
          <span>Visited</span>
          <strong>{visitedLeads}</strong>
        </div>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by patient name or phone number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
        >
          {uniqueSources.map((source) => (
            <option key={source} value={source}>
              {source}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          {statusOptions.map((status) => (
            <option value={status} key={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>Lead</th>
              <th>Patient</th>
              <th>Department</th>
              <th>Date / Time</th>
              <th>Source</th>
              <th>Campaign</th>
              <th>Status</th>
              <th>Notes</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeads.length === 0 ? (
              <tr>
                <td colSpan="9" className="emptyCell">
                  No leads found.
                </td>
              </tr>
            ) : (
              filteredLeads.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <strong>{lead.id}</strong>
                    <br />
                    <small>{lead.submittedAt}</small>
                  </td>

                  <td>
                    <strong>{lead.name}</strong>
                    <br />
                    <small>{lead.phone}</small>
                  </td>

                  <td>{lead.department}</td>

                  <td>
                    {lead.preferredDate}
                    <br />
                    <small>{lead.preferredTime}</small>
                  </td>

                  <td>
                    <span className="sourceBadge">{lead.utm_source}</span>
                    <br />
                    <small>{lead.utm_medium}</small>
                  </td>

                  <td>{lead.utm_campaign}</td>

                  <td>
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        updateLead(lead.id, "status", e.target.value)
                      }
                    >
                      {statusOptions.map((status) => (
                        <option value={status} key={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td>
                    <textarea
                      value={lead.notes}
                      placeholder="Add follow-up notes"
                      onChange={(e) =>
                        updateLead(lead.id, "notes", e.target.value)
                      }
                    ></textarea>
                  </td>

                  <td>
                    <button
                      className="deleteBtn"
                      onClick={() => deleteLead(lead.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function App() {
  const [view, setView] = useState("website");

  return view === "website" ? (
    <WebsitePage goToAdmin={() => setView("admin")} />
  ) : (
    <AdminDashboard goToWebsite={() => setView("website")} />
  );
}

export default App;