import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getPostage();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updatePostage(request);
}
