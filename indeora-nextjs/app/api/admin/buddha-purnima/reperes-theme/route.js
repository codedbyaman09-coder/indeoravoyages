import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getReperesTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateReperesTheme(request);
}
