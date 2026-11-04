import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getPostageTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updatePostageTheme(request);
}
