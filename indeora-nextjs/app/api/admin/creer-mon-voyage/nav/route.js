import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getNav();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateNav(request);
}
