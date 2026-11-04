import ConseilsPratiquesAdminController from '../../../../../backend/controllers/conseilsPratiquesController.js';

export async function GET() {
  return ConseilsPratiquesAdminController.getPostageTheme();
}

export async function POST(request) {
  return ConseilsPratiquesAdminController.updatePostageTheme(request);
}
