import { FooterAdminController } from '../../../../../backend/controllers/footerController.js';

export async function GET() {
  return FooterAdminController.getTheme();
}

export async function POST(request) {
  return FooterAdminController.updateTheme(request);
}

