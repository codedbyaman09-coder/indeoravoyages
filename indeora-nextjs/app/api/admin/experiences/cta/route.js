import ExperiencesAdminController from '../../../../../backend/controllers/experiencesController.js';

export async function GET() {
  return ExperiencesAdminController.getCta();
}

export async function POST(request) {
  return ExperiencesAdminController.updateCta(request);
}

