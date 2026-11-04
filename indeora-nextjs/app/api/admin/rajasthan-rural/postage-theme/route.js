import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getPostageTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updatePostageTheme(request);
}
