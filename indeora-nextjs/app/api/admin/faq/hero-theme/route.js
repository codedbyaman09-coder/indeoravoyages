import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getHeroTheme(); }
export async function POST(request) { return FaqAdminController.updateHeroTheme(request); }

