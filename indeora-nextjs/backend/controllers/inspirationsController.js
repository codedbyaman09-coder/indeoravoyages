import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import InspirationsModel from '../models/Inspirations.js';

export class InspirationsController {

  // ─── HERO ────────────────────────────────────────────────────────────────────
  static async getHero() {
    try {
      const hero = await InspirationsModel.getHero();
      return NextResponse.json({ success: true, data: hero });
    } catch (error) {
      console.error('Controller error in getHero:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching hero data' }, { status: 500 });
    }
  }

  static async updateHero(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveHero(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Hero section updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateHero:', error);
      return NextResponse.json({ success: false, message: 'Server error updating hero data' }, { status: 500 });
    }
  }

  // ─── HERO THEME ──────────────────────────────────────────────────────────────
  static async getHeroTheme() {
    try {
      const theme = await InspirationsModel.getHeroTheme();
      return NextResponse.json({ success: true, data: theme });
    } catch (error) {
      console.error('Controller error in getHeroTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching hero theme' }, { status: 500 });
    }
  }

  static async updateHeroTheme(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveHeroTheme(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Hero theme updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateHeroTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error updating hero theme' }, { status: 500 });
    }
  }

  // ─── POSTAGE ─────────────────────────────────────────────────────────────────
  static async getPostage() {
    try {
      const data = await InspirationsModel.getPostage();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getPostage:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching postage data' }, { status: 500 });
    }
  }

  static async updatePostage(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.savePostage(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Postage section updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updatePostage:', error);
      return NextResponse.json({ success: false, message: 'Server error updating postage data' }, { status: 500 });
    }
  }

  // ─── POSTAGE THEME ───────────────────────────────────────────────────────────
  static async getPostageTheme() {
    try {
      const data = await InspirationsModel.getPostageTheme();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getPostageTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching postage theme' }, { status: 500 });
    }
  }

  static async updatePostageTheme(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.savePostageTheme(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Postage theme updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updatePostageTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error updating postage theme' }, { status: 500 });
    }
  }

  // ─── FESTIVAL INTRO ──────────────────────────────────────────────────────────
  static async getFestivalIntro() {
    try {
      const data = await InspirationsModel.getFestivalIntro();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getFestivalIntro:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching festival intro data' }, { status: 500 });
    }
  }

  static async updateFestivalIntro(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveFestivalIntro(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Festival intro section updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateFestivalIntro:', error);
      return NextResponse.json({ success: false, message: 'Server error updating festival intro data' }, { status: 500 });
    }
  }

  // ─── FESTIVAL INTRO THEME ────────────────────────────────────────────────────
  static async getFestivalIntroTheme() {
    try {
      const data = await InspirationsModel.getFestivalIntroTheme();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getFestivalIntroTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching festival intro theme' }, { status: 500 });
    }
  }

  static async updateFestivalIntroTheme(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveFestivalIntroTheme(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Festival intro theme updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateFestivalIntroTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error updating festival intro theme' }, { status: 500 });
    }
  }

  // ─── SEASONS ─────────────────────────────────────────────────────────────────
  static async getSeasons() {
    try {
      const data = await InspirationsModel.getSeasons();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getSeasons:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching seasons data' }, { status: 500 });
    }
  }

  static async updateSeasons(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveSeasons(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Seasons section updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateSeasons:', error);
      return NextResponse.json({ success: false, message: 'Server error updating seasons data' }, { status: 500 });
    }
  }

  // ─── SEASONS THEME ───────────────────────────────────────────────────────────
  static async getSeasonsTheme() {
    try {
      const data = await InspirationsModel.getSeasonsTheme();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getSeasonsTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching seasons theme' }, { status: 500 });
    }
  }

  static async updateSeasonsTheme(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveSeasonsTheme(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Seasons theme updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateSeasonsTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error updating seasons theme' }, { status: 500 });
    }
  }

  // ─── CALENDAR ────────────────────────────────────────────────────────────────
  static async getCalendar() {
    try {
      const data = await InspirationsModel.getCalendar();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getCalendar:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching calendar data' }, { status: 500 });
    }
  }

  static async updateCalendar(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveCalendar(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Calendar section updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateCalendar:', error);
      return NextResponse.json({ success: false, message: 'Server error updating calendar data' }, { status: 500 });
    }
  }

  // ─── CALENDAR THEME ──────────────────────────────────────────────────────────
  static async getCalendarTheme() {
    try {
      const data = await InspirationsModel.getCalendarTheme();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getCalendarTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching calendar theme' }, { status: 500 });
    }
  }

  static async updateCalendarTheme(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveCalendarTheme(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Calendar theme updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateCalendarTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error updating calendar theme' }, { status: 500 });
    }
  }

  // ─── PRACTICAL ADVICE ────────────────────────────────────────────────────────
  static async getPracticalAdvice() {
    try {
      const data = await InspirationsModel.getPracticalAdvice();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getPracticalAdvice:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching practical advice data' }, { status: 500 });
    }
  }

  static async updatePracticalAdvice(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.savePracticalAdvice(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Practical advice section updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updatePracticalAdvice:', error);
      return NextResponse.json({ success: false, message: 'Server error updating practical advice data' }, { status: 500 });
    }
  }

  // ─── PRACTICAL ADVICE THEME ──────────────────────────────────────────────────
  static async getPracticalAdviceTheme() {
    try {
      const data = await InspirationsModel.getPracticalAdviceTheme();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getPracticalAdviceTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching practical advice theme' }, { status: 500 });
    }
  }

  static async updatePracticalAdviceTheme(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.savePracticalAdviceTheme(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Practical advice theme updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updatePracticalAdviceTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error updating practical advice theme' }, { status: 500 });
    }
  }

  // ─── BON MOMENT ──────────────────────────────────────────────────────────────
  static async getBonMoment() {
    try {
      const data = await InspirationsModel.getBonMoment();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getBonMoment:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching bon moment data' }, { status: 500 });
    }
  }

  static async updateBonMoment(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveBonMoment(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Bon moment section updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateBonMoment:', error);
      return NextResponse.json({ success: false, message: 'Server error updating bon moment data' }, { status: 500 });
    }
  }

  // ─── BON MOMENT THEME ────────────────────────────────────────────────────────
  static async getBonMomentTheme() {
    try {
      const data = await InspirationsModel.getBonMomentTheme();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getBonMomentTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching bon moment theme' }, { status: 500 });
    }
  }

  static async updateBonMomentTheme(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await InspirationsModel.saveBonMomentTheme(body);
      try { revalidatePath('/inspirations'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Bon moment theme updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateBonMomentTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error updating bon moment theme' }, { status: 500 });
    }
  }
}

export default InspirationsController;
