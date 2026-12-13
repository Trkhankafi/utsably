/**
 * The six original UTSABLY wedding templates, authored as invitation documents.
 * This module is the seed source; Phase 7 moves the catalogue into Supabase
 * (templates + template_versions) using these same documents.
 */
import {
  invitationDocumentSchema, type EventData, type InvitationDocument, type InvitationDocumentInput,
} from '@/schemas/invitation';
import type { TemplateMeta } from './types';

type El = InvitationDocumentInput['elements'][number];
type TextOpts = Partial<Extract<El, { type: 'text' }>>;

let counter = 0;
const uid = (p: string) => `${p}-${(counter++).toString(36)}`;

function text(y: number, h: number, opts: TextOpts & { size: number; color: string }, x = 60, w = 480): El {
  return { id: uid('t'), type: 'text', x, y, w, h, animation: 'fade-up', ...opts };
}
function field(f: NonNullable<TextOpts['field']>, y: number, h: number, opts: TextOpts & { size: number; color: string }, x = 60, w = 480): El {
  return text(y, h, { field: f, name: FIELD_LABEL[f], ...opts }, x, w);
}
function deco(asset: Extract<El, { type: 'decoration' }>['asset'], x: number, y: number, w: number, h: number, opts: Partial<Extract<El, { type: 'decoration' }>> = {}): El {
  return { id: uid('d'), type: 'decoration', asset, x, y, w, h, ...opts };
}
function shape(s: Extract<El, { type: 'shape' }>['shape'], x: number, y: number, w: number, h: number, opts: Partial<Extract<El, { type: 'shape' }>> = {}): El {
  return { id: uid('s'), type: 'shape', shape: s, x, y, w, h, ...opts };
}

export const FIELD_LABEL = {
  eventLabel: 'অনুষ্ঠানের শিরোনাম', brideName: 'কনের নাম', groomName: 'বরের নাম', brideFamily: 'কনের পরিবার',
  groomFamily: 'বরের পরিবার', invitationText: 'নিমন্ত্রণ বার্তা', eventDate: 'তারিখ', eventTime: 'সময়',
  venueName: 'অনুষ্ঠানস্থল', venueAddress: 'ঠিকানা', closingLine: 'সমাপনী বার্তা', monogram: 'মনোগ্রাম',
} as const;

const baseData = (d: Partial<EventData>): EventData => ({
  eventLabel: 'শুভ বিবাহ',
  brideName: '', groomName: '', brideFamily: '', groomFamily: '',
  invitationText: 'দুই পরিবারের আনন্দঘন এই আয়োজনে আপনাকে সপরিবারে সাদর আমন্ত্রণ জানাচ্ছি।',
  eventDate: '2027-01-15', eventTime: '19:00', timeFormat: '12h',
  venueName: '', venueAddress: '',
  closingLine: 'আপনার উপস্থিতিই আমাদের আনন্দকে পূর্ণ করবে।',
  monogram: '',
  ...d,
});

function build(doc: InvitationDocumentInput): InvitationDocument {
  return invitationDocumentSchema.parse(doc);
}

