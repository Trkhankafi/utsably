import type { ReactNode } from 'react';
import type { DecorationAsset, DecorationElement } from '@/schemas/invitation';
import {
  Beli, LavenderSprig, LeafBranch, Lily, LilyBouquet, Marigold, MarigoldGarland, Rajanigandha, Rose, RoseCluster, Shiuli,
  type FlowerTone,
} from '@/components/flowers/botanicals';
import {
  BorderBotanicalArch, BorderFine, BorderHeritage, BorderOrnate, CornerFlourish, Divider, MonogramWreath, PetalScatter,
  RibbonBand, SatinBow, Tassel, WaxSeal,
} from '@/components/flowers/ornaments';

/** Lily tone is chosen by name stored in `primary` hex → nearest named tone. */
function lilyTone(primary?: string): FlowerTone {
  switch (primary?.toUpperCase()) {
    case '#F8DCD6': return 'blush';
    case '#EEE5F6': return 'lavender';
    case '#FBF3E4': return 'ivory';
    case '#F4E3BE': return 'gold';
    default: return 'white';
  }
}

/** Bengali display names used by the editor asset panel and layer list. */
export const DECORATION_LABELS: Record<DecorationAsset, string> = {
  lily: 'লিলি', 'lily-bouquet': 'লিলির তোড়া', rajanigandha: 'রজনীগন্ধা', beli: 'বেলি', marigold: 'গাঁদা',
  'marigold-garland': 'গাঁদার মালা', rose: 'গোলাপ', 'rose-cluster': 'গোলাপের গুচ্ছ', shiuli: 'শিউলি',
  'leaf-branch': 'পাতার ডাল', 'lavender-sprig': 'ল্যাভেন্ডার', 'border-ornate': 'অলংকৃত বর্ডার',
  'border-fine': 'সরু বর্ডার', 'border-heritage': 'ঐতিহ্যবাহী বর্ডার', 'border-botanical-arch': 'খিলান ফ্রেম',
  'corner-flourish': 'কোণের নকশা', divider: 'বিভাজক নকশা', 'monogram-wreath': 'মনোগ্রাম মালা', 'wax-seal': 'মোমের সিল',
  tassel: 'ঝালর', 'ribbon-band': 'সাটিন ফিতা', 'satin-bow': 'সাটিন বো', 'petal-scatter': 'ছড়ানো পাপড়ি',
};

export function renderDecoration(el: DecorationElement): ReactNode {
  const { w, h, primary, secondary, accent } = el;
  switch (el.asset) {
    case 'lily': return <Lily tone={lilyTone(primary)} leaf={secondary} />;
    case 'lily-bouquet': return <LilyBouquet tone={lilyTone(primary)} accent={accent} />;
    case 'rajanigandha': return <Rajanigandha flower={primary} bud={secondary} stemColor={accent} />;
    case 'beli': return <Beli color={primary} shade={secondary} />;
    case 'marigold': return <Marigold outer={primary} mid={secondary} />;
    case 'marigold-garland': return <MarigoldGarland a={primary} b={secondary} />;
    case 'rose': return <Rose petal={primary} shade={secondary} heart={accent} />;
    case 'rose-cluster': return <RoseCluster petal={primary} shade={secondary} heart={accent} />;
    case 'shiuli': return <Shiuli petal={primary} tube={secondary} />;
    case 'leaf-branch': return <LeafBranch fill={primary} stem={secondary} />;
    case 'lavender-sprig': return <LavenderSprig flower={primary} deep={secondary} />;
    case 'border-ornate': return <BorderOrnate w={w} h={h} color={primary} inner={secondary} />;
    case 'border-fine': return <BorderFine w={w} h={h} color={primary} />;
    case 'border-heritage': return <BorderHeritage w={w} h={h} color={primary} accent={secondary} />;
    case 'border-botanical-arch': return <BorderBotanicalArch w={w} h={h} color={primary} leaf={secondary} />;
    case 'corner-flourish': return <CornerFlourish color={primary} />;
    case 'divider': return <Divider w={w} h={h} color={primary} />;
    case 'monogram-wreath': return <MonogramWreath color={primary} leaf={secondary} />;
    case 'wax-seal': return <WaxSeal color={primary} ring={secondary} />;
    case 'tassel': return <Tassel color={primary} knot={secondary} />;
    case 'ribbon-band': return <RibbonBand w={w} h={h} color={primary} sheen={secondary} />;
    case 'satin-bow': return <SatinBow color={primary} shade={secondary} />;
    case 'petal-scatter': return <PetalScatter w={w} h={h} color={primary} />;
  }
}
