import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getPostageTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updatePostageTheme(request);
}
