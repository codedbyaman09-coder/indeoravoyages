import { FooterAdminController } from '../../../../../backend/controllers/footerController.js';

export async function GET() {
  return FooterAdminController.getExplore();
}

export async function POST(request) {
  return FooterAdminController.updateExplore(request);
}

