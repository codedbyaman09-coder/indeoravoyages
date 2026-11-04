import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getNav();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateNav(request);
}
