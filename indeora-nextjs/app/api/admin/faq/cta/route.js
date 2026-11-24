import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getCta(); }
export async function POST(request) { return FaqAdminController.updateCta(request); }

