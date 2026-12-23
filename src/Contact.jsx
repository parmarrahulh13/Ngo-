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