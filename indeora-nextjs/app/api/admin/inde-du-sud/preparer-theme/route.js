import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updatePreparerTheme(request);
}
