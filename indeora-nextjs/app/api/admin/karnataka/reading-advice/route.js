import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateReadingAdvice(request);
}

