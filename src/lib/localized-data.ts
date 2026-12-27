import type { Locale } from '@/lib/i18n';
import { CLUSTERS, type ClusterData } from '@/data/clusters';
import { SECTORS_22_PLUS_4, type SectorEntry } from '@/data/sectors';
import { SIMULATIONS, type SimulationScenario } from '@/data/simulations';
import { ARTICLES, ARTICLE_ROADMAP_68, type ArticleData, type RoadmapArticleItem } from '@/data/articles';

import enClusters from '@/data/i18n-content/en/clusters.json';
import zhClusters from '@/data/i18n-content/zh/clusters.json';
import arClusters from '@/data/i18n-content/ar/clusters.json';
import jaClusters from '@/data/i18n-content/ja/clusters.json';
import koClusters from '@/data/i18n-content/ko/clusters.json';
import viClusters from '@/data/i18n-content/vi/clusters.json';
import esClusters from '@/data/i18n-content/es/clusters.json';
import ptClusters from '@/data/i18n-content/pt/clusters.json';

import enSectors from '@/data/i18n-content/en/sectors.json';
import zhSectors from '@/data/i18n-content/zh/sectors.json';
import arSectors from '@/data/i18n-content/ar/sectors.json';
import jaSectors from '@/data/i18n-content/ja/sectors.json';
import koSectors from '@/data/i18n-content/ko/sectors.json';
import viSectors from '@/data/i18n-content/vi/sectors.json';
import esSectors from '@/data/i18n-content/es/sectors.json';
import ptSectors from '@/data/i18n-content/pt/sectors.json';

import enSims from '@/data/i18n-content/en/simulations.json';
import zhSims from '@/data/i18n-content/zh/simulations.json';
import arSims from '@/data/i18n-content/ar/simulations.json';
import jaSims from '@/data/i18n-content/ja/simulations.json';
import koSims from '@/data/i18n-content/ko/simulations.json';
import viSims from '@/data/i18n-content/vi/simulations.json';
import esSims from '@/data/i18n-content/es/simulations.json';
import ptSims from '@/data/i18n-content/pt/simulations.json';

import enArticles from '@/data/i18n-content/en/articles.json';
import zhArticles from '@/data/i18n-content/zh/articles.json';
import arArticles from '@/data/i18n-content/ar/articles.json';
import jaArticles from '@/data/i18n-content/ja/articles.json';
import koArticles from '@/data/i18n-content/ko/articles.json';
import viArticles from '@/data/i18n-content/vi/articles.json';
import esArticles from '@/data/i18n-content/es/articles.json';
import ptArticles from '@/data/i18n-content/pt/articles.json';

const CLUSTERS_BY_LOCALE: Partial<Record<Locale, any[]>> = {
  en: enClusters,
  zh: zhClusters,
  ar: arClusters,
  ja: jaClusters,
  ko: koClusters,
  vi: viClusters,
  es: esClusters,
  pt: ptClusters,
};

const SECTORS_BY_LOCALE: Partial<Record<Locale, any[]>> = {
  en: enSectors,
  zh: zhSectors,
  ar: arSectors,
  ja: jaSectors,
  ko: koSectors,
  vi: viSectors,
  es: esSectors,
  pt: ptSectors,
};

const SIMS_BY_LOCALE: Partial<Record<Locale, any[]>> = {
  en: enSims,
  zh: zhSims,
  ar: arSims,
  ja: jaSims,
  ko: koSims,
  vi: viSims,
  es: esSims,
  pt: ptSims,
};

const ARTICLES_BY_LOCALE: Partial<Record<Locale, any>> = {
  en: enArticles,
  zh: zhArticles,
  ar: arArticles,
  ja: jaArticles,
  ko: koArticles,
  vi: viArticles,
  es: esArticles,
  pt: ptArticles,
};

export function getLocalizedClusters(locale: Locale): ClusterData[] {
  const overrides = CLUSTERS_BY_LOCALE[locale];
  if (!overrides) return CLUSTERS;

  return CLUSTERS.map((base) => {
    const tr = overrides.find((o) => o.code === base.code);
    if (!tr) return base;
    return {
      ...base,
      layerTag: tr.layerTag || base.layerTag,
      shortDesc: tr.shortDesc || base.shortDesc,
      coreService: tr.coreService || base.coreService,
      technicalPoints: tr.technicalPoints || base.technicalPoints,
      qaList: tr.qaList?.length ? tr.qaList : base.qaList,
      officialLinks: base.officialLinks.map((link, i) => ({
        ...link,
        label: tr.officialLinksLabels?.[i] || link.label,
      })),
      ecosystemLinks: base.ecosystemLinks.map((link, i) => ({
        ...link,
        label: tr.ecosystemLinksLabels?.[i] || link.label,
      })),
      simulationLabel: tr.simulationLabel || base.simulationLabel,
    };
  });
}

