import { InspirationsController } from '../../../../../backend/controllers/inspirationsController.js';

export async function GET() {
  return await InspirationsController.getPostage();
}

export async function POST(request) {
  return await InspirationsController.updatePostage(request);
}
