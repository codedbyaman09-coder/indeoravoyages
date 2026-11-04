import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getFilVoyageTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateFilVoyageTheme(request);
}
