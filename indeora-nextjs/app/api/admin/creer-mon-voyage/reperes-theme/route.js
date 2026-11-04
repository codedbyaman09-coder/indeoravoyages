import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getReperesTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateReperesTheme(request);
}
