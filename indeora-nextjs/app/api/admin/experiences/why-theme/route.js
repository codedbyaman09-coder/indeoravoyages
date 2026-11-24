import ExperiencesAdminController from '../../../../../backend/controllers/experiencesController.js';

export async function GET() {
  return ExperiencesAdminController.getWhyTheme();
}

export async function POST(request) {
  return ExperiencesAdminController.updateWhyTheme(request);
}

