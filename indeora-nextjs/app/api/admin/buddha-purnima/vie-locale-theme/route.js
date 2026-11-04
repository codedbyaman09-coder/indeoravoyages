import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateVieLocaleTheme(request);
}