// ── 01 রাজকীয় আভিজাত্য ─────────────────────────────────────────────
const royal = (() => {
  const ink = '#4A1F33'; const gold = '#B88A45';
  return build({
    schemaVersion: 1,
    canvas: { width: 600, height: 840, background: { type: 'gradient', from: '#FAEAE5', to: '#F1D2CB', angle: 170 }, texture: 'linen' },
    data: baseData({
      brideName: 'তাসনিম রহমান', groomName: 'রাফসান চৌধুরী',
      venueName: 'রূপসী বাংলা কনভেনশন হল', venueAddress: 'বনানী, ঢাকা', monogram: 'তা র',
    }),
    elements: [
      deco('petal-scatter', 0, 0, 600, 840, { name: 'ছড়ানো পাপড়ি', primary: '#E9AFA9', animation: 'float' }),
      deco('border-ornate', 22, 22, 556, 796, { name: 'বর্ডার', primary: '#C29A58', secondary: '#C29A58', animation: 'draw' }),
      deco('rajanigandha', 40, 400, 46, 260, { name: 'রজনীগন্ধা (বাম)', rotation: -6, animation: 'sway', delay: 0.4 }),
      deco('rajanigandha', 514, 400, 46, 260, { name: 'রজনীগন্ধা (ডান)', rotation: 6, animation: 'sway', delay: 0.6 }),
      deco('lily-bouquet', 130, 34, 340, 214, { name: 'লিলির তোড়া', animation: 'bloom' }),
      field('eventLabel', 240, 44, { size: 28, color: gold, font: 'display', weight: 400, letterSpacing: 0.04, animation: 'shimmer' }),
      field('invitationText', 290, 56, { size: 14.5, color: ink, font: 'serif', lineHeight: 1.7 }, 110, 380),
      field('brideName', 356, 66, { size: 44, color: ink, font: 'script', lineHeight: 1.3, delay: 0.3 }),
      text(420, 34, { content: 'ও', size: 22, color: gold, font: 'display', delay: 0.4 }),
      field('groomName', 452, 66, { size: 44, color: ink, font: 'script', lineHeight: 1.3, delay: 0.5 }),
      deco('divider', 190, 534, 220, 20, { primary: '#C29A58', animation: 'draw', delay: 0.6 }),
      field('eventDate', 568, 30, { size: 19, color: ink, font: 'serif', weight: 600, delay: 0.7 }),
      field('eventTime', 598, 28, { size: 16, color: ink, font: 'serif', delay: 0.75 }),
      field('venueName', 640, 30, { size: 18.5, color: ink, font: 'serif', weight: 600, delay: 0.8 }),
      field('venueAddress', 670, 28, { size: 14.5, color: '#7B5163', font: 'serif', delay: 0.85 }),
      field('closingLine', 732, 30, { size: 14, color: gold, font: 'serif', delay: 0.9 }),
    ],
  });
})();

// ── 02 নীল প্রশান্তি ────────────────────────────────────────────────
const serenity = (() => {
  const ink = '#33465E'; const silver = '#9EA6B4';
  return build({
    schemaVersion: 1,
    canvas: { width: 600, height: 840, background: { type: 'solid', color: '#C9DCEA' }, texture: 'grain' },
    data: baseData({
      eventLabel: 'বিবাহের নিমন্ত্রণ',
      brideName: 'অদ্রিজা সেন', groomName: 'সৌমিক দত্ত',
      venueName: 'নীলাঞ্জনা গার্ডেন', venueAddress: 'পূর্বাচল, ঢাকা', eventDate: '2027-02-12', eventTime: '18:30', monogram: 'অ · সৌ',
      closingLine: 'শুভেচ্ছা ও ভালোবাসাসহ',
    }),
    elements: [
      shape('rect', 46, 46, 508, 748, { name: 'আইভরি প্যানেল', fill: '#FAF8F2', radius: 2 }),
      deco('border-fine', 62, 62, 476, 716, { name: 'রুপালি বর্ডার', primary: silver, animation: 'draw' }),
      deco('tassel', 488, 30, 34, 150, { name: 'ঝালর', primary: '#B9BFCA', secondary: '#8F97A6', animation: 'swing' }),
      deco('monogram-wreath', 225, 98, 150, 150, { name: 'মনোগ্রাম মালা', primary: silver, secondary: '#AEB6C3', animation: 'bloom' }),
      field('monogram', 150, 46, { size: 26, color: '#5B6F88', font: 'display', delay: 0.2 }, 225, 150),
      field('eventLabel', 276, 30, { size: 15, color: '#6A7D95', font: 'sans', weight: 500, letterSpacing: 0.18 }),
      field('brideName', 322, 56, { size: 38, color: ink, font: 'display', lineHeight: 1.3, delay: 0.3 }),
      text(380, 30, { content: 'এবং', size: 16, color: silver, font: 'serif', delay: 0.35 }),
      field('groomName', 412, 56, { size: 38, color: ink, font: 'display', lineHeight: 1.3, delay: 0.4 }),
      field('invitationText', 484, 54, { size: 14, color: '#56687E', font: 'serif', lineHeight: 1.7, delay: 0.5 }, 120, 360),
      shape('line', 250, 552, 100, 6, { stroke: silver, strokeWidth: 1, animation: 'draw', delay: 0.55 }),
      field('eventDate', 572, 30, { size: 18, color: ink, font: 'serif', weight: 600, delay: 0.6 }),
      field('eventTime', 602, 28, { size: 15.5, color: ink, font: 'serif', delay: 0.65 }),
      field('venueName', 642, 30, { size: 17.5, color: ink, font: 'serif', weight: 600, delay: 0.7 }),
      field('venueAddress', 672, 28, { size: 14, color: '#6A7D95', font: 'serif', delay: 0.75 }),
      field('closingLine', 724, 28, { size: 13.5, color: silver, font: 'serif', delay: 0.8 }),
      deco('lily', 470, 640, 92, 130, { name: 'লিলি', rotation: 12, animation: 'sway', delay: 0.5 }),
    ],
  });
})();

