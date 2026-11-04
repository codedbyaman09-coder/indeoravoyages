import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateReadingAdvice(request);
}

