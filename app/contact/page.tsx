import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { pageWrap, h1Style, h2Style } from '../lib/pageStyle';

export const metadata = { title: 'تواصل معنا | Code Minds' };

export default function ContactPage() {
    return (
        <>
            <Navbar />
            <main dir="rtl" style={pageWrap}>
                <h1 style={h1Style}>تواصل معنا</h1>
                <p>عايز تسأل عن كورس أو تسجّل؟ كلمنا على أي طريقة من دول وهنرد عليك.</p>

                <h2 style={h2Style}>واتساب</h2>
                <p><a href="https://wa.me/201125713724" target="_blank" rel="noopener noreferrer">ابعتلنا على واتساب</a></p>

                <h2 style={h2Style}>التليفون</h2>
                <p><a href="tel:01125713724" dir="ltr">01125713724</a></p>

                <h2 style={h2Style}>الإيميل</h2>
                <p><a href="mailto:codeminds1124@gmail.com" dir="ltr">codeminds1124@gmail.com</a></p>
            </main>
            <Footer />
        </>
    );
}
