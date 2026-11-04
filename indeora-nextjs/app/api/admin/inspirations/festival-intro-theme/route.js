import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getFestivalIntroTheme();
}

export async function POST(request) {
  return await InspirationsController.updateFestivalIntroTheme(request);
}
