import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getWhy(); }
export async function POST(request) { return FaqAdminController.updateWhy(request); }

