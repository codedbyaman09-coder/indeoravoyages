import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getGeographie();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateGeographie(request);
}
