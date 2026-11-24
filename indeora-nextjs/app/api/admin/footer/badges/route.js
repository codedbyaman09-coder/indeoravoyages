import { FooterAdminController } from '../../../../../backend/controllers/footerController.js';

export async function GET() {
  return FooterAdminController.getBadges();
}

export async function POST(request) {
  return FooterAdminController.updateBadges(request);
}

