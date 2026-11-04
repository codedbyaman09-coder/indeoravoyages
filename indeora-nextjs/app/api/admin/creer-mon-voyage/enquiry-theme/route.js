import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getEnquiryTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateEnquiryTheme(request);
}

