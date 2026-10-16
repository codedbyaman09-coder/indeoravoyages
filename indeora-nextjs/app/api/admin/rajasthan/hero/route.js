import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getHero();
}

export async function POST(request) {
  return await RajasthanAdminController.updateHero(request);
}
