import EspritIndeoraAdminController from '../../../../../backend/controllers/espritIndeoraController.js';

export async function GET() {
  return EspritIndeoraAdminController.getPostage();
}

export async function POST(request) {
  return EspritIndeoraAdminController.updatePostage(request);
}