export function getLocalizedClusterBySlug(locale: Locale, slug: string): ClusterData | undefined {
  return getLocalizedClusters(locale).find((c) => c.slug === slug);
}

export function getLocalizedSectors(locale: Locale): SectorEntry[] {
  const overrides = SECTORS_BY_LOCALE[locale];
  if (!overrides) return SECTORS_22_PLUS_4;

  return SECTORS_22_PLUS_4.map((base) => {
    const tr = overrides.find((o) => o.id === base.id);
    if (!tr) return base;
    return {
      ...base,
      name: tr.name || base.name,
      legalBasis: tr.legalBasis || base.legalBasis,
      notes: tr.notes || base.notes,
    };
  });
}

export function getLocalizedSimulations(locale: Locale): SimulationScenario[] {
  const overrides = SIMS_BY_LOCALE[locale];
  if (!overrides) return SIMULATIONS;

  return SIMULATIONS.map((base) => {
    const tr = overrides.find((o) => o.code === base.code);
    if (!tr) return base;
    return {
      ...base,
      title: tr.title || base.title,
      complexity: tr.complexity || base.complexity,
      totalTime: tr.totalTime || base.totalTime,
      focusSummary: tr.focusSummary || base.focusSummary,
      relatedClusterLabel: tr.relatedClusterLabel || base.relatedClusterLabel,
      steps: base.steps.map((step) => {
        const ts = tr.steps?.find((s: any) => s.num === step.num);
        if (!ts) return step;
        return {
          ...step,
          shortLabel: ts.shortLabel || step.shortLabel,
          title: ts.title || step.title,
          narrative: ts.narrative || step.narrative,
          regulation: ts.regulation || step.regulation,
          sla: ts.sla || step.sla,
          redFlag: ts.redFlag || step.redFlag,
          checklist: ts.checklist?.length ? ts.checklist : step.checklist,
          decision: step.decision
            ? {
                prompt: ts.decisionPrompt || step.decision.prompt,
                options: step.decision.options.map((opt) => {
                  const to = ts.decisionOptions?.find((o: any) => o.id === opt.id);
                  if (!to) return opt;
                  return {
                    ...opt,
                    label: to.label || opt.label,
                    outcomeTitle: to.outcomeTitle || opt.outcomeTitle,
                    outcomeText: to.outcomeText || opt.outcomeText,
                    extraSla: to.extraSla ?? opt.extraSla,
                  };
                }),
              }
            : undefined,
        };
      }),
    };
  });
}

export function getLocalizedSimulationBySlug(locale: Locale, slug: string): SimulationScenario | undefined {
  return getLocalizedSimulations(locale).find((s) => s.slug === slug);
}

export function getLocalizedArticles(locale: Locale): ArticleData[] {
  const trBundle = ARTICLES_BY_LOCALE[locale];
  if (!trBundle?.articles) return ARTICLES;

  return ARTICLES.map((base) => {
    const tr = trBundle.articles.find((a: any) => a.slug === base.slug);
    if (!tr) return base;
    return {
      ...base,
      layerLabel: tr.layerLabel || base.layerLabel,
      title: tr.title || base.title,
      standfirst: tr.standfirst || base.standfirst,
      reviewer: tr.reviewer || base.reviewer,
      readTime: tr.readTime || base.readTime,
      executiveBrief: tr.executiveBrief || base.executiveBrief,
      macroStats: tr.macroStats?.length ? tr.macroStats : base.macroStats,
      comparisonTable: tr.comparisonTable || base.comparisonTable,
      sections: tr.sections?.length ? tr.sections : base.sections,
      caseStudy: tr.caseStudy || base.caseStudy,
      faqs: tr.faqs?.length ? tr.faqs : base.faqs,
      officialLinks: base.officialLinks.map((link, i) => ({
        ...link,
        label: tr.officialLinksLabels?.[i] || link.label,
      })),
      relatedSimulationLabel: tr.relatedSimulationLabel || base.relatedSimulationLabel,
      nextArticleTitle: tr.nextArticleTitle || base.nextArticleTitle,
    };
  });
}

export function getLocalizedArticleBySlug(locale: Locale, slug: string): ArticleData | undefined {
  return getLocalizedArticles(locale).find((a) => a.slug === slug);
}

export function getLocalizedRoadmap68(locale: Locale): RoadmapArticleItem[] {
  const trBundle = ARTICLES_BY_LOCALE[locale];
  if (!trBundle?.roadmap68) return ARTICLE_ROADMAP_68;

  return ARTICLE_ROADMAP_68.map((base) => {
    const tr = trBundle.roadmap68.find((r: any) => r.num === base.num);
    if (!tr) return base;
    return { ...base, title: tr.title || base.title };
  });
}
