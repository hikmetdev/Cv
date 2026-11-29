import React, { useId } from 'react';

const artworkMeta = {
  siha: {
    fig: 'FIG. 01',
    codeTr: 'İHA / HSS KAÇINMA · KONSEPT GÖRSELİ',
    codeEn: 'UAV / HSS AVOIDANCE · CONCEPT VISUAL',
    titleTr: 'SAVAŞAN İHA · OTONOM KAÇINMA',
    titleEn: 'COMBAT UAV · AUTONOMOUS AVOIDANCE'
  },
  ika: {
    fig: 'FIG. 02',
    codeTr: 'İKA / ROS2 & LIDAR · KONSEPT GÖRSELİ',
    codeEn: 'UGV / ROS2 & LIDAR · CONCEPT VISUAL',
    titleTr: 'İNSANSIZ KARA ARACI · ÇEVRESEL ALGILAMA',
    titleEn: 'UNMANNED GROUND VEHICLE · PERCEPTION'
  },
  'smart-security': {
    fig: 'FIG. 03',
    codeTr: 'GÖRÜNTÜ İŞLEME / MQTT · KONSEPT ARAYÜZ',
    codeEn: 'VISION / MQTT · CONCEPT UI',
    titleTr: 'AKILLI GÜVENLİK · RT-DETR & BYTETRACK',
    titleEn: 'SMART SECURITY · RT-DETR & BYTETRACK'
  },
  'digital-twin': {
    fig: 'FIG. 04',
    codeTr: 'YKİ / DİJİTAL İKİZ · KONSEPT ŞEMASI',
    codeEn: 'GCS / DIGITAL TWIN · CONCEPT DIAGRAM',
    titleTr: 'DİJİTAL İKİZ YER KONTROL İSTASYONU',
    titleEn: 'DIGITAL TWIN GROUND CONTROL STATION'
  },
  unimaliyet: {
    fig: 'FIG. 05',
    codeTr: 'VERİ ANALİZİ / KARŞILAŞTIRMA · KONSEPT',
    codeEn: 'DATA ANALYTICS / COMPARISON · CONCEPT',
    titleTr: 'ÜNİMALİYET · ŞEHİR & BARINMA ANALİZİ',
    titleEn: 'ÜNİMALİYET · CITY & HOUSING ANALYSIS'
  },
  'ai-copilot': {
    fig: 'FIG. 06',
    codeTr: 'AGENTIC AI / RAG / MCP · SİSTEM ŞEMASI',
    codeEn: 'AGENTIC AI / RAG / MCP · SYSTEM MAP',
    titleTr: 'OPERATÖR KARAR DESTEK AKIŞI',
    titleEn: 'OPERATOR DECISION SUPPORT FLOW'
  },
  'call-center': {
    fig: 'FIG. 07',
    codeTr: 'BACKEND / .NET REST · SİSTEM ŞEMASI',
    codeEn: 'BACKEND / .NET REST · SYSTEM MAP',
    titleTr: 'ÇAĞRI MERKEZİ KATMANLI MİMARİ',
    titleEn: 'CALL CENTER LAYERED ARCHITECTURE'
  },
  accounting: {
    fig: 'FIG. 08',
    codeTr: 'MASAÜSTÜ / SQL · SİSTEM ŞEMASI',
    codeEn: 'DESKTOP / SQL · SYSTEM MAP',
    titleTr: 'MUHASEBE & FİNANS SİSTEM ŞEMASI',
    titleEn: 'ACCOUNTING & FINANCE SYSTEM MAP'
  }
};

