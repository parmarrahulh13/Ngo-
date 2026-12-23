import React, { useState } from "react";
import "./Contact.css";
import { useLanguage } from "./LanguageContext";

function Contact() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(t("formSuccess"));

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">

      {/* CONTACT INFORMATION */}
      <section className="contact-info-section" id="contact">

        <div className="contact-section-heading">
          <span className="contact-label">
            {t("contactInfo")}
          </span>

          <h2>{t("contactHeading")}</h2>

          <p>{t("contactIntro")}</p>
        </div>

        <div className="contact-info-grid">

          <div className="contact-info-card">
            <div className="contact-icon">✉</div>
            <h3>{t("emailUs")}</h3>
            <p>{t("emailDescription")}</p>

            <a href="mailto:info@yourngo.org">
              info@yourngo.org
            </a>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">☎</div>
            <h3>{t("callUs")}</h3>
            <p>{t("callDescription")}</p>

            <a href="tel:+910000000000">
              +91 00000 00000
            </a>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">⌖</div>
            <h3>{t("visitUs")}</h3>
            <p>{t("visitDescription")}</p>

            <span>{t("ngoAddress")}</span>
          </div>

        </div>
      </section>


      {/* CONTACT FORM */}
      <section className="contact-form-section" id="contact-form">

        <div className="contact-form-left">

          <span className="contact-label">
            {t("getInTouch")}
          </span>

          <h2>
            {t("yourVoice")}
            <br />
            <span>{t("mattersToUs")}</span>
          </h2>

          <p>{t("contactMessage")}</p>

          <div className="contact-note">
            <span>♥</span>
            {t("contactNote")}
          </div>

          <div className="contact-social">
            <span>{t("followJourney")}</span>

            <div>
              <a href="#instagram">Instagram ↗</a>
              <a href="#facebook">Facebook ↗</a>
            </div>
          </div>

        </div>


        <div className="contact-form-wrapper">

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">
                <label>{t("yourName")} *</label>

                <input
                  type="text"
                  name="name"
                  placeholder={t("namePlaceholder")}
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>{t("emailAddress")} *</label>

                <input
                  type="email"
                  name="email"
                  placeholder={t("emailPlaceholder")}
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>


            <div className="form-row">

              <div className="form-group">
                <label>{t("phoneNumber")}</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder={t("phonePlaceholder")}
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>{t("subject")} *</label>

                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">{t("selectEnquiry")}</option>
                  <option value="Animal Rescue">{t("animalRescue")}</option>
                  <option value="Volunteering">{t("volunteering")}</option>
                  <option value="Donation">{t("donation")}</option>
                  <option value="General Enquiry">{t("generalEnquiry")}</option>
                  <option value="Other">{t("other")}</option>
                </select>

              </div>

            </div>


            <div className="form-group">
              <label>{t("yourMessage")} *</label>

              <textarea
                name="message"
                rows="6"
                placeholder={t("messagePlaceholder")}
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>


            <button type="submit" className="contact-submit-btn">
              {t("sendMessage")} <span>↗</span>
            </button>

          </form>

        </div>

      </section>


      {/* MAP SECTION */}
      <section className="contact-map-section">

        <div className="contact-map-heading">
          <span className="contact-label">
            {t("findLocation")}
          </span>

          <h2>{t("comeSayHello")}</h2>

          <p>{t("welcomeMessage")}</p>
        </div>

        <div className="contact-map">
          <iframe
            title="NGO Location"
            src="https://www.google.com/maps?q=Gujarat,India&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </section>


     

    </div>
  );
}

export default Contact;