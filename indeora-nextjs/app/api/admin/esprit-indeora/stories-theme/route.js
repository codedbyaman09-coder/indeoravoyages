import EspritIndeoraAdminController from '../../../../../backend/controllers/espritIndeoraController.js';

export async function GET() {
  return EspritIndeoraAdminController.getStoriesTheme();
}

export async function POST(request) {
  return EspritIndeoraAdminController.updateStoriesTheme(request);
}

