import FaqAdminController from '../../../../../backend/controllers/faqController.js';
export async function GET() { return FaqAdminController.getSecondFaq(); }
export async function POST(request) { return FaqAdminController.updateSecondFaq(request); }

