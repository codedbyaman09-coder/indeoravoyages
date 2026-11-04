import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getHeroTheme();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updateHeroTheme(request);
}
