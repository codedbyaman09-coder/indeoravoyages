import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateHistoireTheme(request);
}
