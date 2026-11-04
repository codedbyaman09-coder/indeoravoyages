import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getNext();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateNext(request);
}
