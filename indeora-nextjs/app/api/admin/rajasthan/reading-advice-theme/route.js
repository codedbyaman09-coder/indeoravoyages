import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getReadingAdviceTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateReadingAdviceTheme(request);
}
