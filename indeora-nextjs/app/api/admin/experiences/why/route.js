import ExperiencesAdminController from '../../../../../backend/controllers/experiencesController.js';

export async function GET() {
  return ExperiencesAdminController.getWhy();
}

export async function POST(request) {
  return ExperiencesAdminController.updateWhy(request);
}

