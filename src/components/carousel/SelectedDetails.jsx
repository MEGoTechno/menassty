import { useI18n } from "../../i18n/LanguageProvider";
import "./SelectedDetails.css";

export default function SelectedDetails({ slide, onClose }) {
    const { t } = useI18n();
    if (!slide) return null;

    return (
        <div className="project-details-overlay" onClick={onClose}>
            <div
                className="project-details"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="project-details__close"
                    onClick={onClose}
                    aria-label={t.carousel.close}
                >
                    &times;
                </button>

                {slide.image && (
                    <img
                        src={slide.image}
                        alt={slide.imageAlt || slide.title}
                    />
                )}

                <span>{slide.tag}</span>

                <h2>{slide.title}</h2>

                <h3>{slide.details?.subtitle}</h3>

                <p>{slide.details?.description}</p>

                {slide.details?.features && (
                    <ul>
                        {slide.details.features.map((feature, i) => (
                            <li key={i}>{feature}</li>
                        ))}
                    </ul>
                )}

                {slide.details?.link && (
                    <a
                        href={slide.details.link}
                        target="_blank"
                        rel="noreferrer"
                    >
                        {t.carousel.visitProject}
                    </a>
                )}
            </div>
        </div>
    );
}
