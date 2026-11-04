import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getPostage();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updatePostage(request);
}
