import PushkarAdminController from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return PushkarAdminController.getArticlesTheme();
}

export async function POST(request) {
  return PushkarAdminController.updateArticlesTheme(request);
}
