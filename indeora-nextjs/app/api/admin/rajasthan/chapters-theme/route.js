import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateChaptersTheme(request);
}
