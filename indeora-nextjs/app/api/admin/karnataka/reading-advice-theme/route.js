import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getReadingAdviceTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateReadingAdviceTheme(request);
}
