import "./About.css";
import { useLanguage } from "./LanguageContext";

function About() {
  const { t } = useLanguage();

  return (
    <section className="about-section" id="about">

      <div className="about-container">
        

        {/* FOUNDER IMAGE */}
        <div className="about-image">
          <img
            src="/assets/founder.jpg"
            alt="Natu Parmar - Founder and Director"
          />
        </div>

        {/* FOUNDER DETAILS */}
        <div className="about-content">

          <span className="about-tag">
            {t("founderTag")}
          </span>

          <h2>{t("founderHeading")}</h2>

          <h3>Natu Parmar</h3>

          <p>
            {t("founderDescription")}
          </p>

          <div className="about-founder-role">
            <strong>{t("founderRole")}</strong>
            <span>{t("trustName")}</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;