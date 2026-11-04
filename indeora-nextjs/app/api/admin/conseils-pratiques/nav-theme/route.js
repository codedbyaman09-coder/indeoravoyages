import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getNavTheme();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateNavTheme(request);
}
