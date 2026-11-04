import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getCalendarTheme();
}

export async function POST(request) {
  return await InspirationsController.updateCalendarTheme(request);
}
