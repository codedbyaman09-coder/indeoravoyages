import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getPostageTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updatePostageTheme(request);
}
