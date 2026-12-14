import useLiveData from "../hooks/useLiveData";
import Hero from "../components/Hero/Hero"
import Laptop from "../components/Laptop/Laptop"
import Portfolio from "../components/portfolio.jsx/Portfolio";
import Banner from "../components/banner/Banner";
import Timeline from "../components/assets/Timeline";
import SectionTitle from "../components/assets/SectionTitle";
import { useI18n } from "../i18n/LanguageProvider";

function HomePage() {
    const live = useLiveData();
    const { t } = useI18n();
    return (
        <section>
            <div className="dots-bg dots-bg--animated">
                <main className="hero">
                    {/* <div className="blob" /> */}
                    <Hero online={live.online} />
                    <Laptop bars={live.bars} prog={live.prog} done={live.done} lc={live.lc} />
                </main>
            </div>
            <Banner >
            </Banner>
            <Portfolio />
            <Banner />
            <SectionTitle
                label={t.sections.valueLabel}
                title={t.sections.valueTitle}
                subtitle={t.sections.valueSubtitle}
            />
            <Timeline />
        </section>

    )
}

export default HomePage