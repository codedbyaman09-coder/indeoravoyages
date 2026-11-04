import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getFilVoyage();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateFilVoyage(request);
}