// ── 03 ফুলেল প্রেম ──────────────────────────────────────────────────
const floralLove = (() => {
  const ink = '#5E1A31'; const cream = '#F8E9E4';
  return build({
    schemaVersion: 1,
    canvas: { width: 600, height: 840, background: { type: 'solid', color: '#F8F1E8' }, texture: 'linen' },
    data: baseData({
      eventLabel: 'ভালোবাসার নিমন্ত্রণ',
      brideName: 'নুসরাত জাহান', groomName: 'তানভীর আহমেদ',
      invitationText: 'আমাদের জীবনের নতুন অধ্যায়ের শুরুতে আপনার আশীর্বাদ ও উপস্থিতি কামনা করছি।',
      venueName: 'শাপলা কমিউনিটি সেন্টার', venueAddress: 'জিইসি মোড়, চট্টগ্রাম', eventDate: '2027-03-05', eventTime: '12:30',
      closingLine: 'ভালোবাসাসহ, দুই পরিবার',
    }),
    elements: [
      deco('petal-scatter', 0, 0, 600, 560, { primary: '#E7B3B6', animation: 'float' }),
      deco('rose-cluster', 16, 18, 250, 166, { name: 'গোলাপের গুচ্ছ', primary: '#E9A9AE', secondary: '#C4707E', accent: '#8E3049', animation: 'bloom' }),
      deco('lily', 448, 10, 130, 182, { name: 'লিলি', rotation: 18, animation: 'bloom', delay: 0.3 }),
      field('eventLabel', 196, 36, { size: 21, color: '#A2475F', font: 'display', letterSpacing: 0.04 }),
      field('brideName', 238, 64, { size: 44, color: ink, font: 'script', lineHeight: 1.3, delay: 0.2 }),
      text(302, 30, { content: '♥', size: 18, color: '#C4707E', font: 'sans', delay: 0.3 }),
      field('groomName', 330, 64, { size: 44, color: ink, font: 'script', lineHeight: 1.3, delay: 0.4 }),
      field('invitationText', 420, 64, { size: 14.5, color: '#6F3A4B', font: 'serif', lineHeight: 1.75, delay: 0.5 }, 100, 400),
      shape('pocket', 0, 548, 600, 292, { name: 'পকেট', fill: '#6B1E37' }),
      deco('ribbon-band', 0, 630, 600, 34, { name: 'সাটিন ফিতা', primary: '#E6B4B8', secondary: '#F6D9DA', animation: 'shimmer' }),
      deco('satin-bow', 250, 610, 100, 70, { name: 'বো', primary: '#E6B4B8', secondary: '#C98990', animation: 'sway' }),
      field('eventDate', 688, 30, { size: 18.5, color: cream, font: 'serif', weight: 600, delay: 0.6 }),
      field('eventTime', 718, 28, { size: 15.5, color: cream, font: 'serif', delay: 0.65 }),
      field('venueName', 752, 30, { size: 17.5, color: cream, font: 'serif', weight: 600, delay: 0.7 }),
      field('venueAddress', 782, 26, { size: 14, color: '#E8C3C8', font: 'serif', delay: 0.75 }),
    ],
  });
})();

