// THE ONE PLACE price display is decided.
// The price itself is the `price` field on each Course document in the backend
// (repo CodeMInds-sys/CodeMinds-website, models/course.js, served by GET /api/courses).
// Whatever number the API sends is what the card prints: 0 prints as "0 جنيه"
// and a real price prints as soon as it is set in the admin. Nothing is hidden.
export const PRICE_MISSING_TEXT = 'السعر يُحدد عند التسجيل';

// TODO: when real prices exist, confirm the currency with the owner (EGP vs USD)
// and change CURRENCY_LABEL below. Left as EGP so nothing shows a "$" by accident.
const CURRENCY_LABEL = 'جنيه';

// Western digits and a thousands separator ("1,500 جنيه") so the number reads
// the same in the admin, in his messages and on the page.
const NUMBER = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

export function formatCoursePrice(price: number | null | undefined): string {
    // Only a missing or non-numeric price falls back to the Arabic note; a real
    // 0 is a value the API sent, so it is shown as 0.
    if (typeof price !== 'number' || !isFinite(price)) {
        return PRICE_MISSING_TEXT;
    }
    return `${NUMBER.format(price)} ${CURRENCY_LABEL}`;
}
