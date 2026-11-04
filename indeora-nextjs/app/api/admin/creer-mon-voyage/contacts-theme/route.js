import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getContactsTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateContactsTheme(request);
}

