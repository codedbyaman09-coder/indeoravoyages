import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getLogisticsTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateLogisticsTheme(request);
}
