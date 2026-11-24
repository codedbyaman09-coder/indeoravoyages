import ExperiencesAdminController from '../../../../../backend/controllers/experiencesController.js';

export async function GET() {
  return ExperiencesAdminController.getPostageTheme();
}

export async function POST(request) {
  return ExperiencesAdminController.updatePostageTheme(request);
}

