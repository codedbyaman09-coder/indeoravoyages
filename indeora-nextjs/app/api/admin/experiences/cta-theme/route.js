import ExperiencesAdminController from '../../../../../backend/controllers/experiencesController.js';

export async function GET() {
  return ExperiencesAdminController.getCtaTheme();
}

export async function POST(request) {
  return ExperiencesAdminController.updateCtaTheme(request);
}

