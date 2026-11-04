import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateRelatedJourneysTheme(request);
}
