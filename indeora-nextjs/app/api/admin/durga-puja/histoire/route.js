import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getHistoire();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateHistoire(request);
}
