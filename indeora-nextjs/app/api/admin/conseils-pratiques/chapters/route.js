import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getChapters();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateChapters(request);
}
