import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getFaqTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateFaqTheme(request);
}
