import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getWhyTheme();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateWhyTheme(request);
}
