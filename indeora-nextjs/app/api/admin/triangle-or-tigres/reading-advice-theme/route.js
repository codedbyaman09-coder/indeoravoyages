import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getReadingAdviceTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateReadingAdviceTheme(request);
}
