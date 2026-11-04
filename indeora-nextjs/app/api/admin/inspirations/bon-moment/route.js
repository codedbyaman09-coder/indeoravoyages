import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getBonMoment();
}

export async function POST(request) {
  return await InspirationsController.updateBonMoment(request);
}