// ── 04 ঐতিহ্যের ছোঁয়া ──────────────────────────────────────────────
const heritage = (() => {
  const gold = '#E2C27D'; const ivory = '#F3E6CF';
  return build({
    schemaVersion: 1,
    canvas: { width: 600, height: 840, background: { type: 'gradient', from: '#43182A', to: '#260B16', angle: 180 }, texture: 'grain' },
    data: baseData({
      eventLabel: 'শুভ পরিণয়',
      brideName: 'মেহরীন হক', groomName: 'আরিফুল ইসলাম',
      brideFamily: 'জনাব আবদুল হক ও মিসেস নাসরীন হকের কন্যা',
      groomFamily: 'জনাব শফিকুল ইসলাম ও মিসেস রাশিদা বেগমের পুত্র',
      invitationText: 'মহান সৃষ্টিকর্তার অশেষ কৃপায় আমাদের সন্তানদের শুভ বিবাহ উপলক্ষে আপনাকে সাদর আমন্ত্রণ।',
      venueName: 'ঐতিহ্য পার্টি সেন্টার', venueAddress: 'জিন্দাবাজার, সিলেট', eventDate: '2027-01-29', eventTime: '19:30', monogram: 'মে',
    }),
    elements: [
      deco('border-heritage', 14, 14, 572, 812, { name: 'ঐতিহ্যবাহী বর্ডার', primary: '#C6A15C', secondary: '#E7C987', animation: 'shimmer' }),
      deco('marigold-garland', 56, 36, 28, 240, { name: 'গাঁদার মালা (বাম)', animation: 'swing' }),
      deco('marigold-garland', 516, 36, 28, 240, { name: 'গাঁদার মালা (ডান)', animation: 'swing', delay: 0.5 }),
      deco('wax-seal', 258, 54, 84, 84, { name: 'সিল', primary: '#B8914A', secondary: '#8A6630', animation: 'bloom' }),
      field('monogram', 78, 36, { size: 24, color: '#3A1322', font: 'display', weight: 400 }, 258, 84),
      field('eventLabel', 154, 46, { size: 32, color: gold, font: 'display', animation: 'shimmer' }),
      field('invitationText', 206, 60, { size: 13.5, color: ivory, font: 'serif', lineHeight: 1.75, delay: 0.2 }, 100, 400),
      field('brideName', 278, 58, { size: 40, color: gold, font: 'script', lineHeight: 1.3, delay: 0.3 }),
      field('brideFamily', 332, 24, { size: 12.5, color: '#D8C3A3', font: 'serif', delay: 0.35 }),
      text(360, 28, { content: '— ও —', size: 16, color: '#C6A15C', font: 'serif', delay: 0.4 }),
      field('groomName', 388, 58, { size: 40, color: gold, font: 'script', lineHeight: 1.3, delay: 0.45 }),
      field('groomFamily', 442, 24, { size: 12.5, color: '#D8C3A3', font: 'serif', delay: 0.5 }),
      deco('divider', 200, 478, 200, 20, { primary: '#C6A15C', animation: 'draw', delay: 0.55 }),
      field('eventDate', 508, 30, { size: 18.5, color: ivory, font: 'serif', weight: 600, delay: 0.6 }),
      field('eventTime', 538, 28, { size: 15.5, color: ivory, font: 'serif', delay: 0.65 }),
      field('venueName', 574, 30, { size: 18, color: ivory, font: 'serif', weight: 600, delay: 0.7 }),
      field('venueAddress', 604, 26, { size: 14, color: '#D8C3A3', font: 'serif', delay: 0.75 }),
      deco('marigold', 172, 726, 60, 60, { animation: 'bloom', delay: 0.6 }),
      deco('marigold', 368, 726, 60, 60, { animation: 'bloom', delay: 0.7 }),
      deco('lily', 236, 640, 128, 168, { name: 'লিলি', animation: 'bloom', delay: 0.4 }),
    ],
  });
})();

