import ExperiencesAdminController from '../../../../../backend/controllers/experiencesController.js';

export async function GET() {
  return ExperiencesAdminController.getHero();
}

export async function POST(request) {
  return ExperiencesAdminController.updateHero(request);
}

