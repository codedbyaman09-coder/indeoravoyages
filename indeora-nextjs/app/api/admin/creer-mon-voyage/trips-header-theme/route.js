import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateTripsHeaderTheme(request);
}
