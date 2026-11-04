import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getGuideIntro();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateGuideIntro(request);
}
