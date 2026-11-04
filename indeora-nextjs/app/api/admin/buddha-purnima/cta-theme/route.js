import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getCtaTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateCtaTheme(request);
}
