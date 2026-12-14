import SectionTitle from "../components/assets/SectionTitle"
import Banner from "../components/banner/Banner";
import Carousel from "../components/carousel/Carousel";
import { useI18n } from "../i18n/LanguageProvider";
import SEOHelmetAsync from "../styles/SEOHelmetAsync";

function Services() {
    const { t } = useI18n();
    return (
        <section>
            <SEOHelmetAsync
                title={t.sections.servicesTitle}
                desc={t.sections.servicesSubtitle}
                url={location.href}
            />
            <Banner>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <SectionTitle isLight
                        label={t.sections.servicesLabel}
                        title={t.sections.servicesTitle}
                        subtitle={t.sections.servicesSubtitle}
                    />
                </div>
            </Banner>
            <Carousel />
        </section>
    )
}

export default Services