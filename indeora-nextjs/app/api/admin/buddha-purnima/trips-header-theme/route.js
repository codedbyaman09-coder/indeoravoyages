import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateTripsHeaderTheme(request);
}
