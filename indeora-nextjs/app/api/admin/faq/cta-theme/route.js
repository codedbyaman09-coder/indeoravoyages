import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getCtaTheme(); }
export async function POST(request) { return FaqAdminController.updateCtaTheme(request); }

