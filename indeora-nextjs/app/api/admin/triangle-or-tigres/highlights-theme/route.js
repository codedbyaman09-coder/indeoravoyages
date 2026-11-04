import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateHighlightsTheme(request);
}
