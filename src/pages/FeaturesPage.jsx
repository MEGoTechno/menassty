import AboutCards from "../components/advantages/About"
import SectionTitle from "../components/assets/SectionTitle";
import Banner from "../components/banner/Banner";
import { useI18n } from "../i18n/LanguageProvider";
import SEOHelmetAsync from "../styles/SEOHelmetAsync.jsx";
import Title from "./Title";

const platform = [
    {
        id: "payments",
        icon: "payment",
        title: "وسائل الدفع الأونلاين",
        text: <span> بنضفلك كل وسائل الدفع اللي بتسهل علي الطالب الاشتراك بسرعه و أمان - <span style={{ textDecoration: 'underline' }}>زي فودافون كاش, فوري باي, باي بال, فيزا</span>, ماستر كارد, و غيرها كتير. </span>,
    }, {
        id: "question",
        icon: "question",
        title: "نظام بنك أسئله متقدم لرفع الأسئله",
        text: <span>تقدر في ثانيه ترفع 1000 سؤال سواء من ملف أو صوره انت مصورها من الكتاب بدقه عاليه</span>
    }, {
        id: "architecture",
        icon: "layers",
        title: "الكورسات و الدروس",
        text: "- تقدر ترفع كورسات, فيديوهات علي يوتيوب أو cdn - ملفات - اسئله - لينكات ... \n - بتقدر تتابع طلابك وتشوف الطلاب المراكمين بكل سهوله",
    }, {
        id: "security",
        icon: "shield",
        title: "الأمان",
        text: "بيانات الطلاب و المعلمين و كل المعلومات علي المنصه مؤمنه  - كلمات السر بيتم تشيفرها بالكامل - بيتم تحديد عدد أجهزة لكل حساب - يتم إضافة أو إزالة أي طبقات أمان طبقًا لاحتياجاتك.",
    },
    {
        id: "performance",
        icon: "zap",
        title: "السرعة و الأداء",
        text: "مينفعش تفضل الأنيميشن و الأشكال الكتيره علي حساب السرعه و الأداء وده احنا بنهتم بيه",
    },

    {
        id: "code",
        icon: "code",
        title: "نظام الأكواد والكوبونات",
        text: <span>نظام أكواد و كوبونات لتسهيل إدارة الطلاب و تقديم العروض والخصومات</span>,
    },
    {
        id: "center",
        icon: "center",
        title: "نظام متكامل لإدارة الطلاب الأونلاين والسنتر",
        text: "تقدر تنظم المنصه بالكامل للطلاب السنتر او الأونلاين بطريقه منفصله وبكل اريحيه",
    },
    {
        id: "seo",
        icon: "search",
        title: "سهوله العثور علي المنصه",
        text: <span>المنصه بتدعم SEO و ده معناه ان الطلاب يقدروا يوصلوا للمنصه بسرعه من خلال محركات البحث زي جوجل و بينج و غيرها</span>,
    },
    {
        id: "roles",
        icon: "users",
        title: "المشرفين و الادمن",
        text: <span>تقدر تحدد مشرفين للمنصه لاداره الطلاب وتحدد كمان اي اللي يظهرلهم واي اللي ميظهرلهمش زي بيانات الطلاب</span>,
    },
    {
        id: "analytics",
        icon: "chart",
        title: "احصائيات مفصله",
        text: <span>تقدر في كل قسم او جدول تبحث عن أي حاجه بالوقت أو غيره - بيظهرلك احصائيات مفصله تساعدك تفهم أكتر</span>,
    },
    {
        id: "support",
        icon: "support",
        title: "الدعم الفني",
        text: <span>بيكون معاك دعم فني 24 ساعه يساعدك تفهم المنصه وازاي تستفاد من المنصه بأكبر نتيجه ومناسبه لطريقه شغلك - يعني ممكن  نضفلك اللي انت عاوزه</span>
    },
];

const desgins = [
    {
        id: "color",
        icon: "color",
        title: "الألوان و الهويه اللي تفكر طلابك",
        text: <span>لازم تحافظ علي ألوان و خطوط المميزه ليك بحيث تبني لنفسك نظام ميتنساش ودايما الناس تفتكره</span>,
    }, {
        id: "design",
        icon: "design",
        title: "ديزاينات عاليه الجوده",
        text: <span>ديزاينات احترافيه جدا ملائمه لنظامك وتخليك تظهر وسط المنافسين</span>
    }, {
        id: "help",
        icon: "help",
        title: "المساعده والمتابعه",
        text: <span>بنساعدك ونتابعه دايما ونقدملك نصايح علشان تحسن من تجربتك وتحقق أقصي نتيجه</span>
    },
];

function FeaturesPage() {
    const { t } = useI18n();
    console.log(location)
    return (
        <section style={{ margin: '16px 0' }}>
            <SEOHelmetAsync
                title={t.sections.featuresTitle}
                desc={t.sections.featuresSubtitle}
                url={location.href}
            />
            <Banner>

                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '16px' }}>
                    <SectionTitle isLight
                        label={t.sections.featuresLabel}
                        title={t.sections.featuresTitle}
                        subtitle={t.sections.featuresSubtitle}
                    />
                </div>
            </Banner>
            <Title> {t.features.platformFeatures}</Title>
            <AboutCards items={t.features.platform} />
            <Title>{t.features.designsFeatures} </Title>
            <AboutCards items={t.features.designs} />
        </section>
    )
}

export default FeaturesPage