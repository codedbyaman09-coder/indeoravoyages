import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getQuestions(); }
export async function POST(request) { return FaqAdminController.updateQuestions(request); }

