import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getCalendar();
}

export async function POST(request) {
  return await InspirationsController.updateCalendar(request);
}
