import { FooterAdminController } from '../../../../../backend/controllers/footerController.js';

export async function GET() {
  return FooterAdminController.getContact();
}

export async function POST(request) {
  return FooterAdminController.updateContact(request);
}

