import SectionTitle from "../components/assets/SectionTitle"
import Timeline from "../components/assets/Timeline";
import { useI18n } from "../i18n/LanguageProvider";

function Value() {
    const { t } = useI18n();
    return (
        <section className="dots-bg">
            <div style={{ minHeight: '86vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <SectionTitle isFullHeight={true}
                    label={t.sections.valueLabel}
                    title={t.sections.valueTitle}
                    subtitle={t.sections.valueSubtitle}
                />
            </div>
            <Timeline />
        </section>
    )
}

export default Value