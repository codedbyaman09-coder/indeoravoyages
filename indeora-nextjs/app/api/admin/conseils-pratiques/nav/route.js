import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getNav();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateNav(request);
}
