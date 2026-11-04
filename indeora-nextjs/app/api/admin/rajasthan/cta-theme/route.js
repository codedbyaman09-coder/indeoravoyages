import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getCtaTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateCtaTheme(request);
}
