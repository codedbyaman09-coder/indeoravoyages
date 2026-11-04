import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getPracticalAdviceTheme();
}

export async function POST(request) {
  return await InspirationsController.updatePracticalAdviceTheme(request);
}
