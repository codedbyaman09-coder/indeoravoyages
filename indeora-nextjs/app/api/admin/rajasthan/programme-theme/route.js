import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getProgrammeTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateProgrammeTheme(request);
}
