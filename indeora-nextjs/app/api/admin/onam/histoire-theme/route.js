import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await OnamAdminController.updateHistoireTheme(request);
}
