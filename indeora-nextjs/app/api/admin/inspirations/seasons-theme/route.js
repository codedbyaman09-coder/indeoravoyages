import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getSeasonsTheme();
}

export async function POST(request) {
  return await InspirationsController.updateSeasonsTheme(request);
}