// ── 05 পান্নার আভা ──────────────────────────────────────────────────
const emerald = (() => {
  const gold = '#D7B56D'; const ivory = '#F4ECD8';
  return build({
    schemaVersion: 1,
    canvas: { width: 600, height: 840, background: { type: 'gradient', from: '#185243', to: '#0C2E25', angle: 165 }, texture: 'grain' },
    data: baseData({
      brideName: 'ঐশী মাহমুদ', groomName: 'রাহিম হাসান',
      invitationText: 'নতুন জীবনের পথচলার শুভক্ষণে আপনার উপস্থিতি আমাদের একান্ত কাম্য।',
      venueName: 'দ্য এমারেল্ড বলরুম', venueAddress: 'গুলশান-২, ঢাকা', eventDate: '2027-02-19', eventTime: '19:00',
    }),
    elements: [
      deco('border-botanical-arch', 60, 36, 480, 768, { name: 'খিলান ফ্রেম', primary: '#C9A75E', secondary: '#C9A75E', animation: 'draw' }),
      deco('lily', 224, 74, 152, 214, { name: 'সাদা লিলি', animation: 'bloom' }),
      field('eventLabel', 298, 40, { size: 26, color: gold, font: 'display', letterSpacing: 0.05, animation: 'shimmer' }),
      field('brideName', 346, 58, { size: 40, color: ivory, font: 'display', lineHeight: 1.3, delay: 0.3 }),
      text(402, 30, { content: 'ও', size: 20, color: gold, font: 'display', delay: 0.35 }),
      field('groomName', 432, 58, { size: 40, color: ivory, font: 'display', lineHeight: 1.3, delay: 0.4 }),
      deco('divider', 210, 500, 180, 18, { primary: '#C9A75E', animation: 'draw', delay: 0.5 }),
      field('invitationText', 528, 56, { size: 14, color: '#D9D2BF', font: 'serif', lineHeight: 1.7, delay: 0.55 }, 130, 340),
      field('eventDate', 598, 30, { size: 18, color: ivory, font: 'serif', weight: 600, delay: 0.6 }),
      field('eventTime', 628, 28, { size: 15.5, color: ivory, font: 'serif', delay: 0.65 }),
      field('venueName', 664, 30, { size: 17.5, color: gold, font: 'serif', weight: 600, delay: 0.7 }),
      field('venueAddress', 694, 26, { size: 14, color: '#D9D2BF', font: 'serif', delay: 0.75 }),
      deco('leaf-branch', 60, 640, 84, 168, { name: 'পাতা (বাম)', primary: '#C9A75E', secondary: '#B89650', rotation: -24, animation: 'sway' }),
      deco('leaf-branch', 456, 640, 84, 168, { name: 'পাতা (ডান)', primary: '#C9A75E', secondary: '#B89650', rotation: 24, flipX: true, animation: 'sway', delay: 0.4 }),
    ],
  });
})();

