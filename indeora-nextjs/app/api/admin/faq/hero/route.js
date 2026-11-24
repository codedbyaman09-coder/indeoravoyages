import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getHero(); }
export async function POST(request) { return FaqAdminController.updateHero(request); }

