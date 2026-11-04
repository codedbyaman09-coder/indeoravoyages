import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getPostageTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updatePostageTheme(request);
}