// ── 06 ল্যাভেন্ডার স্বপ্ন ───────────────────────────────────────────
const lavender = (() => {
  const ink = '#4B3669';
  return build({
    schemaVersion: 1,
    canvas: { width: 600, height: 840, background: { type: 'gradient', from: '#F1E9F8', to: '#D8C7EA', angle: 180 }, texture: 'linen' },
    data: baseData({
      eventLabel: 'স্বপ্নের শুরু',
      brideName: 'লামিয়া ইসলাম', groomName: 'সাকিব হোসেন',
      invitationText: 'ভালোবাসার এই নতুন যাত্রায় আপনাকে পাশে পেতে চাই। সপরিবারে আমন্ত্রিত।',
      venueName: 'লেক ভিউ রিসোর্ট', venueAddress: 'ধানমন্ডি লেক, ঢাকা', eventDate: '2027-04-09', eventTime: '17:30',
    }),
    elements: [
      deco('petal-scatter', 0, 0, 600, 840, { primary: '#C8B2E2', animation: 'float' }),
      deco('satin-bow', 206, 26, 188, 132, { name: 'সাটিন বো', primary: '#B9A3D6', secondary: '#8F77B5', animation: 'sway' }),
      field('eventLabel', 176, 40, { size: 24, color: '#7C64A3', font: 'display', letterSpacing: 0.04 }),
      field('invitationText', 222, 58, { size: 14.5, color: '#5E4C7A', font: 'serif', lineHeight: 1.7, delay: 0.2 }, 110, 380),
      field('brideName', 292, 64, { size: 44, color: ink, font: 'script', lineHeight: 1.3, delay: 0.3 }),
      text(356, 30, { content: 'ও', size: 20, color: '#8F77B5', font: 'display', delay: 0.35 }),
      field('groomName', 386, 64, { size: 44, color: ink, font: 'script', lineHeight: 1.3, delay: 0.4 }),
      deco('divider', 220, 462, 160, 18, { primary: '#9C85C2', animation: 'draw', delay: 0.5 }),
      field('eventDate', 492, 30, { size: 18.5, color: ink, font: 'serif', weight: 600, delay: 0.55 }),
      field('eventTime', 522, 28, { size: 15.5, color: ink, font: 'serif', delay: 0.6 }),
      field('venueName', 558, 30, { size: 17.5, color: ink, font: 'serif', weight: 600, delay: 0.65 }),
      field('venueAddress', 588, 26, { size: 14, color: '#6E5C8A', font: 'serif', delay: 0.7 }),
      deco('lavender-sprig', 36, 560, 64, 260, { name: 'ল্যাভেন্ডার (বাম)', rotation: -14, animation: 'sway' }),
      deco('lavender-sprig', 500, 560, 64, 260, { name: 'ল্যাভেন্ডার (ডান)', rotation: 14, animation: 'sway', delay: 0.5 }),
      deco('lily-bouquet', 160, 632, 280, 206, { name: 'লিলির তোড়া', primary: '#FFFDF7', accent: '#F4EEFA', animation: 'bloom', delay: 0.3 }),
    ],
  });
})();

