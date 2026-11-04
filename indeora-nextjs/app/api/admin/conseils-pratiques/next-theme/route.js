import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getNextTheme();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateNextTheme(request);
}
