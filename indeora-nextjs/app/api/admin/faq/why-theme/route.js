import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getWhyTheme(); }
export async function POST(request) { return FaqAdminController.updateWhyTheme(request); }

