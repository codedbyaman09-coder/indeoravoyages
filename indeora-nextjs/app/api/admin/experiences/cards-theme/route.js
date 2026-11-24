import ExperiencesAdminController from '../../../../../backend/controllers/experiencesController.js';

export async function GET() {
  return ExperiencesAdminController.getCardsTheme();
}

export async function POST(request) {
  return ExperiencesAdminController.updateCardsTheme(request);
}

