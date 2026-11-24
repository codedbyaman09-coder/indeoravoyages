import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getSecondFaqTheme(); }
export async function POST(request) { return FaqAdminController.updateSecondFaqTheme(request); }

