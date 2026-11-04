import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getReperesTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateReperesTheme(request);
}
