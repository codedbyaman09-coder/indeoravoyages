import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getPostageTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updatePostageTheme(request);
}
