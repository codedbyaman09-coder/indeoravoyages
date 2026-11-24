import { SaveursIndeAdminController } from '../../../../../backend/controllers/saveurs-inde.js';

export async function GET() {
  return SaveursIndeAdminController.getStory();
}

export async function POST(request) {
  return SaveursIndeAdminController.updateStory(request);
}

