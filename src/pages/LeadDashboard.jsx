import { useEffect, useMemo, useState } from "react";
import { Download, RefreshCw, Search, Trash2 } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import {
  deleteLead,
  exportLeadsToCSV,
  getLeads,
  LEAD_STATUSES,
  SPECIALITIES,
  updateLead,
} from "../utils/supabaseLeadService";

const C = {
  teal: "#0D8182",
  tealDark: "#03383d",
  tealSoft: "#e8f5f3",
  white: "#ffffff",
  text: "#1a1a1a",
  muted: "#4a6b67",
  amber: "#d7b56d",
  red: "#e05252",
  border: "rgba(6,96,104,0.16)",
};

function formatDate(value) {
  if (!value) return "-";

  return new Date(value).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getUserSourceDisplay(lead) {
  if (lead.leadSource === "Referral") {
    return "Referral";
  }

  if (lead.leadSource === "Other") {
    return "Other";
  }

  return lead.leadSource || "Not selected";
}

export default function LeadDashboard() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [speciality, setSpeciality] = useState("All");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState("");
  const [realtimeStatus, setRealtimeStatus] = useState("Connecting");

  const loadLeads = async (showLoader = true) => {
    if (showLoader) {
      setLoading(true);
    }

    setDashboardError("");

    try {
      const data = await getLeads();
      setLeads(data);
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      setDashboardError(
        error.message || "Unable to load appointment leads from database."
      );
    } finally {
      if (showLoader) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  useEffect(() => {
    const channel = supabase
      .channel("appointment-leads-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "appointment_leads",
        },
        async (payload) => {
          console.log("Realtime appointment lead change:", payload);

          // Reload without full loading state, so UI updates smoothly.
          await loadLeads(false);
        }
      )
      .subscribe((status) => {
        console.log("Supabase realtime status:", status);

        if (status === "SUBSCRIBED") {
          setRealtimeStatus("Live");
          setDashboardError("");
        }

        if (status === "CHANNEL_ERROR") {
          setRealtimeStatus("Error");
          setDashboardError(
            "Realtime connection failed. Enable Realtime for appointment_leads in Supabase."
          );
        }

        if (status === "TIMED_OUT") {
          setRealtimeStatus("Timed out");
          setDashboardError(
            "Realtime connection timed out. Please check Supabase Realtime settings."
          );
        }

        if (status === "CLOSED") {
          setRealtimeStatus("Closed");
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return leads.filter((lead) => {
      const userSourceDisplay = getUserSourceDisplay(lead);

      const matchesSearch =
        !q ||
        [
          lead.id,
          lead.patientName,
          lead.phone,
          lead.email,
          lead.doctor,
          lead.message,
          lead.speciality,
          lead.leadSource,
          lead.referralName,
          lead.otherSource,
          lead.utmSource,
          lead.utmMedium,
          lead.utmCampaign,
          userSourceDisplay,
        ].some((v) => String(v || "").toLowerCase().includes(q));

      const matchesStatus = status === "All" || lead.status === status;

      const matchesSpeciality =
        speciality === "All" || lead.speciality === speciality;

      const matchesDate =
        !date || String(lead.createdAt || "").startsWith(date);

      return matchesSearch && matchesStatus && matchesSpeciality && matchesDate;
    });
  }, [leads, search, status, speciality, date]);

  const today = new Date().toISOString().slice(0, 10);

  const stats = [
    {
      label: "Total Leads",
      value: leads.length,
    },
    {
      label: "Today",
      value: leads.filter((lead) =>
        String(lead.createdAt || "").startsWith(today)
      ).length,
    },
    {
      label: "Pending",
      value: leads.filter(
        (lead) => lead.status === "New Lead" || lead.status === "Contacted"
      ).length,
    },
    {
      label: "Confirmed",
      value: leads.filter((lead) => lead.status === "Appointment Confirmed")
        .length,
    },
  ];

  const handleStatus = async (id, nextStatus) => {
    try {
      await updateLead(id, { status: nextStatus });
      await loadLeads(false);
    } catch (error) {
      alert(error.message || "Unable to update lead status.");
    }
  };

  const handleNotes = async (id, notes) => {
    try {
      await updateLead(id, { notes });
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === id
            ? { ...lead, notes, updatedAt: new Date().toISOString() }
            : lead
        )
      );
    } catch (error) {
      alert(error.message || "Unable to update notes.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this lead?")) return;

    try {
      await deleteLead(id);
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
    } catch (error) {
      alert(error.message || "Unable to delete lead.");
    }
  };

  return (
    <main className="lead-dashboard">
      <section className="dashboard-head">
        <div className="dashboard-container dashboard-head-row">
          <div>
            <span>Excelcare Admin</span>
            <h1>Appointment Leads Dashboard</h1>
            <p>
              Track website appointment requests from Supabase, update lead
              status, add notes and export reports.
            </p>

            <div className="realtime-pill">
              <span
                className={`realtime-dot ${
                  realtimeStatus === "Live" ? "active" : "inactive"
                }`}
              />
              Realtime: {realtimeStatus}
            </div>
          </div>

          <div className="head-actions">
            <button
              onClick={() => loadLeads()}
              className="refresh-btn"
              type="button"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <button
              onClick={() => exportLeadsToCSV(filtered)}
              className="export-btn"
              type="button"
            >
              <Download size={17} />
              Export CSV
            </button>
          </div>
        </div>
      </section>

      <section className="dashboard-container dashboard-body">
        {dashboardError && (
          <div className="dashboard-error" role="alert">
            {dashboardError}
          </div>
        )}

        <div className="stats-grid">
          {stats.map((item) => (
            <div className="stat-card" key={item.label}>
              <strong>{loading ? "..." : item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="filters-card">
          <label className="search-box">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, doctor, source, lead id"
            />
          </label>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            {LEAD_STATUSES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            value={speciality}
            onChange={(e) => setSpeciality(e.target.value)}
          >
            <option>All</option>
            {SPECIALITIES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="table-card">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Lead</th>
                  <th>Patient</th>
                  <th>Speciality</th>
                  <th>Preferred Slot</th>
                  <th>Status</th>
                  <th>Notes</th>
                  <th>User Source</th>
                  <th>UTM Source</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="9" className="empty-row">
                      Loading leads from Supabase...
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="empty-row">
                      No leads found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((lead) => (
                    <tr key={lead.id}>
                      <td>
                        <strong>{lead.id}</strong>
                        <span>{formatDate(lead.createdAt)}</span>
                      </td>

                      <td>
                        <strong>{lead.patientName}</strong>
                        <span>{lead.phone}</span>
                        {lead.email && <span>{lead.email}</span>}
                      </td>

                      <td>
                        <strong>{lead.speciality}</strong>
                        <span>{lead.doctor || "To be assigned"}</span>
                      </td>

                      <td>
                        <strong>{lead.preferredDate}</strong>
                        <span>{lead.preferredTime}</span>
                      </td>

                      <td>
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleStatus(lead.id, e.target.value)
                          }
                        >
                          {LEAD_STATUSES.map((item) => (
                            <option key={item}>{item}</option>
                          ))}
                        </select>
                      </td>

                      <td>
                        <textarea
                          value={lead.notes || ""}
                          onChange={(e) => handleNotes(lead.id, e.target.value)}
                          placeholder="Add FO notes"
                          rows={2}
                        />
                      </td>

                      <td>
                        <strong>{getUserSourceDisplay(lead)}</strong>

                        {lead.referralName && (
                          <span>Referrer: {lead.referralName}</span>
                        )}

                        {lead.otherSource && (
                          <span>Other: {lead.otherSource}</span>
                        )}

                        {!lead.leadSource && (
                          <small className="source-muted">
                            Old lead / not captured
                          </small>
                        )}
                      </td>

                      <td>
                        <strong>{lead.utmSource || "Website Direct"}</strong>

                        {lead.utmMedium && (
                          <span>Medium: {lead.utmMedium}</span>
                        )}

                        {lead.utmCampaign && (
                          <span>Campaign: {lead.utmCampaign}</span>
                        )}

                        {lead.utmTerm && <span>Term: {lead.utmTerm}</span>}

                        {lead.utmContent && (
                          <span>Content: {lead.utmContent}</span>
                        )}

                        {lead.sourcePage && <span>Page: {lead.sourcePage}</span>}
                      </td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(lead.id)}
                          aria-label="Delete lead"
                          type="button"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <style>{`
        .lead-dashboard {
          min-height: 100vh;
          background: #f7fbfb;
          color: ${C.text};
          font-family: "DM Sans", system-ui, sans-serif;
          overflow-x: hidden;
        }

        .dashboard-container {
          width: min(1240px, calc(100% - 40px));
          margin: 0 auto;
        }

        .dashboard-head {
          padding: 58px 0 38px;
          background: linear-gradient(135deg, ${C.tealDark}, ${C.teal});
          color: #fff;
        }

        .dashboard-head-row {
          display: flex;
          justify-content: space-between;
          gap: 24px;
          align-items: flex-end;
        }

        .dashboard-head span {
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        .dashboard-head h1 {
          margin: 10px 0 8px;
          font-family: "DM Serif Display", Georgia, serif;
          font-size: clamp(32px, 4vw, 56px);
          line-height: 1.05;
          font-weight: 400;
        }

        .dashboard-head p {
          margin: 0;
          color: rgba(255,255,255,.82);
          line-height: 1.7;
        }

        .realtime-pill {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 16px;
          padding: 8px 12px;
          border-radius: 999px;
          background: rgba(255,255,255,.12);
          color: #ffffff;
          border: 1px solid rgba(255,255,255,.18);
          font-size: 12px;
          font-weight: 900;
        }

        .realtime-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: ${C.amber};
        }

        .realtime-dot.active {
          background: #32d583;
          box-shadow: 0 0 0 5px rgba(50,213,131,.16);
        }

        .realtime-dot.inactive {
          background: ${C.amber};
        }

        .head-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .export-btn,
        .refresh-btn {
          min-height: 46px;
          padding: 0 20px;
          border: 0;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          font-weight: 900;
          cursor: pointer;
          white-space: nowrap;
        }

        .export-btn {
          background: #fff;
          color: ${C.teal};
        }

        .refresh-btn {
          background: ${C.amber};
          color: #fff;
        }

        .dashboard-body {
          padding: 30px 0 70px;
        }

        .dashboard-error {
          margin-bottom: 18px;
          padding: 14px 16px;
          border-radius: 16px;
          background: #fff5f5;
          border: 1px solid rgba(224,82,82,.22);
          color: ${C.red};
          font-size: 13px;
          font-weight: 800;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 18px;
        }

        .stat-card {
          padding: 22px;
          border-radius: 22px;
          background: #fff;
          border: 1px solid ${C.border};
          box-shadow: 0 18px 42px rgba(1,50,56,.07);
        }

        .stat-card strong {
          display: block;
          color: ${C.teal};
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 36px;
          font-weight: 400;
        }

        .stat-card span {
          display: block;
          margin-top: 5px;
          color: ${C.muted};
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .filters-card {
          display: grid;
          grid-template-columns: 1.4fr .7fr .9fr .7fr;
          gap: 12px;
          padding: 16px;
          border-radius: 22px;
          background: #fff;
          border: 1px solid ${C.border};
          box-shadow: 0 18px 42px rgba(1,50,56,.07);
          margin-bottom: 18px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 14px;
          border-radius: 14px;
          border: 1px solid ${C.border};
          color: ${C.teal};
        }

        .search-box input,
        .filters-card select,
        .filters-card > input {
          width: 100%;
          min-height: 46px;
          border: 1px solid ${C.border};
          border-radius: 14px;
          background: #fff;
          color: ${C.text};
          font: inherit;
          font-size: 13px;
          font-weight: 700;
          padding: 0 13px;
          outline: none;
        }

        .search-box input {
          border: 0;
          padding: 0;
          min-height: 44px;
        }

        .table-card {
          border-radius: 24px;
          background: #fff;
          border: 1px solid ${C.border};
          box-shadow: 0 18px 42px rgba(1,50,56,.07);
          overflow: hidden;
        }

        .table-scroll {
          width: 100%;
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          min-width: 1280px;
        }

        th {
          padding: 15px 16px;
          background: ${C.tealSoft};
          color: ${C.teal};
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .09em;
          text-transform: uppercase;
          text-align: left;
        }

        td {
          padding: 16px;
          border-top: 1px solid ${C.border};
          vertical-align: top;
        }

        td strong {
          display: block;
          color: ${C.tealDark};
          font-size: 13px;
          line-height: 1.35;
        }

        td span {
          display: block;
          margin-top: 5px;
          color: ${C.muted};
          font-size: 12px;
          line-height: 1.4;
        }

        .source-muted {
          display: block;
          margin-top: 5px;
          color: ${C.muted};
          font-size: 11px;
          line-height: 1.4;
          font-weight: 700;
        }

        td select,
        td textarea {
          width: 100%;
          border: 1px solid ${C.border};
          border-radius: 12px;
          padding: 10px;
          color: ${C.text};
          font: inherit;
          font-size: 12px;
          font-weight: 700;
          outline: none;
        }

        .delete-btn {
          width: 38px;
          height: 38px;
          border: 0;
          border-radius: 12px;
          background: #fff5f5;
          color: ${C.red};
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .empty-row {
          text-align: center;
          color: ${C.muted};
          font-weight: 800;
          padding: 32px;
        }

        @media (max-width: 900px) {
          .dashboard-head-row {
            flex-direction: column;
            align-items: flex-start;
          }

          .head-actions {
            width: 100%;
            justify-content: flex-start;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .filters-card {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 560px) {
          .dashboard-container {
            width: min(100% - 24px, 1240px);
          }

          .dashboard-head {
            padding: 42px 0 28px;
          }

          .stats-grid,
          .filters-card {
            grid-template-columns: 1fr;
          }

          .export-btn,
          .refresh-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </main>
  );
  
}