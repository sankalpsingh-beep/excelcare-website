import { useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, Clock, Phone, UserRound } from "lucide-react";
import ContactFooter from "../../components/home/ContactFooter";
import {
  addLead,
  DOCTORS_BY_SPECIALITY,
  getTomorrowDate,
  SPECIALITIES,
} from "../utils/leadStorage";

const C = {
  teal: "#066068",
  tealDark: "#03383d",
  tealSoft: "#e8f5f3",
  amber: "#d7b56d",
  red: "#e05252",
  white: "#ffffff",
  text: "#1a1a1a",
  muted: "#4a6b67",
  border: "rgba(6,96,104,0.16)",
};

const emptyForm = {
  patientName: "",
  phone: "",
  email: "",
  speciality: "",
  doctor: "",
  preferredDate: getTomorrowDate(),
  preferredTime: "10:00 AM - 12:00 PM",
  message: "",
};

export default function BookAppointment() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submittedLead, setSubmittedLead] = useState(null);

  const doctors = useMemo(() => {
    return DOCTORS_BY_SPECIALITY[form.speciality] || ["To be assigned by front office"];
  }, [form.speciality]);

  const update = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "speciality") next.doctor = DOCTORS_BY_SPECIALITY[value]?.[0] || "To be assigned by front office";
      return next;
    });
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.patientName.trim()) nextErrors.patientName = "Please enter patient name";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) nextErrors.phone = "Enter a valid 10-digit mobile number";
    if (!form.speciality) nextErrors.speciality = "Please select a speciality";
    if (!form.preferredDate) nextErrors.preferredDate = "Please select preferred date";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const lead = addLead({
      ...form,
      patientName: form.patientName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });

    setSubmittedLead(lead);
    setForm(emptyForm);
  };

  return (
    <>
      <main className="booking-page">
        <section className="booking-hero">
          <div className="booking-container booking-hero-grid">
            <div className="booking-copy">
              <span className="booking-eyebrow">Excelcare Hospital · Appointment</span>
              <h1>          Request for an Appointment
 with Excelcare specialists.</h1>
              <p>
                Share your details and preferred consultation time. Our front-office team will call back to confirm doctor availability and appointment slot.
              </p>
              <div className="booking-trust-row">
                <span><CheckCircle2 size={16} /> NABH Accredited</span>
                <span><Phone size={16} /> 080 4905 8888</span>
                <span><Clock size={16} /> 24/7 Emergency</span>
              </div>
            </div>

            <form className="booking-card" onSubmit={handleSubmit} noValidate>
              {submittedLead && (
                <div className="booking-success">
                  <strong>Appointment request received.</strong>
                  <span>Lead ID: {submittedLead.id}. Our team will contact the patient shortly.</span>
                </div>
              )}

              <div className="booking-card-head">
                <UserRound size={22} />
                <div>
                  <strong>Patient Details</strong>
                  <span>Fields marked important are required.</span>
                </div>
              </div>

              <div className="booking-form-grid">
                <label>
                  Patient Name
                  <input value={form.patientName} onChange={(e) => update("patientName", e.target.value)} placeholder="Enter patient name" />
                  {errors.patientName && <small>{errors.patientName}</small>}
                </label>

                <label>
                  Mobile Number
                  <input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="10-digit mobile number" inputMode="numeric" maxLength={10} />
                  {errors.phone && <small>{errors.phone}</small>}
                </label>

                <label>
                  Email Optional
                  <input value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="patient@email.com" type="email" />
                </label>

                <label>
                  Speciality
                  <select value={form.speciality} onChange={(e) => update("speciality", e.target.value)}>
                    <option value="">Select speciality</option>
                    {SPECIALITIES.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                  {errors.speciality && <small>{errors.speciality}</small>}
                </label>

                <label>
                  Doctor Preference
                  <select value={form.doctor} onChange={(e) => update("doctor", e.target.value)} disabled={!form.speciality}>
                    {!form.speciality && <option value="">Select speciality first</option>}
                    {form.speciality && doctors.map((doctor) => <option key={doctor} value={doctor}>{doctor}</option>)}
                  </select>
                </label>

                <label>
                  Preferred Date
                  <input value={form.preferredDate} onChange={(e) => update("preferredDate", e.target.value)} type="date" min={getTomorrowDate()} />
                  {errors.preferredDate && <small>{errors.preferredDate}</small>}
                </label>

                <label>
                  Preferred Time
                  <select value={form.preferredTime} onChange={(e) => update("preferredTime", e.target.value)}>
                    <option>10:00 AM - 12:00 PM</option>
                    <option>12:00 PM - 02:00 PM</option>
                    <option>02:00 PM - 04:00 PM</option>
                    <option>04:00 PM - 06:00 PM</option>
                    <option>Emergency / Earliest Available</option>
                  </select>
                </label>

                <label className="booking-full">
                  Concern / Message Optional
                  <textarea value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Briefly mention symptoms or appointment requirement" rows={4} />
                </label>
              </div>

              <button className="booking-submit" type="submit">
                Submit Appointment Request <CalendarDays size={18} />
              </button>

              <p className="booking-note">For emergencies, visit the nearest emergency department or call local emergency services.</p>
            </form>
          </div>
        </section>
      </main>

      <style>{`
        .booking-page { font-family: "DM Sans", system-ui, sans-serif; background: #f7fbfb; color: ${C.text}; overflow-x: hidden; }
        .booking-container { width: min(1180px, calc(100% - 40px)); margin: 0 auto; }
        .booking-hero { min-height: calc(100svh - 90px); padding: 82px 0; background: radial-gradient(circle at 82% 18%, rgba(255,255,255,.18), transparent 30%), linear-gradient(135deg, ${C.tealDark}, ${C.teal}); }
        .booking-hero-grid { display: grid; grid-template-columns: .88fr 1.12fr; gap: 48px; align-items: center; }
        .booking-eyebrow { display: inline-flex; margin-bottom: 18px; color: #fff; font-size: 11px; font-weight: 900; letter-spacing: .13em; text-transform: uppercase; }
        .booking-copy h1 { margin: 0; color: #fff; font-family: "DM Serif Display", Georgia, serif; font-size: clamp(38px, 5vw, 68px); line-height: 1.02; font-weight: 400; letter-spacing: -.035em; }
        .booking-copy p { margin: 22px 0 0; max-width: 560px; color: rgba(255,255,255,.86); font-size: 16px; line-height: 1.85; }
        .booking-trust-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 30px; }
        .booking-trust-row span { display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 999px; background: rgba(255,255,255,.12); color: #fff; border: 1px solid rgba(255,255,255,.2); font-size: 12px; font-weight: 800; }
        .booking-card { padding: 30px; border-radius: 32px; background: rgba(255,255,255,.97); box-shadow: 0 36px 96px rgba(1,50,56,.24); border: 1px solid rgba(255,255,255,.38); }
        .booking-card-head { display: flex; gap: 12px; align-items: center; margin-bottom: 22px; color: ${C.teal}; }
        .booking-card-head strong { display: block; font-size: 20px; }
        .booking-card-head span { display: block; margin-top: 3px; color: ${C.muted}; font-size: 12px; font-weight: 700; }
        .booking-success { margin-bottom: 20px; padding: 14px 16px; border-radius: 18px; background: ${C.tealSoft}; border: 1px solid ${C.border}; color: ${C.teal}; }
        .booking-success strong, .booking-success span { display: block; }
        .booking-success span { margin-top: 4px; font-size: 12px; font-weight: 700; }
        .booking-form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        .booking-card label { display: grid; gap: 7px; color: ${C.tealDark}; font-size: 12px; font-weight: 900; }
        .booking-card input, .booking-card select, .booking-card textarea { width: 100%; border: 1px solid ${C.border}; border-radius: 14px; background: #fff; color: ${C.text}; font: inherit; font-size: 14px; font-weight: 600; outline: none; padding: 13px 14px; transition: border-color .2s ease, box-shadow .2s ease; }
        .booking-card input:focus, .booking-card select:focus, .booking-card textarea:focus { border-color: ${C.teal}; box-shadow: 0 0 0 4px rgba(6,96,104,.08); }
        .booking-card small { color: ${C.red}; font-size: 11px; font-weight: 800; }
        .booking-full { grid-column: 1 / -1; }
        .booking-submit { width: 100%; min-height: 54px; margin-top: 20px; border: 0; border-radius: 999px; background: ${C.teal}; color: #fff; display: inline-flex; align-items: center; justify-content: center; gap: 9px; font-size: 14px; font-weight: 900; cursor: pointer; box-shadow: 0 18px 42px rgba(6,96,104,.22); }
        .booking-note { margin: 14px 0 0; text-align: center; color: ${C.muted}; font-size: 12px; font-weight: 700; }
        .booking-note a { color: ${C.red}; font-weight: 900; text-decoration: none; }
        @media (max-width: 980px) { .booking-hero-grid { grid-template-columns: 1fr; } }
        @media (max-width: 620px) { .booking-container { width: min(100% - 24px, 1180px); } .booking-hero { padding: 44px 0 62px; } .booking-copy h1 { font-size: 34px; } .booking-copy p { font-size: 14px; line-height: 1.7; } .booking-card { padding: 20px; border-radius: 24px; } .booking-form-grid { grid-template-columns: 1fr; } .booking-trust-row span { width: 100%; justify-content: center; } }
      `}</style>

      <ContactFooter />
    </>
  );
}

