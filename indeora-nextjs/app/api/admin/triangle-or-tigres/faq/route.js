import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getFaq();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateFaq(request);
}
