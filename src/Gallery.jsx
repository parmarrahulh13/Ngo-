import { useState } from "react";
import awe1 from "./assets/Gallery/awe (1).jpeg";
import awe2 from "./assets/Gallery/awe (2).jpeg";
import awe3 from "./assets/Gallery/awe (3).jpeg";

import news1 from "./assets/Gallery/news1.jpeg";
import news2 from "./assets/Gallery/news3.jpeg";
import news3 from "./assets/Gallery/news4.jpeg";

import sos from "./assets/Gallery/sos.png";
import sos2 from "./assets/Gallery/sos2.png";

import eve2 from "./assets/Gallery/eve1.jpeg";
import eve3 from "./assets/Gallery/eve2.jpeg";
import eve1 from "./assets/Gallery/eve.jpeg";
import eve from "./assets/Gallery/eve3.jpeg";

import ani1 from "./assets/Gallery/ani1 (1).png";
import ani2 from "./assets/Gallery/ani1 (2).png";

import "./Gallery.css";
import { useLanguage } from "./LanguageContext";

const galleryItems = [
  {
    id: 1,
    category: "animal",
    title: "Cow Care & Protection",
    image: ani1,
  },
  {
    id: 2,
    category: "social",
    title: "Community Social Work",
    image: sos,
  },
  {
    id: 3,
    category: "awareness",
    title: "Plastic Awareness Campaign",
    image: awe1,
  },
  {
    id: 4,
    category: "newspaper",
    title: "Newspaper Coverage",
    image: news1,
  },
  {
    id: 5,
    category: "events",
    title: "Awareness Function",
    image: eve1,
  },
  {
    id: 6,
    category: "animal",
    title: "Animal Welfare Activities",
    image: ani2,
  },
  {
    id: 7,
    category: "social",
    title: "Helping Our Community",
    image: sos2,
  },
  {
    id: 8,
    category: "awareness",
    title: "Spreading Awareness",
    image: awe2,
  },
  {
    id: 9,
    category: "newspaper",
    title: "Newspaper Coverage",
    image: news2,
  },
  {
    id: 10,
    category: "awareness",
    title: "Spreading Awareness",
    image: awe3,
  },
  {
    id: 11,
    category: "events",
    title: "Awareness Function",
    image: eve,
  },
  {
    id: 12,
    category: "newspaper",
    title: "Newspaper Coverage",
    image: news3,
  },
  {
    id: 13,
    category: "events",
    title: "Awareness Function",
    image: eve2,
  },
  {
    id: 14,
    category: "events",
    title: "Awareness Function",
    image: eve3,
  },
];

const categories = [
  { label: "allActivities", value: "all" },
  { label: "animalCare", value: "animal" },
  { label: "socialWork", value: "social" },
  { label: "awarenessPrograms", value: "awareness" },
  { label: "newspaperMedia", value: "newspaper" },
  { label: "eventsFunctions", value: "events" },
];

function Gallery() {
  const { t } = useLanguage();

  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section className="gallery-section" id="gallery">

      {/* HEADING */}
      <div className="gallery-heading">
        <span className="gallery-subtitle">
          {t("gallerySubtitle")}
        </span>

        <h2>
          {t("galleryTitle")}
          <span> {t("galleryTitleHighlight")}</span>
        </h2>

        <p>{t("galleryDescription")}</p>
      </div>


      {/* FILTER BUTTONS */}
      <div className="gallery-filters">
        {categories.map((category) => (
          <button
            key={category.value}
            className={
              activeCategory === category.value ? "active" : ""
            }
            onClick={() => setActiveCategory(category.value)}
          >
            {t(category.label)}
          </button>
        ))}
      </div>


      {/* GALLERY GRID */}
      <div className="gallery-grid">

        {filteredItems.map((item) => (

          <div
            className="gallery-card"
            key={item.id}
            onClick={() => setSelectedImage(item)}
          >
            <img
              src={item.image}
              alt={t(item.title)}
            />

            <div className="gallery-overlay">
              <span>{t("viewImage")} ↗</span>
              <h3>{t(item.title)}</h3>
            </div>

          </div>

        ))}

      </div>


      {/* EMPTY MESSAGE */}
      {filteredItems.length === 0 && (
        <p className="gallery-empty">
          {t("galleryEmpty")}
        </p>
      )}


      {/* IMAGE LIGHTBOX */}
      {selectedImage && (

        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >

          <button
            className="gallery-close"
            onClick={() => setSelectedImage(null)}
            aria-label={t("closeImage")}
          >
            ×
          </button>

          <img
            src={selectedImage.image}
            alt={t(selectedImage.title)}
            onClick={(e) => e.stopPropagation()}
          />

          <h3>{t(selectedImage.title)}</h3>

        </div>

      )}

    </section>
  );
}

export default Gallery;