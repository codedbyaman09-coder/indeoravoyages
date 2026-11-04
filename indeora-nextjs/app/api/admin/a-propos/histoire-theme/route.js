import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateHistoireTheme(request);
}
