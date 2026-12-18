// THE ONE PLACE price display is decided.
// The price itself is the `price` field on each Course document in the backend
// (repo CodeMInds-sys/CodeMinds-website, models/course.js, served by GET /api/courses).
// A price of 0, empty or missing is treated as "not set yet" and is never shown as $0.
// Set real prices by updating `price` on each course in the backend (see apply notes).
export const PRICE_MISSING_TEXT = 'السعر يُحدد عند التسجيل';

// TODO: when real prices exist, confirm the currency with the owner (EGP vs USD)
// and change CURRENCY_LABEL below. Left as EGP so nothing shows a "$" by accident.
const CURRENCY_LABEL = 'جنيه';

export function formatCoursePrice(price: number | null | undefined): string {
    if (typeof price !== 'number' || !isFinite(price) || price <= 0) {
        return PRICE_MISSING_TEXT;
    }
    return `${price} ${CURRENCY_LABEL}`;
}
