import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updatePreparerTheme(request);
}
