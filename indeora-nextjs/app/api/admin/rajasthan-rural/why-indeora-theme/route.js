import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateWhyIndeoraTheme(request);
}
