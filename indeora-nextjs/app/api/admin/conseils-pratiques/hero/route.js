import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getHero();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateHero(request);
}
