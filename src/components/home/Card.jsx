import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DefaultImage from "../other/DefaultImage";
import { useProjectClickTracker } from "../other/useProjectClickTracker";

export function Card({ slug, card: cardProp, project, tint = 0 }) {
  const { track } = useProjectClickTracker();
  const [card, setCard] = useState(cardProp || project || null);

  const cloudinaryImage = (url, width) =>
    url?.includes("/upload/")
      ? url.replace("/upload/", `/upload/q_auto,f_auto,w_${width}/`)
      : url;

  const API = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

  useEffect(() => {
    // Already have the project: no need to load it again
    if (cardProp || project) return;
    fetch(`${import.meta.env.VITE_API_URL}/projects/${slug}`)
      .then((res) => res.json())
      .then((data) => setCard(data))
      .catch((err) => console.error("❌ Failed to fetch card:", err));
  }, [slug, cardProp, project]);

  if (!card) return null;

  function handleClick() {
    track(card.slug, { title: card.title, subtitle: card.subtitle });
  }

  return (
    <Link
      to={`/project/${card.slug}`}
      onClick={handleClick}
      className="cursor-pointer"
    >
      <div className="group flex flex-col h-full bg-white p-4 rounded-sm shadow-soft transition-all duration-500 ease-out hover:shadow-[0_18px_40px_rgba(12,0,147,0.10)] hover:-translate-y-1.5">
        <div className={`card-stage card-stage-${tint % 3} overflow-hidden rounded-sm`}>
          <img
            src={cloudinaryImage(card.cardImage, 800) || DefaultImage}
            srcSet={`
              ${cloudinaryImage(card.cardImage, 400)} 400w,
              ${cloudinaryImage(card.cardImage, 800)} 800w,
              ${cloudinaryImage(card.cardImage, 1200)} 1200w
            `}
            sizes="(max-width: 640px) 400px, (max-width: 1024px) 800px, 1200px"
            alt={card.cardTitle}
            loading="lazy"
            className="relative w-full aspect-[4/3] h-full transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-1"
          />
        </div>
        <div className="mt-3">
          <h3 className="text-h3">{card.cardTitle}</h3>
          <p className="subparagraph">{card.cardSubtitle}</p>
          {card.tech && (
            <div className="flex flex-wrap gap-1 pt-3">
              {card.tech.map((item, i) => (
                <span key={i} className="tag pr-4 blue">
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
