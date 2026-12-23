import "./Donate.css";
import qrCode from "./assets/Gallery/donation-qr.jpeg";
import { useLanguage } from "./LanguageContext";

function Donate() {
  const { t } = useLanguage();

  return (
    <div className="donate-page">

      {/* HERO SECTION */}
      <section className="donate-hero" >
        <span>{t("donateHeroTag")}</span>

        <h1>
          {t("donateHeroTitle")}
          <br />
          <span>{t("donateHeroHighlight")}</span>
        </h1>

        <p>{t("donateHeroDescription")}</p>
      </section>

      {/* DONATION SECTION */}
      <section className="donate-main" id="donate">

        <div className="donate-content">

          <div className="donate-info">
            <span className="donate-label">
              {t("donateLabel")}
            </span>

            <h2>{t("donateHeading")}</h2>

            <p>{t("donateDescription")}</p>

            <div className="donate-benefits">

              <div>
                <span>🐄</span>
                <p>{t("animalProtection")}</p>
              </div>

              <div>
                <span>❤️</span>
                <p>{t("medicalSupport")}</p>
              </div>

              <div>
                <span>🤝</span>
                <p>{t("socialWelfare")}</p>
              </div>

              <div>
                <span>🌱</span>
                <p>{t("communityDevelopment")}</p>
              </div>

            </div>
          </div>

          {/* QR CODE CARD */}
          <div className="donate-qr-card">

            <span className="qr-tag">
              {t("scanDonate")}
            </span>

            <h2>{t("makeContribution")}</h2>

            <p>{t("scanDescription")}</p>

            <div className="qr-image-box">
              <img
                src={qrCode}
                alt="Official NGO donation UPI QR code"
              />
            </div>

            <h3>{t("scanToPay")}</h3>

            <p className="qr-apps">
              {t("upiApps")}
            </p>

            <div className="qr-security">
              {t("securePayment")}
            </div>

            <p className="qr-thankyou">
              {t("donateThankyou")}
            </p>

          </div>

        </div>

      </section>

      {/* DONATION IMPACT */}
      <section className="donate-impact">

        <span>{t("donateImpactTag")}</span>

        <h2>{t("donateImpactHeading")}</h2>

        <p>{t("donateImpactDescription")}</p>

      </section>

    </div>
  );
}

export default Donate;
