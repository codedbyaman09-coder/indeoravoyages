import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getWhy();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateWhy(request);
}
