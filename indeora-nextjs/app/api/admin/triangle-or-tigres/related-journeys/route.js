import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getRelatedJourneys();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateRelatedJourneys(request);
}
