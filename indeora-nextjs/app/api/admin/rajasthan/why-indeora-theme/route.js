import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateWhyIndeoraTheme(request);
}
