import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/destinations/page";
// import SitePage from '../../components/SitePage.jsx';
import db from '../../backend/config/database.js';
import {
  DEFAULT_HERO,
  DEFAULT_BANNER,
  DEFAULT_NAV_THEME,
  DEFAULT_MAP,
  DEFAULT_CTA_STYLES,
  DEFAULT_CTA,
  DEFAULT_WHY_STYLES,
  DEFAULT_WHY_CARD_STYLES,
  DEFAULT_WHY,
  DEFAULT_THEME
} from './defaults';

export const metadata = contentMetadata;
export const dynamic = 'force-dynamic';

export default async function Page() {
    let heroData = null;
    let bannerData = null;
    let navData = null;
    let mapData = null;
    let chaptersData = null;
    let ctaData = null;
    let whyData = null;
    let navThemeData = null;
    let themeData = null;

    try {
        const [settingsRows] = await db.query('SELECT setting_key, setting_value FROM settings WHERE setting_key IN ("destinations_hero", "destinations_banner", "destinations_nav", "destinations_nav_theme", "destinations_map", "destinations_chapters", "destinations_cta", "destinations_why", "destinations_theme")');
        const settings = settingsRows as any[];
        
        const heroSetting = settings.find((s: any) => s.setting_key === 'destinations_hero');
        if (heroSetting) {
            const parsed = JSON.parse(heroSetting.setting_value);
            const mergedStyles = { ...parsed.styles };
            Object.keys(DEFAULT_HERO.styles).forEach(k => {
              mergedStyles[k] = { ...DEFAULT_HERO.styles[k as keyof typeof DEFAULT_HERO.styles], ...(parsed.styles?.[k] || {}) };
            });
            heroData = { ...DEFAULT_HERO, ...parsed, styles: mergedStyles };
        }

        const bannerSetting = settings.find((s: any) => s.setting_key === 'destinations_banner');
        if (bannerSetting) {
            const parsed = JSON.parse(bannerSetting.setting_value);
            const mergedStyles = { ...parsed.styles };
            Object.keys(DEFAULT_BANNER.styles).forEach(k => {
              mergedStyles[k] = { ...DEFAULT_BANNER.styles[k as keyof typeof DEFAULT_BANNER.styles], ...(parsed.styles?.[k] || {}) };
            });
            bannerData = { ...DEFAULT_BANNER, ...parsed, styles: mergedStyles };
        }

        const navSetting = settings.find((s: any) => s.setting_key === 'destinations_nav');
        if (navSetting) navData = JSON.parse(navSetting.setting_value);

        const navThemeSetting = settings.find((s: any) => s.setting_key === 'destinations_nav_theme');
        if (navThemeSetting) {
            const parsed = JSON.parse(navThemeSetting.setting_value);
            navThemeData = {
                section: { ...DEFAULT_NAV_THEME.section, ...(parsed.section || {}) },
                label: { ...DEFAULT_NAV_THEME.label, ...(parsed.label || {}) }
            };
        }

        const mapSetting = settings.find((s: any) => s.setting_key === 'destinations_map');
        if (mapSetting) {
            const parsed = JSON.parse(mapSetting.setting_value);
            const mergedStyles = { ...parsed.styles };
            Object.keys(DEFAULT_MAP.styles).forEach(k => {
              mergedStyles[k] = { ...DEFAULT_MAP.styles[k as keyof typeof DEFAULT_MAP.styles], ...(parsed.styles?.[k] || {}) };
            });
            mapData = { ...DEFAULT_MAP, ...parsed, styles: mergedStyles };
        }

        const chaptersSetting = settings.find((s: any) => s.setting_key === 'destinations_chapters');
        if (chaptersSetting) {
            try {
                chaptersData = JSON.parse(chaptersSetting.setting_value);
            } catch (e) {
                console.error('Error parsing destinations_chapters setting:', e);
            }
        }
        
        const ctaSetting = settings.find((s: any) => s.setting_key === 'destinations_cta');
        if (ctaSetting) {
            const parsed = JSON.parse(ctaSetting.setting_value);
            const mergedStyles = { ...parsed.styles };
            Object.keys(DEFAULT_CTA_STYLES).forEach(k => {
              mergedStyles[k] = { ...DEFAULT_CTA_STYLES[k as keyof typeof DEFAULT_CTA_STYLES], ...(parsed.styles?.[k] || {}) };
            });
            ctaData = { ...DEFAULT_CTA, ...parsed, styles: mergedStyles };
        }

        const whySetting = settings.find((s: any) => s.setting_key === 'destinations_why');
        if (whySetting) {
            const parsed = JSON.parse(whySetting.setting_value);
            const mergedStyles = { ...parsed.styles };
            Object.keys(DEFAULT_WHY_STYLES).forEach(k => {
              mergedStyles[k] = { ...DEFAULT_WHY_STYLES[k as keyof typeof DEFAULT_WHY_STYLES], ...(parsed.styles?.[k] || {}) };
            });
            const mergedCards = (parsed.cards || []).map((card: any) => {
              const mergedCardStyles = { ...card.styles };
              Object.keys(DEFAULT_WHY_CARD_STYLES).forEach(k => {
                mergedCardStyles[k] = { ...DEFAULT_WHY_CARD_STYLES[k as keyof typeof DEFAULT_WHY_CARD_STYLES], ...(card.styles?.[k] || {}) };
              });
              return { ...card, styles: mergedCardStyles };
            });
            whyData = { ...DEFAULT_WHY, ...parsed, styles: mergedStyles, cards: mergedCards };
        }

        const themeSetting = settings.find((s: any) => s.setting_key === 'destinations_theme');
        if (themeSetting) themeData = { ...DEFAULT_THEME, ...JSON.parse(themeSetting.setting_value) };
    } catch (error) {
        console.error('Error fetching destinations data', error);
    }

    return (
        <Content heroData={heroData} bannerData={bannerData} navData={navData} navThemeData={navThemeData} mapData={mapData} chaptersData={chaptersData} ctaData={ctaData} whyData={whyData} themeData={themeData} />
    );
}
