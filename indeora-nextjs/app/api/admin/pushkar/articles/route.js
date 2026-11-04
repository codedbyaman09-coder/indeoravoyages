import PushkarAdminController from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return PushkarAdminController.getArticles();
}

export async function POST(request) {
  return PushkarAdminController.updateArticles(request);
}