export default function ProjectArtwork({ id, lang, compact = false, showCaption = true }) {
  const uid = useId().replace(/:/g, '');
  const meta = artworkMeta[id] || artworkMeta['digital-twin'];
  const isTr = lang === 'tr';
  const code = isTr ? meta.codeTr : meta.codeEn;
  const title = isTr ? meta.titleTr : meta.titleEn;
  const disclosure = isTr
    ? 'KONSEPT GÖRSELİ / ŞEMATİK · GERÇEK SAHA FOTOĞRAFI DEĞİLDİR'
    : 'CONCEPT VISUAL / SCHEMATIC · NOT A FIELD CAPTURE';

  const renderDiagram = () => {
    if (id === 'siha') {
      return (
        <>
          <defs>
            <pattern id={`grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" stroke="#38bdf8" strokeOpacity=".12" strokeWidth="1" />
            </pattern>
            <radialGradient id={`hss-${uid}`}>
              <stop offset="0%" stopColor="#ef4444" stopOpacity=".35" />
              <stop offset="70%" stopColor="#f59e0b" stopOpacity=".14" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#050b16" />
              <stop offset="100%" stopColor="#0b172c" />
            </linearGradient>
          </defs>
          <rect width="640" height="250" rx="12" fill={`url(#sky-${uid})`} />
          <rect width="640" height="250" rx="12" fill={`url(#grid-${uid})`} />

          {/* HSS Threat Bubbles */}
          <circle cx="330" cy="136" r="84" fill={`url(#hss-${uid})`} stroke="#ef4444" strokeOpacity=".65" strokeDasharray="5 5" strokeWidth="1.5" />
          <circle cx="330" cy="136" r="44" fill="rgba(239,68,68,0.16)" stroke="#f87171" strokeOpacity=".8" strokeWidth="1.2" />
          <circle cx="330" cy="136" r="5" fill="#ef4444" />
          <line x1="330" y1="136" x2="390" y2="80" stroke="#f87171" strokeOpacity=".6" strokeWidth="1.2" />

          {/* Dynamic Avoidance Trajectory */}
          <path d="M52 200 C130 165, 190 42, 330 34 C445 28, 505 88, 588 64" fill="none" stroke="#00d4ff" strokeWidth="2.6" strokeDasharray="8 5" />
          <path d="M165 136 L330 136" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 4" />

          {/* Stealth Combat UAV Vector */}
          <g transform="translate(178 96) rotate(-26)">
            <path d="M26 0 L6 -8 L-8 -30 L-15 -30 L-10 -7 L-24 -12 L-22 0 L-24 12 L-10 7 L-15 30 L-8 30 L6 8 Z" fill="#0f1f3d" stroke="#00d4ff" strokeWidth="1.8" />
            <circle cx="8" cy="0" r="2.6" fill="#00d4ff" />
          </g>

          {/* Waypoints & HUD Labels */}
          <circle cx="52" cy="200" r="4" fill="#38bdf8" />
          <circle cx="330" cy="34" r="4" fill="#00d4ff" />
          <circle cx="588" cy="64" r="4" fill="#10b981" />

          <text x="34" y="222">WP-01</text>
          <text x="275" y="23">{isTr ? 'DİNAMİK KAÇINMA ROTASI' : 'DYNAMIC AVOIDANCE PATH'}</text>
          <text x="284" y="160" fill="#fca5a5">{isTr ? 'HSS KISITLI BÖLGE' : 'HSS RESTRICTED ZONE'}</text>
          <text x="536" y="48">WP-TARGET</text>
          <text x="16" y="22" fill="#38bdf8">ARDUPILOT SITL · ROS2 · GAZEBO</text>
        </>
      );
    }

    if (id === 'ika') {
      return (
        <>
          <defs>
            <pattern id={`grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" stroke="#10b981" strokeOpacity=".11" strokeWidth="1" />
            </pattern>
            <radialGradient id={`lidar-${uid}`}>
              <stop offset="0%" stopColor="#10b981" stopOpacity=".24" />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="250" rx="12" fill="#050b14" />
          <rect width="640" height="250" rx="12" fill={`url(#grid-${uid})`} />

          {/* LiDAR Scan Rings */}
          <circle cx="215" cy="142" r="102" fill={`url(#lidar-${uid})`} stroke="#10b981" strokeOpacity=".4" strokeDasharray="4 4" />
          <circle cx="215" cy="142" r="62" fill="none" stroke="#00d4ff" strokeOpacity=".35" />

          {/* LiDAR Rays */}
          {[-0.9, -0.55, -0.2, 0.15, 0.5, 0.85, 1.35, 2.2, -2.1].map((ang, i) => (
            <line
              key={i}
              x1="215"
              y1="142"
              x2={215 + Math.cos(ang) * 96}
              y2={142 + Math.sin(ang) * 96}
              stroke="#10b981"
              strokeOpacity=".35"
              strokeWidth="1"
            />
          ))}

          {/* Obstacles with Costmap Inflation */}
          <rect x="355" y="66" width="58" height="44" rx="5" fill="#172438" stroke="#f59e0b" strokeDasharray="4 3" />
          <rect x="364" y="75" width="40" height="26" rx="3" fill="#253650" stroke="#f59e0b" />
          <rect x="425" y="150" width="66" height="48" rx="5" fill="#172438" stroke="#ef4444" strokeDasharray="4 3" />
          <rect x="435" y="160" width="46" height="28" rx="3" fill="#2a2235" stroke="#ef4444" />

          {/* Autonomous Path around obstacles */}
          <path d="M215 142 C295 142, 320 136, 385 130 C450 124, 500 100, 580 86" fill="none" stroke="#00d4ff" strokeWidth="2.5" strokeDasharray="7 5" />

          {/* UGV 4x4 Chassis */}
          <g transform="translate(215 142) rotate(-8)">
            <rect x="-26" y="-16" width="52" height="32" rx="6" fill="#0d1b2e" stroke="#10b981" strokeWidth="2" />
            <rect x="-22" y="-22" width="14" height="6" rx="2" fill="#1e293b" stroke="#38bdf8" />
            <rect x="8" y="-22" width="14" height="6" rx="2" fill="#1e293b" stroke="#38bdf8" />
            <rect x="-22" y="16" width="14" height="6" rx="2" fill="#1e293b" stroke="#38bdf8" />
            <rect x="8" y="16" width="14" height="6" rx="2" fill="#1e293b" stroke="#38bdf8" />
            <circle cx="0" cy="0" r="8" fill="#061224" stroke="#00d4ff" strokeWidth="1.6" />
            <line x1="0" y1="0" x2="10" y2="-4" stroke="#10b981" strokeWidth="2" />
          </g>

          <circle cx="580" cy="86" r="4.5" fill="#10b981" />
          <text x="16" y="22">ROS2 /cmd_vel · 360° LIDAR · GAZEBO</text>
          <text x="356" y="58">{isTr ? 'ENGEL COSTMAP' : 'OBSTACLE COSTMAP'}</text>
          <text x="518" y="72">{isTr ? 'HEDEF NOKTA' : 'NAV GOAL'}</text>
        </>
      );
    }

    if (id === 'smart-security') {
      const cams = [
        { x: 18, y: 34, label: 'CAM-01 · GATE', box: [42, 22, 46, 52], track: 'ID#04 · PERSON', color: '#00d4ff' },
        { x: 222, y: 34, label: 'CAM-02 · PERIMETER', box: [86, 28, 52, 46], track: 'ID#11 · ROI ALERT', color: '#f59e0b' },
        { x: 18, y: 138, label: 'CAM-03 · CORRIDOR', box: [28, 24, 38, 48], track: 'ID#07 · NORMAL', color: '#10b981' },
        { x: 222, y: 138, label: 'CAM-04 · YARD', box: [70, 20, 62, 44], track: 'ID#19 · VEHICLE', color: '#38bdf8' }
      ];
      return (
        <>
          <rect width="640" height="250" rx="12" fill="#050a15" />
          <text x="18" y="22">MULTI-CAM DESKTOP MONITOR · RT-DETR / YOLO + BYTETRACK</text>
          {cams.map(cam => (
            <g key={cam.label} transform={`translate(${cam.x} ${cam.y})`}>
              <rect width="192" height="92" rx="6" fill="#0b1526" stroke="rgba(56,189,248,0.28)" />
              <text x="8" y="14" fontSize="8">{cam.label}</text>
              <rect x={cam.box[0]} y={cam.box[1]} width={cam.box[2]} height={cam.box[3]} fill="none" stroke={cam.color} strokeWidth="1.6" />
              <path d={`M${cam.box[0] - 18} ${cam.box[1] + cam.box[3]} Q${cam.box[0]} ${cam.box[1] + 20} ${cam.box[0] + 10} ${cam.box[1] + 12}`} fill="none" stroke={cam.color} strokeDasharray="3 3" />
              <text x={cam.box[0]} y={cam.box[1] - 4} fill={cam.color}>{cam.track}</text>
            </g>
          ))}
          {/* Right Pipeline / MQTT Stream Panel */}
          <rect x="432" y="34" width="190" height="196" rx="8" fill="#091324" stroke="#00d4ff" strokeOpacity=".35" />
          <text x="444" y="54">PIPELINE &amp; MQTT</text>
          {[
            ['1. RT-DETR / YOLO', 'Object Detection', 72],
            ['2. ByteTrack MOT', 'Persistent Track ID', 110],
            ['3. Behavior Engine', 'ROI & Dwell Analysis', 148],
            ['4. MQTT Broker', 'security/events/alert', 186]
          ].map(([titleTxt, subTxt, yPos]) => (
            <g key={titleTxt}>
              <rect x="444" y={yPos} width="166" height="30" rx="5" fill="#112038" stroke="rgba(56,189,248,0.25)" />
              <text x="452" y={yPos + 13}>{titleTxt}</text>
              <text x="452" y={yPos + 24} fill="#7dd3fc">{subTxt}</text>
            </g>
          ))}
        </>
      );
    }

    if (id === 'digital-twin') {
      return (
        <>
          <defs>
            <pattern id={`grid-${uid}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="#38bdf8" strokeOpacity=".1" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="250" rx="12" fill="#060c1a" />
          <rect width="640" height="250" rx="12" fill={`url(#grid-${uid})`} />

          {/* Left: Digital Twin Viewport */}
          <rect x="18" y="28" width="380" height="196" rx="8" fill="#0a1426" stroke="#38bdf8" strokeOpacity=".35" />
          <text x="30" y="46">DIGITAL TWIN 3D SYNC // ARDUPILOT + SIM</text>
          <ellipse cx="208" cy="138" rx="120" ry="44" fill="none" stroke="#00d4ff" strokeOpacity=".3" strokeDasharray="5 5" />
          <path d="M180 126 L208 114 L244 126 L208 148 Z" fill="#0f2544" stroke="#00d4ff" strokeWidth="1.8" />
          <path d="M90 185 Q170 110 210 128 T335 88" fill="none" stroke="#10b981" strokeWidth="2" />
          <text x="30" y="210">ALT: SYNC · HDG: SYNC · SIM ↔ GCS LINK</text>

          {/* Right: LLM Copilot Panel */}
          <rect x="414" y="28" width="208" height="196" rx="8" fill="#0c182d" stroke="#00d4ff" strokeOpacity=".45" />
          <text x="426" y="48">LLM COPILOT YKİ</text>
          <rect x="426" y="64" width="184" height="44" rx="5" fill="#132542" stroke="rgba(56,189,248,0.28)" />
          <text x="434" y="82">{isTr ? 'TELEMETRİ BAĞLAMI' : 'TELEMETRY CONTEXT'}</text>
          <text x="434" y="98">MAVLink + Sim State</text>
          <rect x="426" y="118" width="184" height="44" rx="5" fill="#132542" stroke="rgba(0,212,255,0.4)" />
          <text x="434" y="136">{isTr ? 'LLM KARAR DESTEĞİ' : 'LLM DECISION SUPPORT'}</text>
          <text x="434" y="152">{isTr ? 'Rota & Anomali Önerisi' : 'Route & Anomaly Advice'}</text>
          <rect x="426" y="172" width="184" height="38" rx="5" fill="#102a2e" stroke="#10b981" strokeOpacity=".5" />
          <text x="434" y="195">{isTr ? 'OPERATÖR ONAY AKIŞI' : 'OPERATOR ACTION FLOW'}</text>
        </>
      );
    }

    if (id === 'unimaliyet') {
      const bars = [
        ['CITY A', 148, '#00d4ff'],
        ['CITY B', 118, '#38bdf8'],
        ['CITY C', 94, '#10b981'],
        ['CITY D', 130, '#60a5fa']
      ];
      return (
        <>
          <rect width="640" height="250" rx="12" fill="#060c19" />
          <text x="20" y="24">ÜNİMALİYET · {isTr ? 'ŞEHİR & BARINMA MALİYET ANALİZİ' : 'CITY & HOUSING COST ANALYTICS'}</text>

          {/* Left Chart Card */}
          <rect x="20" y="38" width="330" height="190" rx="8" fill="#0c1629" stroke="rgba(56,189,248,0.3)" />
          <text x="34" y="58">{isTr ? 'AYLIK GİDER KARŞILAŞTIRMASI' : 'MONTHLY EXPENSE COMPARISON'}</text>
          {bars.map(([lbl, w, col], idx) => {
            const y = 76 + idx * 36;
            return (
              <g key={lbl}>
                <text x="34" y={y + 14}>{lbl}</text>
                <rect x="95" y={y} width="230" height="20" rx="4" fill="#13233d" />
                <rect x="95" y={y} width={w} height="20" rx="4" fill={col} fillOpacity=".82" />
              </g>
            );
          })}

          {/* Right Cost Breakdown */}
          <rect x="366" y="38" width="254" height="190" rx="8" fill="#0c1629" stroke="rgba(0,212,255,0.3)" />
          <text x="380" y="58">{isTr ? 'HESAPLAMA KATEGORİLERİ' : 'COST BASKET LAYERS'}</text>
          {[
            [isTr ? 'Barınma (KYK / Kira)' : 'Housing (Dorm / Rent)', 76],
            [isTr ? 'Ulaşım & Şehir İçi' : 'Local Transit', 114],
            [isTr ? 'Temel Yaşam Sepeti' : 'Living & Food Basket', 152],
            [isTr ? 'Açık Veri Kaynakları' : 'Structured Data Sources', 190]
          ].map(([txt, y]) => (
            <g key={txt}>
              <rect x="380" y={y} width="226" height="28" rx="5" fill="#142642" stroke="rgba(56,189,248,0.22)" />
              <circle cx="394" cy={y + 14} r="4" fill="#00d4ff" />
              <text x="406" y={y + 18}>{txt}</text>
            </g>
          ))}
        </>
      );
    }

    const architectureRows = id === 'ai-copilot'
      ? (isTr ? [['TELEMETRİ', 48], ['YOLO / VLM', 196], ['RAG / REACT', 344], ['MCP / PYQT', 492]] : [['TELEMETRY', 48], ['YOLO / VLM', 196], ['RAG / REACT', 344], ['MCP / PYQT', 492]])
      : id === 'call-center'
        ? (isTr ? [['İSTEMCİ UI', 64], ['.NET REST API', 256], ['SQL VERİ', 448]] : [['CLIENT UI', 64], ['.NET REST API', 256], ['SQL DB', 448]])
        : (isTr ? [['MASAÜSTÜ UI', 64], ['C# İŞ KURALI', 256], ['SQL VERİ', 448]] : [['DESKTOP UI', 64], ['C# LOGIC', 256], ['SQL STORE', 448]]);

    return (
      <>
        <defs>
          <pattern id={`grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#38bdf8" strokeOpacity=".1" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="250" rx="12" fill="#060c19" />
        <rect width="640" height="250" rx="12" fill={`url(#grid-${uid})`} />
        <path d="M104 125H536" stroke="#00d4ff" strokeOpacity=".55" strokeWidth="2" strokeDasharray="5 6" />
        {architectureRows.map(([name, x]) => (
          <g key={name}>
            <rect x={x} y="82" width="116" height="86" rx="8" fill="#101f38" stroke="#38bdf8" strokeOpacity=".6" />
            <circle cx={x + 58} cy="105" r="5" fill="#10b981" />
            <text x={x + 58} y="140" textAnchor="middle">{name}</text>
          </g>
        ))}
      </>
    );
  };

  return (
    <div className={`project-artwork ${compact ? 'compact' : ''}`} role="img" aria-label={`${title}. ${disclosure}`}>
      {id === 'ika' || id === 'siha' ? (
        <img
          className="project-artwork-image"
          src={`${process.env.PUBLIC_URL}/${id === 'ika' ? '1' : '2'}.png`}
          alt={isTr
            ? (id === 'ika' ? 'İKA Gazebo simülasyonu, telemetri ve LiDAR arayüzleri' : 'SİHA Gazebo uçuş simülasyonu, yer kontrol ve telemetri arayüzleri')
            : (id === 'ika' ? 'UGV Gazebo simulation, telemetry, and LiDAR interfaces' : 'UAV Gazebo flight simulation, ground control, and telemetry interfaces')}
        />
      ) : (
        <>
          <div className="artwork-topline">
            <span>{code}</span>
            <span>{meta.fig}</span>
          </div>
          <svg viewBox="0 0 640 250" aria-hidden="true" focusable="false">
            {renderDiagram()}
          </svg>
        </>
      )}
      {showCaption && <div className="artwork-caption">{disclosure}</div>}
    </div>
  );
}
