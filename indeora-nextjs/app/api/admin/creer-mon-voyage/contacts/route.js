import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getContacts();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateContacts(request);
}

