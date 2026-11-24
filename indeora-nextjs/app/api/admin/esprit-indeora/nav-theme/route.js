import EspritIndeoraAdminController from '../../../../../backend/controllers/espritIndeoraController.js';

export async function GET() {
  return EspritIndeoraAdminController.getNavTheme();
}

export async function POST(request) {
  return EspritIndeoraAdminController.updateNavTheme(request);
}

