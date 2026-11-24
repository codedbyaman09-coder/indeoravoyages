import { FooterAdminController } from '../../../../../backend/controllers/footerController.js';

export async function GET() {
  return FooterAdminController.getBottom();
}

export async function POST(request) {
  return FooterAdminController.updateBottom(request);
}

