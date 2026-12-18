import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { pageWrap, h1Style, h2Style } from '../lib/pageStyle';

export const metadata = { title: 'الشروط والخصوصية | Code Minds' };

// TODO(LEGAL): This is a plain-language draft, not legal advice. Before relying on it,
// have a lawyer in Egypt check it, especially: the privacy section against Egypt's
// Personal Data Protection Law (Law No. 151 of 2020), handling of children's data,
// and the refund / cancellation wording. Nothing here states a refund rule, a fee,
// or a data-retention period on purpose; the owner must decide those.
export default function TermsPage() {
    return (
        <>
            <Navbar />
            <main dir="rtl" style={pageWrap}>
                <h1 style={h1Style}>الشروط والخصوصية</h1>

                <h2 style={h2Style}>الكورسات والحصص</h2>
                <p>
                    الحصص لايف أونلاين، حصة واحدة في الأسبوع، والمجموعة بحد أقصى 5 طلاب.
                    الطالب محتاج كمبيوتر أو لابتوب واتصال إنترنت كويس.
                </p>

                <h2 style={h2Style}>التسجيل والسعر</h2>
                <p>
                    السعر بيتحدد وقت التسجيل وبيتقال لولي الأمر بوضوح قبل ما يأكد.
                    {/* TODO(LEGAL/OWNER): add payment, refund and cancellation rules once decided and checked by a professional. */}
                </p>

                <h2 style={h2Style}>الخصوصية</h2>
                <p>
                    بنطلب بيانات بسيطة عشان نسجّل الطالب ونتواصل مع ولي الأمر، زي الاسم والإيميل ورقم التليفون وسن الطفل.
                    {/* TODO(LEGAL): confirm this statement matches what the backend and any third-party tools (analytics, Google sign-in, email) actually do, and add retention and deletion terms. */}
                </p>
                {/* TODO(OWNER+LEGAL): decide and add what the academy promises about not sharing data and about parents' right to view/delete data. Not stated here on purpose. */}

                <h2 style={h2Style}>الحصص المسجّلة</h2>
                <p>
                    ممكن تتسجل الحصص عشان الطالب يرجعلها للمراجعة.
                    {/* TODO(LEGAL): confirm consent wording for recording sessions that include children. */}
                </p>
            </main>
            <Footer />
        </>
    );
}
