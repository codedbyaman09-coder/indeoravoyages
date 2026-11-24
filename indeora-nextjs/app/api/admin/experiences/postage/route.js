import ExperiencesAdminController from '../../../../../backend/controllers/experiencesController.js';

export async function GET() {
  return ExperiencesAdminController.getPostage();
}

export async function POST(request) {
  return ExperiencesAdminController.updatePostage(request);
}

