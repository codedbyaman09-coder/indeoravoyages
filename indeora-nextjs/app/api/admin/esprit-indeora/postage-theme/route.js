import EspritIndeoraAdminController from '../../../../../backend/controllers/espritIndeoraController.js';

export async function GET() {
  return EspritIndeoraAdminController.getPostageTheme();
}

export async function POST(request) {
  return EspritIndeoraAdminController.updatePostageTheme(request);
}

