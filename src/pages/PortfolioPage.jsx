import SectionTitle from "../components/assets/SectionTitle"
import Portfolio from "../components/portfolio.jsx/Portfolio";
import { useI18n } from "../i18n/LanguageProvider";
import SEOHelmetAsync from "../styles/SEOHelmetAsync";

function PortfolioPage() {
    const { t } = useI18n();
    return (
        <section>
            <SEOHelmetAsync
                title={t.sections.portfolioTitle}
                desc={t.sections.portfolioSubtitle}
                url={location.href}
            />
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '86vh' }}>
                <SectionTitle
                    label={t.sections.portfolioLabel}
                    title={t.sections.portfolioTitle}
                    subtitle={t.sections.portfolioSubtitle}
                />
            </div>
            <Portfolio />
        </section>
    )
}

export default PortfolioPage