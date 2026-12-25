import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { pageWrap, h1Style, h2Style } from '../lib/pageStyle';

export const metadata = { title: 'عن Code Minds' };

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main dir="rtl" style={pageWrap}>
                <h1 style={h1Style}>عن Code Minds</h1>
                <p>
                    Code Minds أكاديمية صغيرة بتعلّم البرمجة للأطفال والمراهقين من سن 6 لحد 20 سنة.
                    بنشرح أونلاين، وبنحاول نخلي الطفل يجرّب ويكتب الكود بنفسه، مش بس يتفرج.
                </p>

                <h2 style={h2Style}>إزاي بندرّس</h2>
                <ul>
                    <li>حصص لايف أونلاين.</li>
                    <li>حصة واحدة في الأسبوع، مدتها من 90 دقيقة لحد ساعتين حسب الكورس.</li>
                    <li>المجموعة بحد أقصى 5 طلاب، عشان كل طفل ياخد وقته.</li>
                    <li>كل كورس على مستويين.</li>
                </ul>

                <h2 style={h2Style}>الكورسات</h2>
                <p>
                    Scratch، وPython، وC++، وتطبيقات الموبايل (Code.org)، وتطبيقات الموبايل بـ MIT App Inventor،
                    وتطوير الويب، والأنظمة الذكية وإنترنت الأشياء.
                    تفاصيل كل كورس وسنّه المناسب موجودة في صفحة الكورسات.
                </p>

                <h2 style={h2Style}>كلمنا</h2>
                <p>
                    لو عندك سؤال عن كورس مناسب لسن ابنك أو بنتك، اتواصل معانا من صفحة <a href="/contact">تواصل معنا</a>.
                </p>
            </main>
            <Footer />
        </>
    );
}