export const WEDDING_TEMPLATES: TemplateMeta[] = [
  {
    slug: 'rajkiyo-abhijatyo', number: '০১', name: 'রাজকীয় আভিজাত্য', category: 'wedding',
    tagline: 'বারগান্ডি · ব্লাশ · শ্যাম্পেন গোল্ড',
    description: 'অলংকৃত সোনালি বর্ডার, সাদা লিলির তোড়া আর রজনীগন্ধার শাখায় সাজানো এক রাজকীয় নিমন্ত্রণ। খোলার সঙ্গে সঙ্গে ফুটে ওঠে লিলি, ভেসে বেড়ায় পাপড়ি।',
    palette: ['#4A1F33', '#F1D2CB', '#C29A58'],
    styles: ['floral', 'traditional', 'elegant', 'animated', 'interactive'], premium: true, priceBdt: 499, popularity: 98, addedAt: '2026-11-20',
    envelope: { body: '#E7C3BB', flap: '#DDAFA6', liner: '#4A1F33', seal: '#6B1E37', sealRing: '#4F1428', sealText: '#F1D2CB' },
    stage: { from: '#3A1A2B', to: '#1F0D17', glow: '#E9AFA9' },
    document: royal,
  },
  {
    slug: 'nil-proshanti', number: '০২', name: 'নীল প্রশান্তি', category: 'wedding',
    tagline: 'পাউডার ব্লু · আইভরি · সিলভার',
    description: 'মিনিমাল আভিজাত্যের নীল-আইভরি নিমন্ত্রণ। রুপালি মনোগ্রাম, সরু বর্ডার আর দোদুল্যমান ঝালর একে করেছে শান্ত ও পরিশীলিত।',
    palette: ['#C9DCEA', '#FAF8F2', '#9EA6B4'],
    styles: ['modern', 'minimal', 'elegant', 'animated', 'interactive'], premium: true, priceBdt: 449, popularity: 86, addedAt: '2026-12-01',
    envelope: { body: '#BBD1E2', flap: '#AEC6D9', liner: '#F6F4EE', seal: '#A9AFBA', sealRing: '#8C93A1', sealText: '#FFFFFF' },
    stage: { from: '#22324A', to: '#121C2B', glow: '#C9DCEA' },
    document: serenity,
  },
  {
    slug: 'phulel-prem', number: '০৩', name: 'ফুলেল প্রেম', category: 'wedding',
    tagline: 'বারগান্ডি · আইভরি · কোমল গোলাপি',
    description: 'পকেট-স্টাইলের রোমান্টিক নিমন্ত্রণ। গোলাপের গুচ্ছ, সাটিন ফিতা আর বারগান্ডি পকেটে রাখা অনুষ্ঠানের সব তথ্য।',
    palette: ['#6B1E37', '#F8F1E8', '#E6B4B8'],
    styles: ['floral', 'elegant', 'animated', 'interactive'], premium: false, priceBdt: 0, popularity: 92, addedAt: '2026-11-25',
    envelope: { body: '#F0E4D5', flap: '#E6D6C2', liner: '#6B1E37', seal: '#6B1E37', sealRing: '#4F1428', sealText: '#F6D9DA' },
    stage: { from: '#4A1626', to: '#2A0B15', glow: '#E6B4B8' },
    document: floralLove,
  },
  {
    slug: 'oitijjher-chhoa', number: '০৪', name: 'ঐতিহ্যের ছোঁয়া', category: 'wedding',
    tagline: 'গাঢ় বারগান্ডি · অ্যান্টিক গোল্ড · শ্যাম্পেন',
    description: 'আলপনা-অনুপ্রাণিত সোনালি বর্ডার, গাঁদার মালা আর সিলমোহরে সাজানো ঐতিহ্যবাহী নিমন্ত্রণ। দুই পরিবারের পরিচয়সহ পূর্ণাঙ্গ বিন্যাস।',
    palette: ['#3B1424', '#C6A15C', '#F3E6CF'],
    styles: ['traditional', 'floral', 'elegant', 'animated', 'interactive'], premium: true, priceBdt: 549, popularity: 95, addedAt: '2026-11-18',
    envelope: { body: '#4A1A2C', flap: '#3D1424', liner: '#C6A15C', seal: '#B8914A', sealRing: '#8A6630', sealText: '#3A1322' },
    stage: { from: '#2A0D18', to: '#140509', glow: '#E2C27D' },
    document: heritage,
  },
  {
    slug: 'pannar-abha', number: '০৫', name: 'পান্নার আভা', category: 'wedding',
    tagline: 'এমারেল্ড · সোনালি · আইভরি',
    description: 'গাঢ় পান্না-সবুজ কাগজে সোনালি খিলান ফ্রেম ও সাদা লিলি। আধুনিক অথচ রাজকীয় এক নিমন্ত্রণ।',
    palette: ['#185243', '#D7B56D', '#F4ECD8'],
    styles: ['modern', 'elegant', 'floral', 'animated', 'interactive'], premium: true, priceBdt: 499, popularity: 89, addedAt: '2026-12-05',
    envelope: { body: '#1C5446', flap: '#174639', liner: '#C9A75E', seal: '#C9A75E', sealRing: '#9E7F3E', sealText: '#0C2E25' },
    stage: { from: '#0F3A2F', to: '#061A14', glow: '#D7B56D' },
    document: emerald,
  },
  {
    slug: 'lavender-swapno', number: '০৬', name: 'ল্যাভেন্ডার স্বপ্ন', category: 'wedding',
    tagline: 'ল্যাভেন্ডার · আইভরি · কোমল বেগুনি',
    description: 'ল্যাভেন্ডারের শাখা, সাটিন বো আর সাদা লিলির তোড়ায় সাজানো স্বপ্নময় নিমন্ত্রণ। কোমল রং, ধীর ভেসে চলা পাপড়ি।',
    palette: ['#D8C7EA', '#FAF5EC', '#8F77B5'],
    styles: ['floral', 'modern', 'animated', 'interactive'], premium: false, priceBdt: 0, popularity: 84, addedAt: '2026-12-08',
    envelope: { body: '#C8B4DF', flap: '#BAA4D4', liner: '#F7F1FB', seal: '#8F77B5', sealRing: '#6E5799', sealText: '#F4EEFA' },
    stage: { from: '#3B2D55', to: '#1E1630', glow: '#D8C7EA' },
    document: lavender,
  },
];

export function getWeddingTemplate(slug: string): TemplateMeta | undefined {
  return WEDDING_TEMPLATES.find((t) => t.slug === slug);
}
