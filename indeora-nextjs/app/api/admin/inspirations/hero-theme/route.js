import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getHeroTheme();
}

export async function POST(request) {
  return await InspirationsController.updateHeroTheme(request);
}
