import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getFilVoyageTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateFilVoyageTheme(request);
}
