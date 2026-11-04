import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getChaptersTheme();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateChaptersTheme(request);
}
