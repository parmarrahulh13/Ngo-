import "./Home.css";

import heroImage from "./assets/heroimg.png";
import plasticImage from "./assets/plastic.jpg";
import steelcow from "./assets/steelcow.png";
import news from "./assets/news.jpeg";

import { useLanguage } from "./LanguageContext.jsx";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faShieldHeart,
  faBullhorn,
  faLeaf,
  faUsers,
  faArrowRight,
  faHeart,
  faNewspaper
} from "@fortawesome/free-solid-svg-icons";

export default function Home() {

  const { t } = useLanguage();

  return (
    <div className="home">

      {/* HERO SECTION */}
      <section
        className="hero-section"
        id="home"
        style={{ backgroundImage: `url(${heroImage})` }}
      >

        <div className="hero-content">

          <h1>
            {t("heroTitle")}
            <br />
            {t("heroTitle2")} <span>{t("difference")}</span>
          </h1>

          <p>
            {t("heroDescription")}
          </p>

          <div className="hero-buttons">

            <a href="#support" className="hero-btn primary-btn">
              {t("supportMission")}
            </a>

            <a href="#about" className="hero-btn secondary-btn">
              {t("learnStory")}
            </a>

          </div>

        </div>

      </section>


      {/* MISSION HIGHLIGHTS */}
      <section className="mission-highlights">

        <div className="highlight">

          <span>
            <FontAwesomeIcon icon={faShieldHeart} />
          </span>

          <div>
            <h3>{t("rescueCare")}</h3>
            <p>{t("injuredCows")}</p>
          </div>

        </div>


        <div className="highlight">

          <span>
            <FontAwesomeIcon icon={faBullhorn} />
          </span>

          <div>
            <h3>{t("createAwareness")}</h3>
            <p>{t("plasticPollution")}</p>
          </div>

        </div>


        <div className="highlight">

          <span>
            <FontAwesomeIcon icon={faLeaf} />
          </span>

          <div>
            <h3>{t("buildCleaner")}</h3>
            <p>{t("kinderIndia")}</p>
          </div>

        </div>


        <div className="highlight">

          <span>
            <FontAwesomeIcon icon={faUsers} />
          </span>

          <div>
            <h3>{t("joinUs")}</h3>
            <p>{t("nobleCause")}</p>
          </div>

        </div>

      </section>


      {/* PLASTIC DANGER SECTION */}
      <section className="plastic-section" id="awareness">

        <div className="plastic-content">

          <span className="section-tag">

            <FontAwesomeIcon icon={faLeaf} />

            {t("hiddenDanger")}

          </span>


          <h2>

            {t("plasticNotFood")} <span>{t("notFood")}</span>

            <br />

            {t("saveLives")}

          </h2>


          <p>
            {t("plasticDescription")}
          </p>


          <div className="danger-points">

            <div>
              <FontAwesomeIcon icon={faShieldHeart} />
              <span>{t("protectAnimals")}</span>
            </div>


            <div>
              <FontAwesomeIcon icon={faLeaf} />
              <span>{t("keepClean")}</span>
            </div>


            <div>
              <FontAwesomeIcon icon={faBullhorn} />
              <span>{t("spreadAwareness")}</span>
            </div>

          </div>


          <a href="/awareness" className="section-btn">

            {t("understandDanger")}

            <FontAwesomeIcon icon={faArrowRight} />

          </a>

        </div>


        <div className="plastic-image-wrapper">

          <div className="plastic-image">

            <img
              src={plasticImage}
              alt={t("plasticImageAlt")}
            />

            <div className="plastic-label">

              <FontAwesomeIcon icon={faHeart} />

              <span>{t("sayNoPlastic")}</span>

            </div>

          </div>


          <div className="image-caption">

            <FontAwesomeIcon icon={faLeaf} />

            <p>{t("smallActions")}</p>

          </div>

        </div>

      </section>


      {/* STEEL COW DEMONSTRATION */}
      <section className="demonstration-section">

        <div className="demo-image">

          <img
            src={steelcow}
            alt={t("steelCowImageAlt")}
          />

          <span className="demo-image-tag">

            <FontAwesomeIcon icon={faBullhorn} />

            {t("awarenessInitiative")}

          </span>

        </div>


        <div className="demo-content">

          <span className="section-tag">
            {t("uniqueInitiative")}
          </span>


          <h2>

            {t("silentDemo")}

            <span>{t("powerfulMessage")}</span>

          </h2>


          <p>
            {t("demoDescription")}
          </p>


          <div className="demo-highlight">

            <FontAwesomeIcon icon={faShieldHeart} />

            <div>

              <h3>{t("realityDanger")}</h3>

              <p>
                {t("demoSubtext")}
              </p>

            </div>

          </div>


          <a href="/awareness" className="section-btn">

            {t("exploreAwareness")}

            <FontAwesomeIcon icon={faArrowRight} />

          </a>

        </div>

      </section>


      {/* MEDIA SECTION */}
      <section className="media-section" id="media">

        <div className="media-content">

          <span className="section-tag">

            <FontAwesomeIcon icon={faNewspaper} />

            {t("mediaRecognition")}

          </span>


          <h2>

            {t("ourMission")}

            <span>{t("theirHeadlines")}</span>

          </h2>


          <p>
            {t("mediaDescription")}
          </p>


          <a href="/media" className="section-btn">

            {t("exploreMedia")}

            <FontAwesomeIcon icon={faArrowRight} />

          </a>

        </div>


        <div className="media-image">

          <img
            src={news}
            alt={t("newsImageAlt")}
          />

          <div className="media-image-caption">

            <FontAwesomeIcon icon={faNewspaper} />

            {t("workInNews")}

          </div>

        </div>

      </section>


      
    </div>
  );
}