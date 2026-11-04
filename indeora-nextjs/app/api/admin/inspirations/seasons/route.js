import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getSeasons();
}

export async function POST(request) {
  return await InspirationsController.updateSeasons(request);
}
