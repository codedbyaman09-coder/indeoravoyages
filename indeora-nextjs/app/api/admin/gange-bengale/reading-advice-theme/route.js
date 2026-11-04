import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getReadingAdviceTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateReadingAdviceTheme(request);
}
