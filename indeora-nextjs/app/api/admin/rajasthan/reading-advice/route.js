import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await RajasthanAdminController.updateReadingAdvice(request);
}

