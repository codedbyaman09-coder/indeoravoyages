import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getQuestionsTheme(); }
export async function POST(request) { return FaqAdminController.updateQuestionsTheme(request); }

