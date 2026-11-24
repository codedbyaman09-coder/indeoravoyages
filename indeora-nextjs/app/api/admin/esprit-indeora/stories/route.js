import EspritIndeoraAdminController from '../../../../../backend/controllers/espritIndeoraController.js';

export async function GET() {
  return EspritIndeoraAdminController.getStories();
}

export async function POST(request) {
  return EspritIndeoraAdminController.updateStories(request);
}

