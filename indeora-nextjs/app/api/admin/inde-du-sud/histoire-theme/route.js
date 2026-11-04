import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateHistoireTheme(request);
}
