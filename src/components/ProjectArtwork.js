import React, { useId } from 'react';

const artworkKinds = {
  siha: { code: 'UAV / FLIGHT PLANNING', codeTr: 'İHA / UÇUŞ PLANLAMA', title: 'COMBAT UAV · CONCEPT DIAGRAM', titleTr: 'SAVAŞAN İHA · KAVRAM ŞEMASI' },
  ika: { code: 'UGV / ROS2 NAVIGATION', codeTr: 'İKA / ROS2 SEYRÜSEFER', title: 'GROUND ROBOT · CONCEPT DIAGRAM', titleTr: 'KARA ROBOTU · KAVRAM ŞEMASI' },
  'digital-twin': { code: 'GCS / DIGITAL TWIN', codeTr: 'YKİ / DİJİTAL İKİZ', title: 'GROUND STATION · SYSTEM MAP', titleTr: 'YER KONTROLÜ · SİSTEM ŞEMASI' },
  'ai-copilot': { code: 'AI / OPERATOR SUPPORT', codeTr: 'AI / OPERATÖR DESTEĞİ', title: 'AI PIPELINE · SYSTEM MAP', titleTr: 'AI AKIŞI · SİSTEM ŞEMASI' },
  'call-center': { code: 'BACKEND / REST API', codeTr: 'BACKEND / REST API', title: 'ENTERPRISE SOFTWARE · SYSTEM MAP', titleTr: 'KURUMSAL YAZILIM · SİSTEM ŞEMASI' },
  accounting: { code: 'DESKTOP / SQL', codeTr: 'MASAÜSTÜ / SQL', title: 'BUSINESS SOFTWARE · SYSTEM MAP', titleTr: 'İŞ YAZILIMI · SİSTEM ŞEMASI' }
};

export default function ProjectArtwork({ id, lang, compact = false, showCaption = true }) {
  const instanceId = useId().replace(/:/g, '');
  const meta = artworkKinds[id] || artworkKinds['digital-twin'];
  const title = lang === 'tr' ? meta.titleTr : meta.title;
  const code = lang === 'tr' ? meta.codeTr : meta.code;
  const label = lang === 'tr' ? 'Şematik konsept illüstrasyonu; test ekran görüntüsü değildir.' : 'Schematic concept illustration; not a test screenshot.';
  const architectureRows = id === 'digital-twin'
    ? (lang === 'tr' ? [['UÇUŞ VERİSİ', 70], ['SİMÜLASYON', 260], ['YKİ / ARAYÜZ', 450]] : [['FLIGHT DATA', 70], ['SIMULATION', 260], ['GCS / UI', 450]])
    : id === 'ai-copilot'
      ? (lang === 'tr' ? [['TELEMETRİ', 55], ['GÖRÜNTÜ', 200], ['RAG / LLM', 345], ['OPERATÖR', 490]] : [['TELEMETRY', 55], ['VISION', 200], ['RAG / LLM', 345], ['OPERATOR', 490]])
      : id === 'call-center'
        ? (lang === 'tr' ? [['İSTEMCİ', 70], ['REST API', 260], ['SQL VERİ', 450]] : [['CLIENT', 70], ['REST API', 260], ['SQL DB', 450]])
        : (lang === 'tr' ? [['KULLANICI', 70], ['UYGULAMA', 260], ['SQL VERİ', 450]] : [['USER UI', 70], ['APPLICATION', 260], ['SQL STORE', 450]]);
  return (
    <div className={`project-artwork ${compact ? 'compact' : ''}`} role="img" aria-label={`${title}. ${label}`}>
      <div className="artwork-topline"><span>{code}</span><span>FIG. 0{id === 'siha' ? 1 : id === 'ika' ? 2 : id === 'digital-twin' ? 3 : id === 'ai-copilot' ? 4 : id === 'call-center' ? 5 : 6}</span></div>
      <svg viewBox="0 0 640 250" aria-hidden="true" focusable="false">
        <defs>
          <pattern id={`grid-${id}-${instanceId}`} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="1" /></pattern>
          <radialGradient id={`radar-${id}-${instanceId}`}><stop stopColor="#398fe5" stopOpacity=".12" /><stop offset="1" stopColor="#398fe5" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="640" height="250" rx="12" fill={`url(#grid-${id}-${instanceId})`} />
        {(id === 'siha' || id === 'ika') ? <>
          <circle cx="315" cy="126" r="88" fill={`url(#radar-${id}-${instanceId})`} stroke="#398fe5" strokeOpacity=".35" strokeDasharray="4 6" />
          <circle cx="315" cy="126" r="55" fill="none" stroke="#93a8c0" strokeOpacity=".28" />
          <path d="M62 195 C145 48 250 57 315 126 S465 212 570 60" fill="none" stroke="#68a9ef" strokeWidth="2" strokeDasharray="7 7" />
          <path d={id === 'siha' ? 'M126 72 L151 112 L207 126 L151 140 L126 180 L113 140 L72 126 L113 112 Z' : 'M0 0'} transform={id === 'siha' ? undefined : 'translate(0 0)'} fill={id === 'siha' ? '#398fe5' : 'none'} />
          {id === 'ika' && <g transform="translate(470 126)" fill="#1b293b" stroke="#7fb8ef" strokeWidth="3"><rect x="-34" y="-21" width="68" height="42" rx="8"/><circle cx="-36" cy="-24" r="9"/><circle cx="36" cy="-24" r="9"/><circle cx="-36" cy="24" r="9"/><circle cx="36" cy="24" r="9"/><circle r="7" fill="#398fe5"/></g>}
          <circle cx="315" cy="126" r="5" fill="#f1b863" />
          <text x="330" y="119">{id === 'siha' ? (lang === 'tr' ? 'HSS BÖLGESİ' : 'HSS ZONE') : (lang === 'tr' ? 'SENSÖR ALANI' : 'SENSOR FIELD')}</text>
          <text x="64" y="222">{lang === 'tr' ? 'ROTA NOKTASI A' : 'WAYPOINT A'}</text><text x="482" y="45">{lang === 'tr' ? 'ROTA NOKTASI B' : 'WAYPOINT B'}</text>
        </> : <>
          <path d="M110 124H530" stroke="#398fe5" strokeOpacity=".6" strokeWidth="2" strokeDasharray="5 6" />
          {architectureRows.map(([name, x]) => (
            <g key={name}>
              <rect x={x} y="82" width="112" height="84" rx="8" fill="#1b293b" stroke="#398fe5" strokeOpacity=".65" />
              <circle cx={x + 56} cy="104" r="5" fill="#68b99a" />
              <text x={x + 56} y="137" textAnchor="middle">{name}</text>
            </g>
          ))}
        </>}
      </svg>
      {showCaption && <div className="artwork-caption">{lang === 'tr' ? 'ŞEMATİK GÖRSEL · PERFORMANS SONUCU GÖSTERMEZ' : 'SCHEMATIC VISUAL · NO PERFORMANCE CLAIM'}</div>}
    </div>
  );
}
