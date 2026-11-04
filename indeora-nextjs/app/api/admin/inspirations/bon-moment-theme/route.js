import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getBonMomentTheme();
}

export async function POST(request) {
  return await InspirationsController.updateBonMomentTheme(request);
}
