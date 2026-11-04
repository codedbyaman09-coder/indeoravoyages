import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateHistoireTheme(request);
}
