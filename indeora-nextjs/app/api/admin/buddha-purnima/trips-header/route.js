import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getTripsHeader();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateTripsHeader(request);
}
