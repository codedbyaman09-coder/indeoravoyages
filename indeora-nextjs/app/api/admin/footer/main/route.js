import { FooterAdminController } from '../../../../../backend/controllers/footerController.js';

export async function GET() {
  return FooterAdminController.getMain();
}

export async function POST(request) {
  return FooterAdminController.updateMain(request);
}

