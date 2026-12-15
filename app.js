/**
 * AGORÀ — Laboratorio Virtuale
 * Architettura Monopagina ad Onde Sonore Concentriche
 * Moodboard: Deep Obsidian Navy & Spectral Wave Glow (Cyan, Teal, Amber)
 * 
 * Caratteristiche:
 *  - Rendering multifilamento armonico ispirato alle onde di risonanza a corda
 *  - Cerchi aperti con testo spettrale che li completa e respiro laterale
 *  - Passaggio del mouse: increspatura multifilo ondulata e modulazione sonora
 *  - Hover / Stazionamento: pulsazione in-out del raggio ed espansione del bagliore
 *  - Hit area trasparenti allargate a 34px: nessun blocco, click e hover istantanei
 */

(function () {
  'use strict';

  // Posizionamenti predefiniti per ritagli circolari decentrati
  const IMAGE_POSITION = Object.freeze({
    DEFAULT: '50% 50%',
    SPHERICAL_HARMONICS: '60.5% 50%',
    RIMINI_DODECAHEDRON: '28% 50%',
    TRESIGALLO_RIG: '0% 50%',
    DODECAHEDRON_CLOSEUP: '50% 0%',
    SPHERICAL_SOURCE_32: '73% 50%'
  });

  // Zoom e traslazione (in % del riquadro) per centrare soggetti ai margini del fotogramma.
  // Valori calcolati dalla posizione del dispositivo nella foto originale, mantenendo
  // il bordo dell'immagine fuori dal cerchio per evitare spicchi vuoti.
  const IMAGE_FRAME = Object.freeze({
    DODECAHEDRON_CLOSEUP: Object.freeze({
      position: IMAGE_POSITION.DODECAHEDRON_CLOSEUP,
      scale: '3',
      translate: '100% 47%'
    }),
    TRESIGALLO_RIG: Object.freeze({
      position: IMAGE_POSITION.TRESIGALLO_RIG,
      scale: '2',
      translate: '50% -39%'
    })
  });

  // Tipologie multimediali e categorie filtro della Gallery
  const MEDIA_TYPE = Object.freeze({
    IMAGE: 'image',
    VIDEO: 'video'
  });

  const MEDIA_BADGE = Object.freeze({
    NONE: 'none',
    VIDEO: 'video',
    MAP: 'map'
  });

  const VIDEO_MIME = Object.freeze({
    WEBM: 'video/webm',
    MP4: 'video/mp4'
  });

  const EMILIA_ROMAGNA_MAP_GEOM = Object.freeze({
    SVG_NS: 'http://www.w3.org/2000/svg',
    REGION_PATH: 'M 39.6 79.6 L 34.0 74.4 L 43.1 65.4 L 40.7 58.1 L 33.2 53.5 L 34.1 47.7 L 38.3 45.7 L 44.6 33.3 L 44.0 28.8 L 48.7 23.1 L 58.9 19.7 L 62.9 23.8 L 64.9 21.8 L 63.1 16.8 L 64.6 15.1 L 69.1 20.4 L 74.0 15.2 L 74.6 23.0 L 83.9 27.1 L 87.9 23.9 L 88.8 18.3 L 95.3 23.9 L 96.5 28.0 L 98.2 21.1 L 103.1 24.4 L 105.0 23.5 L 103.1 16.0 L 108.0 14.5 L 107.5 20.4 L 115.2 14.9 L 120.2 21.0 L 119.4 24.3 L 122.7 29.9 L 126.5 29.0 L 127.7 32.7 L 135.6 29.4 L 138.6 32.0 L 141.4 31.1 L 158.1 42.1 L 164.2 39.2 L 167.7 46.0 L 182.6 51.4 L 189.7 48.9 L 196.5 38.8 L 197.4 42.8 L 201.2 37.9 L 203.2 44.9 L 221.0 49.3 L 220.1 50.8 L 226.0 49.3 L 232.5 43.9 L 239.7 44.9 L 241.6 42.8 L 250.5 47.4 L 261.3 44.5 L 264.4 46.6 L 265.9 43.6 L 270.2 42.9 L 282.2 44.4 L 282.6 48.1 L 294.5 46.8 L 304.3 54.7 L 317.9 48.4 L 319.2 43.5 L 326.3 40.3 L 339.9 40.7 L 344.4 38.7 L 354.2 40.3 L 361.8 43.0 L 365.4 48.2 L 368.5 46.0 L 370.4 48.5 L 374.8 49.1 L 380.7 45.8 L 382.8 48.4 L 381.3 51.2 L 382.8 59.2 L 388.1 60.9 L 389.8 66.6 L 393.5 70.2 L 385.4 63.5 L 381.8 63.2 L 377.9 74.0 L 376.6 83.4 L 381.3 102.1 L 382.2 123.5 L 390.1 155.0 L 394.3 164.5 L 408.5 181.8 L 415.3 186.0 L 428.4 201.0 L 435.7 204.0 L 433.1 211.6 L 433.7 219.9 L 427.8 222.7 L 426.9 227.3 L 421.0 227.9 L 417.0 217.4 L 411.6 220.8 L 405.9 218.4 L 405.7 212.1 L 408.4 208.2 L 407.4 200.3 L 395.6 206.1 L 396.0 214.6 L 399.6 214.2 L 402.4 216.7 L 400.3 219.8 L 395.1 219.5 L 393.6 228.6 L 381.8 232.2 L 381.6 237.0 L 372.9 238.6 L 371.2 242.4 L 367.8 237.6 L 357.6 241.0 L 354.8 238.3 L 347.1 237.5 L 339.1 231.9 L 338.3 229.1 L 330.3 230.0 L 315.1 218.8 L 315.9 211.6 L 312.1 209.4 L 312.9 206.0 L 307.7 200.4 L 317.8 185.1 L 319.6 178.7 L 311.8 179.0 L 308.4 182.5 L 304.0 179.5 L 300.5 180.7 L 304.1 173.2 L 298.2 171.7 L 295.9 174.1 L 292.6 173.3 L 285.5 167.4 L 285.1 163.1 L 281.6 160.0 L 276.9 166.4 L 272.3 165.8 L 265.4 173.5 L 255.5 174.3 L 262.9 180.1 L 261.1 183.1 L 250.8 180.7 L 238.5 184.2 L 233.1 180.6 L 233.5 176.3 L 222.4 188.7 L 220.3 183.9 L 215.3 182.9 L 204.3 173.8 L 191.6 172.9 L 189.2 179.3 L 185.7 180.1 L 177.8 173.4 L 173.1 162.7 L 166.8 162.1 L 160.6 155.5 L 152.5 152.7 L 146.3 155.3 L 133.7 141.5 L 128.3 142.7 L 117.9 135.6 L 115.7 133.2 L 117.4 127.9 L 113.5 123.5 L 96.0 123.2 L 88.6 133.2 L 89.2 135.6 L 79.3 139.7 L 76.9 132.0 L 70.8 128.0 L 68.8 129.3 L 65.3 127.8 L 56.6 132.4 L 55.8 130.4 L 51.9 130.9 L 55.4 120.7 L 58.6 120.5 L 57.9 108.2 L 50.1 105.6 L 48.1 101.4 L 45.2 105.3 L 40.0 104.4 L 35.9 100.2 L 29.6 101.6 L 29.5 98.3 L 24.3 99.0 L 24.3 87.5 L 30.2 87.4 L 38.7 86.9 L 36.8 84.3 Z',
    VIA_EMILIA_PATH: 'M 81.4 28.0 L 124.0 58.3 L 154.9 68.8 L 189.9 85.4 L 224.1 93.8 L 272.5 118.5 L 315.6 141.5 L 335.1 152.5 L 353.4 162.7 L 377.2 176.2 L 414.7 187.9',
    REF_CITY_X: 272.5,
    REF_CITY_Y: 118.5,
    REF_CITY_LABEL: 'Bologna'
  });

  const CAMPAIGN_CITIES = Object.freeze([
    Object.freeze({
      id: 'parma',
      name: 'Parma',
      scenesCount: '6 scene 3D',
      scenes: 'Piazza Duomo (2 scene), Piazza Garibaldi, Piazzale San Francesco (28 × 50 m, 2 sorgenti × 6 microfoni), Parco Ducale e Lungo Parma – Piazza Ghiaia.',
      openLabel: 'Apri mappa punti San Francesco →',
      circleImage: 'assets/campagna/parma_san_francesco_rilievo.webp',
      circleAlt: 'Rilievo acustico in Piazzale San Francesco a Parma',
      circleCaption: 'Campagna sperimentale in Piazzale San Francesco a Parma: sorgente omnidirezionale e microfoni davanti alla facciata della Chiesa di San Francesco.',
      circlePosition: IMAGE_POSITION.DEFAULT,
      x: 154.9,
      y: 68.8,
      dx: 11,
      dy: -6,
      anchor: 'start',
      lightboxIndex: 0
    }),
    Object.freeze({
      id: 'tresigallo',
      name: 'Tresigallo',
      scenesCount: '1 piazza + Sala WFS',
      scenes: 'Piazza della Repubblica (scena "Chitarra" HOA 3° ordine con Nevaton VR, Brahma 1° ordine e lavalier Røde), Teatro del \'900 e Sala Immersiva AGORÀ.',
      openLabel: 'Apri video Chitarra Live →',
      circleImage: 'assets/campagna/tresigallo_chitarra_live.webp',
      circleAlt: 'Ripresa Ambisonics in Piazza della Repubblica a Tresigallo',
      circleCaption: 'Sessione dal vivo in Piazza della Repubblica a Tresigallo: ripresa Ambisonics di 3° ordine (Nevaton VR, array Brahma e lavalier Røde) davanti alla fontana monumentale.',
      circlePosition: IMAGE_POSITION.DEFAULT,
      x: 336.4,
      y: 66.2,
      dx: -11,
      dy: -4,
      anchor: 'end',
      lightboxIndex: 5
    }),
    Object.freeze({
      id: 'comacchio',
      name: 'Comacchio',
      scenesCount: '1 piazza',
      scenes: 'Piazza Trepponti: rilievo ESS su 9 posizioni (T30 tra 1,4 e 1,9 s), mappa prime riflessioni 0–80 ms, acqua, avifauna e dialetto locale.',
      openLabel: 'Apri mappa Trepponti →',
      circleImage: 'assets/gallery/image32.webp',
      circleAlt: 'Rilievo acustico in Piazza Trepponti a Comacchio',
      circleCaption: 'Rilievo acustico in Piazza Trepponti a Comacchio: misure ESS su 9 posizioni tra i ponti monumentali e i canali storici.',
      circlePosition: IMAGE_POSITION.DEFAULT,
      x: 369.8,
      y: 86.0,
      dx: 12,
      dy: 4,
      anchor: 'start',
      lightboxIndex: 4
    }),
    Object.freeze({
      id: 'faenza',
      name: 'Faenza',
      scenesCount: '1 piazza + Teatro',
      scenes: 'Piazza del Popolo (rilievi sotto i portici storici con sorgente a dodecaedro ed em64) e Teatro Masini (campagne 2020 e 2025).',
      openLabel: 'Apri rilievo Faenza →',
      circleImage: 'assets/gallery/image13.webp',
      circleAlt: 'Rilievi acustici in Piazza del Popolo a Faenza',
      circleCaption: 'Rilievi in Piazza del Popolo a Faenza: il gruppo di ricerca CIRI-EC dell\'Università di Bologna al lavoro sotto i portici storici.',
      circlePosition: IMAGE_POSITION.DEFAULT,
      x: 335.1,
      y: 152.5,
      dx: -11,
      dy: 14,
      anchor: 'end',
      lightboxIndex: 9
    }),
    Object.freeze({
      id: 'rimini',
      name: 'Rimini',
      scenesCount: '2 scene 3D',
      scenes: 'Piazza Cavour (kit completo em64 + KU 100 + Insta360, misure MIMO con decadimento ≈ 1,6 s) e Piazza Tre Martiri.',
      openLabel: 'Apri kit Piazza Cavour →',
      circleImage: 'assets/gallery/image31.webp',
      circleAlt: 'Rilievo acustico in Piazza Cavour a Rimini',
      circleCaption: 'Rilievo in Piazza Cavour a Rimini: microfono sferico Eigenmike em64 (con antivento), telecamera 360° e testa binaurale per la registrazione del soundscape.',
      circlePosition: IMAGE_POSITION.DEFAULT,
      x: 414.7,
      y: 187.9,
      dx: -12,
      dy: 5,
      anchor: 'end',
      lightboxIndex: 2
    })
  ]);

  const GALLERY_CATEGORY = Object.freeze({
    ALL: 'all',
    SQUARES: 'squares',
    TRESIGALLO: 'tresigallo',
    VIDEOS: 'videos'
  });

  const GALLERY_CATEGORY_FILTERS = Object.freeze([
    Object.freeze({ id: GALLERY_CATEGORY.ALL, label: 'Tutti' }),
    Object.freeze({ id: GALLERY_CATEGORY.SQUARES, label: 'Piazze & Rilievi' }),
    Object.freeze({ id: GALLERY_CATEGORY.TRESIGALLO, label: 'Sala Tresigallo' }),
    Object.freeze({ id: GALLERY_CATEGORY.VIDEOS, label: 'Video' })
  ]);

  const BASE_DOCUMENT_TITLE = 'AGORÀ — Laboratorio Virtuale Acustico';

  const SECTION_KEY = Object.freeze({
    LABORATORIO: 'laboratorio',
    TIMELINE: 'timeline',
    GALLERY: 'gallery',
    PARTNERSHIP: 'partnership',
    PUBBLICAZIONI: 'pubblicazioni',
    CREDITS: 'credits'
  });

  const ROUTE_SLUG = Object.freeze({
    PHASE_PREFIX: 'fase-',
    SIMULATOR: 'simulatore',
    SIMULATOR_AMBISONICS: 'simulatore-ambisonics',
    SIMULATOR_WFS: 'simulatore-wfs',
    TIMELINE: 'timeline',
    GALLERY: 'gallery',
    PARTNER: 'partner',
    PUBBLICAZIONI: 'pubblicazioni',
    CREDITI: 'crediti'
  });

  const ROUTE_TYPE = Object.freeze({
    HOME: 'home',
    PHASE: 'phase',
    SECTION: 'section',
    SIMULATOR: 'simulator'
  });

  const SIMULATOR_MODE = Object.freeze({
    PROJECTION: 'projection',
    AMBISONICS: 'ambisonics',
    WFS: 'wfs'
  });

  const SIMULATOR_CONFIG = Object.freeze({
    EMBED_BASE_URL: 'sim/index.html?embed=1',
    STANDALONE_BASE_URL: 'sim/index.html',
    TITLE: 'Simulatore Sala Immersiva — AGORÀ Tresigallo',
    DOCUMENT_TITLE: 'Simulatore Sala Immersiva — AGORÀ',
    EXTERNAL_LABEL: 'Apri a schermo intero ↗',
    FALLBACK_READY_MS: 9000
  });

  const SIM_MSG_TYPE = Object.freeze({
    STATUS: 'agora-sim-status',
    MODE: 'agora-sim-mode',
    AUDIO: 'agora-sim-audio',
    COMMAND: 'agora-sim-command'
  });

  const SIM_STATUS = Object.freeze({
    LOADING: 'loading',
    READY: 'ready',
    DEGRADED: 'degraded'
  });

  const SIM_STAGE = Object.freeze({
    DOWNLOADING: 'downloading',
    BUILDING: 'building'
  });

  const SIM_COMMAND = Object.freeze({
    PAUSE_AUDIO: 'pause-audio',
    SET_MODE: 'set-mode'
  });

  const ROOM_3D_SOURCE_KIND = Object.freeze({
    LOCAL_SIMULATOR: 'local_simulator',
    EXTERNAL: 'external'
  });

  const SIMULATOR_MODE_TO_SLUG = Object.freeze({
    [SIMULATOR_MODE.PROJECTION]: ROUTE_SLUG.SIMULATOR,
    [SIMULATOR_MODE.AMBISONICS]: ROUTE_SLUG.SIMULATOR_AMBISONICS,
    [SIMULATOR_MODE.WFS]: ROUTE_SLUG.SIMULATOR_WFS
  });

  const SLUG_TO_SIMULATOR_MODE = Object.freeze({
    simulatore: SIMULATOR_MODE.PROJECTION,
    sim: SIMULATOR_MODE.PROJECTION,
    'simulatore-proiezione': SIMULATOR_MODE.PROJECTION,
    'simulatore-projection': SIMULATOR_MODE.PROJECTION,
    'simulatore-ambisonics': SIMULATOR_MODE.AMBISONICS,
    'simulatore-wfs': SIMULATOR_MODE.WFS
  });

  const URL_SYNC_MODE = Object.freeze({
    PUSH: 'push',
    REPLACE: 'replace',
    NONE: 'none'
  });

  const PHASE_TRANSITION = Object.freeze({
    FADE: 'fade',
    IMMEDIATE: 'immediate'
  });

  const PHASE_NAV_LABEL = Object.freeze({
    NEXT_PHASE: 'Fase Successiva',
    NEXT_TIMELINE: 'Passa alla Timeline',
    NEXT_TIMELINE_ARIA: 'Passa alla Timeline'
  });

  const BODY_PORTAL_OPEN_CLASS = 'portal-open';
  const PORTAL_MODE_CLASS = Object.freeze({
    GALLERY: 'gallery-mode'
  });

  const SECTION_TO_SLUG = Object.freeze({
    [SECTION_KEY.TIMELINE]: ROUTE_SLUG.TIMELINE,
    [SECTION_KEY.GALLERY]: ROUTE_SLUG.GALLERY,
    [SECTION_KEY.PARTNERSHIP]: ROUTE_SLUG.PARTNER,
    [SECTION_KEY.PUBBLICAZIONI]: ROUTE_SLUG.PUBBLICAZIONI,
    [SECTION_KEY.CREDITS]: ROUTE_SLUG.CREDITI
  });

  const SLUG_TO_SECTION = Object.freeze({
    timeline: SECTION_KEY.TIMELINE,
    gallery: SECTION_KEY.GALLERY,
    galleria: SECTION_KEY.GALLERY,
    partner: SECTION_KEY.PARTNERSHIP,
    partnership: SECTION_KEY.PARTNERSHIP,
    pubblicazioni: SECTION_KEY.PUBBLICAZIONI,
    crediti: SECTION_KEY.CREDITS,
    credits: SECTION_KEY.CREDITS
  });

  const PHASE3_MEDIA_INDEX = Object.freeze({
    PARMA_DUOMO_MAP: 0,
    TREPPONTI_BOUNCE_MAP: 1,
    PARMA_LOUDNESS_CHART: 2
  });

  const INLINE_MEDIA_BTN_CLASS = 'portal-inline-media-btn';

  // -------------------------------------------------------------------------
  // DATI DETTAGLIATI PROGETTO AGORÀ (CIRI-EC Università di Bologna)
  // -------------------------------------------------------------------------
  const LAB_PHASES = [
    {
      num: 1,
      tag: 'Fase 1',
      title: 'Fase 1: Acquisizione 3D e Soundscape',
      body: [
        'La piazza è il luogo d\'incontro per antonomasia, ma per chi ha una disabilità, è fragile o è appena arrivato in una città nuova può restare irraggiungibile. Dopo il progetto SIPARIO dedicato ai teatri storici, AGORÀ nasce con il sostegno dei fondi europei PR FESR Emilia-Romagna per custodire la voce delle piazze e portarla a chi non può andarci.',
        'Per farlo, prima bisogna ascoltare: nella prima fase le piazze vengono digitalizzate registrandone sia la geometria che i suoni realmente presenti. I ricercatori hanno condotto una campagna sperimentale in 5 città dell\'Emilia-Romagna (Parma, Rimini, Faenza, Comacchio e Tresigallo), registrando il soundscape di 11 piazze storiche insieme a rilievi comparativi in teatri storici e in camera anecoica.',
        'Al centro di ogni piazza il kit di acquisizione integra microfono sferico Eigenmike em64 (64 capsule), camera 360° in 8K, testa binaurale Neumann KU 100, microfono Sennheiser Ambeo e microfono omnidirezionale Behringer ECM-8000.'
      ],
      image: 'assets/gallery/image31.webp',
      imageCaption: 'Rilievo in Piazza Cavour a Rimini: microfono sferico Eigenmike em64 (con antivento), telecamera 360° e testa binaurale per la registrazione del soundscape.',
      hasCampaignMap: true,
      soundscapeSample: {
        tag: 'Estratto Soundscape · Rimini',
        meta: 'Piazza Cavour · Stereo 48 kHz · 0:30',
        caption: 'Estratto di 30 secondi del paesaggio sonoro registrato in Piazza Cavour a Rimini (consigliato l\'ascolto in cuffia).',
        webmSrc: 'assets/audio/rimini_soundscape_excerpt.webm?v=2',
        m4aSrc: 'assets/audio/rimini_soundscape_excerpt.m4a?v=2',
        durationSec: 30
      },
      mediaStripTag: 'Mappe & Foto sul Campo · 5 Città',
      mediaActionLabel: 'Mappe & Foto',
      mediaLightboxTag: 'Campagna Sperimentale · Fase 1',
      mediaGallery: [
        {
          title: 'Parma, Piazzale San Francesco · Mappa Punti IR',
          shortLabel: 'Mappa Parma',
          badge: MEDIA_BADGE.MAP,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/parma_san_francesco_mappa_punti.webp',
          caption: 'Planimetria delle posizioni di misura in Piazzale San Francesco (Parma): 2 sorgenti (SA, SB) × 6 microfoni su distanze da 4,03 m a 37,40 m.',
          featured: true
        },
        {
          title: 'Parma, Piazzale San Francesco · Vista Aerea',
          shortLabel: 'Aerea Parma',
          badge: MEDIA_BADGE.MAP,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/parma_san_francesco_aerea.webp',
          caption: 'Inquadramento urbanistico dell\'area di misura (28 × 50 m) tra la Chiesa di San Francesco, la Casa della Musica e Borgo degli Studi.',
          featured: true
        },
        {
          title: 'Rimini · Kit Completo di Ripresa in Piazza',
          shortLabel: 'Kit Ripresa',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/kit_acquisizione_rimini.webp',
          caption: 'Postazione multi-sensore co-localizzata in Piazza Cavour: Eigenmike em64, Insta360, testa artificiale KU 100, Sennheiser Ambeo, ECM-8000 e Zoom F8.',
          featured: true
        },
        {
          title: 'Parma · Mappa Acustica 3D su Immagine 360°',
          shortLabel: 'Mappa 3D',
          badge: MEDIA_BADGE.MAP,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/image29.webp',
          caption: 'Distribuzione spaziale a colori della pressione e provenienza sonora sovrapposta alla ripresa 360° (Farina et al., Urban Science 2025).',
          featured: true
        },
        {
          title: 'Comacchio, Trepponti · Mappa Prime Riflessioni',
          shortLabel: 'Trepponti 80ms',
          badge: MEDIA_BADGE.MAP,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/image33.webp',
          caption: 'Mappa panoramica delle prime riflessioni (0–80 ms) estratta dalla sonda sferica a 64 capsule a Piazza Trepponti.',
          featured: true
        },
        {
          title: 'Tresigallo · Chitarra Live HOA 3° Ordine (Video)',
          shortLabel: 'Chitarra Live',
          badge: MEDIA_BADGE.VIDEO,
          mediaType: MEDIA_TYPE.VIDEO,
          image: 'assets/videos/chitarra_tresigallo_poster.webp',
          videoSrc: 'assets/videos/chitarra_tresigallo.mp4',
          videoWebmSrc: 'assets/videos/chitarra_tresigallo.webm',
          caption: 'Registrazione dal vivo in Ambisonics di 3° ordine in Piazza della Repubblica (Tresigallo) con Nevaton VR, array Brahma di 1° ordine e lavalier Røde davanti alla fontana monumentale.',
          featured: true
        },
        {
          title: 'Parma · Campagna in Piazzale San Francesco',
          shortLabel: 'Rilievo Parma',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/parma_san_francesco_rilievo.webp',
          caption: 'Sorgente omnidirezionale e microfoni posizionati davanti alla facciata della Chiesa di San Francesco durante il rilievo ESS.',
          featured: false
        },
        {
          title: 'Rimini · Setup in Piazza Cavour',
          shortLabel: 'Piazza Cavour',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/rimini_kit_piazza_cavour.webp',
          caption: 'Allestimento del cavalletto con sonda sferica e testa artificiale al centro di Piazza Cavour (Rimini, 2024).',
          featured: false
        },
        {
          title: 'Rimini · Ripresa Equirettangolare 360° 8K',
          shortLabel: 'Panorama 360°',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/image16.webp',
          caption: 'Fotogramma equirettangolare a 360° acquisito in sincronia temporale con i 64 canali dell\'Eigenmike em64.',
          featured: false
        },
        {
          title: 'Faenza, Piazza del Popolo · Misure sotto i Portici',
          shortLabel: 'Faenza Piazza',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/image13.webp',
          caption: 'Il gruppo di ricerca CIRI-EC dell\'Università di Bologna durante i rilievi acustici affacciati su Piazza del Popolo.',
          featured: false
        },
        {
          title: 'Tresigallo · Sessione Chitarra in 3° Ordine HOA',
          shortLabel: 'Tresigallo HOA',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/tresigallo_chitarra_live.webp',
          caption: 'Ripresa Ambisonics di 3° ordine ottenuta combinando un microfono Nevaton VR, un array Brahma di 1° ordine e un microfono lavalier Røde in Piazza della Repubblica a Tresigallo.',
          featured: false
        },
        {
          title: 'Bologna · Teatro Comunale senza Poltrone',
          shortLabel: 'Teatro Bologna',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/bologna_teatro_comunale.webp',
          caption: 'Indagine acustica nella cavea storica del Teatro Comunale di Bologna per il confronto metodologico teatri-piazze.',
          featured: false
        },
        {
          title: 'Bologna · Chiesa del SS. Salvatore',
          shortLabel: 'SS. Salvatore',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/bologna_chiesa_ss_salvatore.webp',
          caption: 'Rilievo della risposta all\'impulso 3D in architettura monumentale ecclesiastica con em64 e testa binaurale.',
          featured: false
        },
        {
          title: 'Zagabria · Teatro Nazionale Croato',
          shortLabel: 'Zagabria TNC',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/zagabria_teatro_nazionale.webp',
          caption: 'Campagna internazionale comparativa in sala d\'opera storica con catena di acquisizione multicanale.',
          featured: false
        },
        {
          title: 'Ferrara · Camera Anecoica Universitaria',
          shortLabel: 'Cam. Anecoica',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/ferrara_camera_anecoica.webp',
          caption: 'Registrazioni anecoiche di riferimento utilizzate come sorgenti asciutte per l\'auralizzazione nelle piazze.',
          featured: false
        }
      ]
    },
    {
      num: 2,
      tag: 'Fase 2',
      title: 'Fase 2: Risposta all\'Impulso e Metodo ESS',
      body: [
        'Dopo l\'ascolto, si passa a misurare le piazze come si misura una sala da concerto. Facciate, colonne e portici riflettono il suono definendo l\'impronta digitale acustica di ogni spazio — scoprendo che anche una piazza aperta può riverberare come una sala. Le misure seguono lo standard ISO 3382, applicando allo spazio aperto sweep esponenziali (ESS) da 15 s su catena digitale Dante e sorgenti MIMO: dodecaedro a 12 trasduttori basato su Look Line SL203AC.',
        'La deconvoluzione con filtro inverso separa le distorsioni armoniche e restituisce risposte all\'impulso 3D ad alto rapporto segnale/rumore. Le misure sono state effettuate a Parma (Piazzale San Francesco), Rimini (Piazze Cavour e Tre Martiri) e Comacchio (Trepponti, Marinati).',
        'Con queste misure otteniamo un modello che ci permette sia di quantificare le caratteristiche della propagazione del suono nello spazio, che di ascoltare un suono anecoico come se fosse stato prodotto proprio in quel luogo.'
      ],
      image: 'assets/gallery/image12.webp',
      imageCaption: 'Misura acustica in Piazza Cavour a Rimini: sorgente omnidirezionale a dodecaedro per il calcolo della risposta all\'impulso (ESS) e del tempo di riverberazione.',
      imagePosition: IMAGE_POSITION.RIMINI_DODECAHEDRON,
      hasEssDemo: true,
      specs: [
        { label: 'Metodo', value: 'ESS 15 s · Filtro inverso (−6 dB/ott)' },
        { label: 'Catena Hardware', value: 'RME Digiface Dante · Amp 32 ch Classe D' },
        { label: 'Sorgenti MIMO', value: 'DodecMIMO 12 ch · Chiesi 32 ch · SL203AC' },
        { label: 'Parametri ISO 3382', value: 'EDT, T30 (≈1,6 s Rimini), C80, G(r)' }
      ],
      mediaStripTag: 'Misure ESS, MIMO & Grafici ISO 3382',
      mediaActionLabel: 'Grafici & Schemi',
      mediaLightboxTag: 'Misure ESS & ISO 3382 · Fase 2',
      mediaGallery: [
        {
          title: 'Spettrogramma Exponential Sine Sweep (20 Hz – 20 kHz)',
          shortLabel: 'Spettro ESS',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/spettrogramma_ess.webp',
          caption: 'Analisi tempo-frequenza dello sweep esponenziale e separazione delle distorsioni armoniche tramite deconvoluzione lineare di Farina.',
          featured: true
        },
        {
          title: 'Catena Hardware MIMO & Rete Dante',
          shortLabel: 'Catena Dante',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/catena_dante_mimo.webp',
          caption: 'Architettura di misura AGORÀ: PC con switch PoE+, RME Digiface Dante, amplificatore a 32 canali Classe D, Eigenmike em64 e sorgente DodecMIMO.',
          featured: true
        },
        {
          title: 'Trimming Risposte all\'Impulso (540.000 campioni)',
          shortLabel: 'Trimming IR',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase2/ir_trimming_deconv.webp',
          caption: 'Estrazione della risposta all\'impulso lineare dopo la convoluzione con il filtro inverso (eliminazione dei picchi armonici antecedenti t₀).',
          featured: true
        },
        {
          title: 'Tempo di Riverberazione T30 · Piazzale San Francesco',
          shortLabel: 'Grafico T30',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase2/grafico_t30_parma.webp',
          caption: 'Andamento di T30 (125–4000 Hz) in Piazzale San Francesco per le posizioni di sorgente S1 e S2: valori compresi tra 1,2 s e 2,8 s.',
          featured: true
        },
        {
          title: 'Indice di Chiarezza C80 · Piazzale San Francesco',
          shortLabel: 'Grafico C80',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase2/grafico_c80_parma.webp',
          caption: 'Chiarezza musicale C80 (dB) alle bande d\'ottava per le sorgenti S1 e S2 davanti alle facciate storiche di San Francesco.',
          featured: true
        },
        {
          title: 'Decadimento Forza Sonora G(d) con la Distanza',
          shortLabel: 'Forza G(d)',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase2/grafico_g_distanza.webp',
          caption: 'Andamento sperimentale della Forza Sonora G (dB) rispetto alla distanza sorgente-ricevitore (da 4,03 m a 37,40 m) in ambito urbano.',
          featured: true
        },
        {
          title: 'Early Decay Time (EDT) · Piazzale San Francesco',
          shortLabel: 'Grafico EDT',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase2/grafico_edt_parma.webp',
          caption: 'Confronto spettrale dell\'Early Decay Time (EDT) fra le posizioni S1 e S2 tra 125 Hz e 4000 Hz.',
          featured: false
        },
        {
          title: 'Sistema Precedente SIPARIO (Eigenmike em32)',
          shortLabel: 'Catena SIPARIO',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase2/catena_em32_sipario.webp',
          caption: 'Architettura di misura multicanale utilizzata nel progetto capostipite SIPARIO con sonda em32 e sorgente sferica a 12 canali.',
          featured: false
        },
        {
          title: 'Mappa Punti Sorgente–Ricevitore (Parma)',
          shortLabel: 'Mappa Punti',
          badge: MEDIA_BADGE.MAP,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/campagna/parma_san_francesco_mappa_punti.webp',
          caption: 'Geometria di misura ISO 3382 a Piazzale San Francesco: 2 sorgenti (SA, SB) × 6 postazioni di ricezione.',
          featured: false
        }
      ]
    },
    {
      num: 3,
      tag: 'Fase 3',
      title: 'Fase 3: Armoniche Sferiche e Mappe 3D',
      body: [
        'Raccolti i suoni e le impronte acustiche delle piazze, come si fa a descrivere un paesaggio sonoro che arriva da ogni direzione — davanti, dietro, dai lati e dall\'alto — senza legarlo a un unico impianto di casse? Il progetto utilizza le armoniche sferiche: figure matematiche tridimensionali che combinano i segnali delle 64 capsule dell\'Eigenmike per rappresentare con precisione la provenienza e l\'intensità dei suoni tutto intorno all\'ascoltatore.',
        'Combinando queste forme elementari in 16 canali direzionali secondo lo standard Ambisonics di terzo ordine, la registrazione diventa un formato universale indipendente dai diffusori: la stessa scena può essere riascoltata in cuffia, su impianti audio domestici o in una sala immersiva con decine di altoparlanti.',
        {
          parts: [
            'La stessa rappresentazione spaziale permette anche di rendere visibile il suono. Sovrapponendo l\'energia sonora alle fotografie panoramiche a 360° si ottengono ',
            { label: 'mappe a colori', mediaIndex: PHASE3_MEDIA_INDEX.PARMA_DUOMO_MAP },
            ' che mostrano da dove provengono i suoni e come ',
            { label: 'rimbalzano sulle facciate degli edifici storici', mediaIndex: PHASE3_MEDIA_INDEX.TREPPONTI_BOUNCE_MAP },
            '. Dai rilievi si ricavano inoltre ',
            { label: 'profili del volume percepito nel tempo', mediaIndex: PHASE3_MEDIA_INDEX.PARMA_LOUDNESS_CHART },
            ' che consentono di confrontare — per esempio a Parma — piazze vivaci come Piazza Garibaldi con spazi più quieti come Piazza Duomo o Piazzale della Pilotta.'
          ]
        }
      ],
      image: 'assets/gallery/image28.webp',
      imageCaption: 'Le 16 armoniche sferiche: forme 3D elementari usate per catturare e ricostruire la direzione di ogni suono nello spazio.',
      imagePosition: IMAGE_POSITION.SPHERICAL_HARMONICS,
      hasShExplorer: true,
      specs: [
        { label: 'Formato Audio 3D', value: 'Ambisonics 3° ordine · 16 canali universali' },
        { label: 'Microfono Sferico', value: '64 capsule per catturare ogni direzione' },
        { label: 'Visualizzazione', value: 'Mappe a colori sovrapposte a foto 360°' },
        { label: 'Analisi Percettiva', value: 'Volume percepito ed echi sulle facciate' }
      ],
      mediaStripTag: 'Mappe 3D, Volume & Direzione del Suono',
      mediaActionLabel: 'Mappe & Video',
      mediaLightboxTag: 'Armoniche Sferiche & Mappe 3D · Fase 3',
      mediaGallery: [
        {
          title: 'Mappa Sonora 3D a Colori — Piazza Duomo (Parma)',
          shortLabel: 'Piazza Duomo 3D',
          badge: MEDIA_BADGE.MAP,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/image29.webp',
          caption: 'Le aree colorate mostrano da dove arriva il suono e con quanta intensità, direttamente sopra la vista panoramica della piazza.',
          featured: true
        },
        {
          title: 'Come Rimbalza il Suono — Trepponti (Comacchio)',
          shortLabel: 'Rimbalzi 80ms',
          badge: MEDIA_BADGE.MAP,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/image33.webp',
          caption: 'Individuazione dei primi echi che rimbalzano sulle pareti e sui ponti storici di Piazza Trepponti nei primissimi millisecondi.',
          featured: true
        },
        {
          title: 'Volume Percepito: Garibaldi, Duomo e Pilotta (Parma)',
          shortLabel: 'Confronto Parma',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/image30.webp',
          caption: 'Andamento del volume sonoro percepito su cinque minuti di ascolto: dalla vivace Piazza Garibaldi alla quieta Piazza Duomo.',
          featured: true
        },
        {
          title: 'Localizzazione Direzionale del Suono (Video)',
          shortLabel: 'Mappa Animata',
          badge: MEDIA_BADGE.VIDEO,
          mediaType: MEDIA_TYPE.VIDEO,
          image: 'assets/videos/beamforming_pompei_poster.webp',
          videoSrc: 'assets/videos/beamforming_pompei.mp4',
          videoWebmSrc: 'assets/videos/beamforming_pompei.webm',
          caption: 'Animazione che evidenzia in tempo reale la direzione di provenienza dei suoni all\'interno di uno spazio storico all\'aperto.',
          featured: true
        },
        {
          title: 'Le 16 Armoniche Sferiche fino al 3° Ordine',
          shortLabel: 'Forme 3D',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/image28.webp',
          caption: 'Modello visivo delle 16 direzioni fondamentali (dalla sfera centrale ai lobi più dettagliati) con cui si codifica il campo sonoro 3D.',
          featured: true
        },
        {
          title: 'Dettaglio dell\'Impulso Sonoro Misurato',
          shortLabel: 'Dettaglio Impulso',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase2/ir_processed_zoom.webp',
          caption: 'Ingrandimento del picco acustico iniziale estratto dalle misure in piazza, pronto per essere trasformato in audio tridimensionale.',
          featured: true
        }
      ]
    },
    {
      num: 4,
      tag: 'Fase 4',
      title: 'Fase 4: Realtà Virtuale 6DOF e Auralizzazione',
      body: [
        'Una volta trasformato il suono della piazza in un formato spaziale universale, è possibile ricostruirla in realtà virtuale per camminarci liberamente dentro. Il modello digitale di Piazzale San Francesco a Parma (28 × 50 m) è stato generato integrando un drone DJI Mini 4 Pro e una fotocamera Sony Alpha 7 IV: 2.910 fotografie ad alta sovrapposizione (80%) ricomposte in RealityCapture con mesh e texture ad alta fedeltà.',
        'All\'interno di Unreal Engine la geometria si fonde con le risposte all\'impulso HOA di 6 zone acustiche interpolate in tempo reale a 6 gradi di libertà (6DOF), auralizzando l\'aria "Ti tradì quell\'alma ingrata".'
      ],
      image: 'assets/gallery/image35.webp',
      imageCaption: 'Ricostruzione in Realtà Virtuale 6DOF di Piazzale San Francesco a Parma: navigazione libera con audio interattivo.',
      specs: [
        { label: 'Caso Studio', value: 'Piazzale San Francesco, Parma (28 × 50 m)' },
        { label: 'Fotogrammetria', value: 'DJI Mini 4 Pro + Sony α7 IV · 2.910 foto (80%)' },
        { label: 'Motore & Zone', value: 'RealityCapture → Unreal Engine · 6 zone 6DOF' },
        { label: 'Brano & Articolo', value: 'Verdi, Il Trovatore · ASME JVA 2026 (148)' }
      ],
      mediaStripTag: 'Fotogrammetria, Zone 6DOF & Demo VR',
      mediaActionLabel: 'Demo VR & Foto',
      mediaLightboxTag: 'Realtà Virtuale 6DOF · Fase 4',
      mediaGallery: [
        {
          title: 'Navigazione & Auralizzazione 6DOF in Unreal Engine (Video)',
          shortLabel: 'Demo VR 6DOF',
          badge: MEDIA_BADGE.VIDEO,
          mediaType: MEDIA_TYPE.VIDEO,
          image: 'assets/videos/vr_auralizzazione_6dof_poster.webp',
          videoSrc: 'assets/videos/vr_auralizzazione_6dof.mp4',
          videoWebmSrc: 'assets/videos/vr_auralizzazione_6dof.webm',
          caption: 'Demo dal vivo in Unreal Engine: l\'ascoltatore cammina virtualmente in Piazzale San Francesco con l\'auralizzazione di Verdi adattiva in 6DOF.',
          featured: true
        },
        {
          title: 'Sorvolo Fotogrammetrico · Piazzale San Francesco (Video)',
          shortLabel: 'Modello 3D Drone',
          badge: MEDIA_BADGE.VIDEO,
          mediaType: MEDIA_TYPE.VIDEO,
          image: 'assets/videos/fotogrammetria_drone_parma_poster.webp',
          videoSrc: 'assets/videos/fotogrammetria_drone_parma.mp4',
          videoWebmSrc: 'assets/videos/fotogrammetria_drone_parma.webm',
          caption: 'Mesh 3D testurizzata ricostruita in RealityCapture dalle 2.910 fotografie acquisite con DJI Mini 4 Pro e Sony Alpha 7 IV.',
          featured: true
        },
        {
          title: 'Suddivisione nelle 6 Zone Acustiche 6DOF (Parma)',
          shortLabel: '6 Zone 6DOF',
          badge: MEDIA_BADGE.MAP,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase4/parma_zone_6dof_mappa.webp',
          caption: 'Partizione spaziale di Piazzale San Francesco in 6 zone omogenee associate alle rispettive risposte all\'impulso HOA per l\'interpolazione continua.',
          featured: true
        },
        {
          title: 'Validazione Soggettiva con Visore VR & Cuffie',
          shortLabel: 'Test Visore VR',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase4/vr_headset_test.webp',
          caption: 'Sessione di test con visore VR e tracciamento a 6 gradi di libertà presso i laboratori dell\'Università di Parma.',
          featured: true
        },
        {
          title: 'Veduta di Piazzale San Francesco in Unreal Engine',
          shortLabel: 'Render Unreal',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/fase4/parma_unreal_veduta.webp',
          caption: 'Scorcio dell\'ambiente virtuale calibrato tra la Chiesa di San Francesco, la Casa della Musica e le facciate laterali.',
          featured: true
        },
        {
          title: 'Pipeline Visivo-Acustica 6DOF Completa',
          shortLabel: 'Flusso 6DOF',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/gallery/image34.webp',
          caption: 'Schema metodologico integrato: Rilievo Visivo (fotogrammetria) + Rilievo Acustico (IR HOA) → Ambiente Immersivo 6DOF.',
          featured: true
        }
      ]
    },
    {
      num: 5,
      tag: 'Fase 5',
      title: 'Fase 5: Restituzione Immersiva e Inclusione',
      body: [
        {
          parts: [
            'Infine, restituire: portare la piazza a chi non può raggiungerla. Oltre all\'ascolto individuale in cuffia tramite filtri binaurali (HRTF), nell\'Urban Center "Sogni" di Tresigallo è stata realizzata la sala modulare ',
            { italic: 'Agorà Immersive Room' },
            ': un ottagono da 6 m di diametro (lati da 2,5 m, altezza 3,8 m) in profilati Bosch Rexroth da 40 mm (160 kg) progettato per la fruizione inclusiva anche da parte di persone con disabilità motorie.'
          ]
        },
        'La diffusione sonora combina un array WFS (Wave Field Synthesis) a 128 canali con soundbar dedicate e amplificatori ZOTech, insieme a una cupola Ambisonics da 24 altoparlanti (3 anelli ottagonali da 8 più diffusore zenitale), pilotati da tracce master AmbiX di 3° ordine (16 canali) con AllRADecoder, WFSMixer e Plogue Bidule.',
        'La proiezione ottagonale a 360° impiega 4 proiettori a ottica corta Optoma 4K400STx e un Mac Studio, gestiti da una pipeline open-source (Python + OpenCV per warp prospettico e keystone, 4 istanze mpv sincronizzate, blocco UUID dei display con displayplacer e Web UI Python).',
        'Il giorno dell\'inaugurazione il pubblico è entrato in piazza senza muoversi dalla sala: un prototipo pensato anche per percorsi formativi rivolti a cittadini, migranti e persone fragili, affiancato dalle pubblicazioni scientifiche e dalle esperienze in realtà virtuale. Le piazze hanno una voce: AGORÀ la custodisce e la porta a tutti.'
      ],
      image: 'assets/gallery/tresigallo_wfs_room.webp',
      imageCaption: 'Sala immersiva AGORÀ a Tresigallo (Urban Center "Sogni"): struttura ottagonale da 6 m con array WFS a 128 canali, 24 diffusori Ambisonics e proiezione 360° a 4 proiettori 4K.',
      simulatorMode: SIMULATOR_MODE.PROJECTION,
      model3dTitle: SIMULATOR_CONFIG.TITLE,
      specs: [
        { label: 'Struttura', value: 'Ottagono 6 × 3,8 m · Bosch Rexroth (160 kg)' },
        { label: 'Audio WFS', value: 'Array 128 canali · Amplificatori ZOTech' },
        { label: 'Ambisonics', value: '24 diffusori (3 anelli × 8) + zenith' },
        { label: 'Video & Software', value: '4× Optoma 4K400STx · Mac Studio, OpenCV, mpv' }
      ],
      specsLinks: [
        {
          url: 'https://adrianofarina.it/projects/2026/09/tresigallo/',
          label: 'Documentazione tecnica completa (adrianofarina.it) ↗'
        },
        {
          url: 'https://e-muse.it/tresigallo',
          label: 'Modello 3D / AR su e-muse.it ↗'
        }
      ],
      mediaStripTag: 'Dietro le quinte · Tresigallo',
      mediaActionLabel: 'Foto & Video',
      mediaLightboxTag: 'Sala Immersiva · Tresigallo',
      mediaGallery: [
        {
          title: 'Progetto CAD 3D Ottagono',
          shortLabel: 'Progetto 3D',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/cad_ottagono.webp',
          caption: 'Modello CAD Blender dell\'ottagono da 6 m: struttura portante, barre WFS, 4 proiettori e diffusori Ambisonics.',
          featured: true
        },
        {
          title: 'Profilati Bosch Rexroth (160 kg)',
          shortLabel: 'Profilati 40mm',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/profilati_trasporto.webp',
          caption: 'Travi modulari in alluminio estruso Bosch Rexroth da 40 mm pronte per il trasporto e il montaggio a Tresigallo.',
          featured: false
        },
        {
          title: 'Piastre Base Zincate 40×40',
          shortLabel: 'Piastre base',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/piastra_base.webp',
          caption: 'Giunto di ancoraggio a terra con piastra base in acciaio galvanizzato Bosch Rexroth e tasselli M8.',
          featured: false
        },
        {
          title: 'Erezione Struttura Ottagonale',
          shortLabel: 'Telaio 6 m',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/telaio_ottagono.webp',
          caption: 'Montaggio dello scheletro ottagonale da 6 m di diametro e 3,8 m di altezza all\'interno dell\'Urban Center "Sogni".',
          featured: true
        },
        {
          title: 'Montaggio Barre WFS 128 Canali',
          shortLabel: 'Montaggio WFS',
          mediaType: MEDIA_TYPE.VIDEO,
          image: 'assets/videos/montaggio_wfs_poster.webp',
          videoSrc: 'assets/videos/montaggio_wfs.mp4',
          videoWebmSrc: 'assets/videos/montaggio_wfs.webm',
          caption: 'Installazione in quota della cornice modulare e delle soundbar per la Wave Field Synthesis a 128 canali.',
          featured: true
        },
        {
          title: 'Banco Test Array WFS in Laboratorio',
          shortLabel: 'Banco WFS',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/test_wfs_hub.webp',
          caption: 'Premontaggio e collaudo dei moduli di altoparlanti WFS prima dell\'installazione a Tresigallo.',
          featured: false
        },
        {
          title: 'Teli di Proiezione & Soundbar WFS',
          shortLabel: 'Teli & WFS',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/schermi_wfs_alto.webp',
          caption: 'Vista dall\'alto dell\'anello continuo dei pannelli di proiezione e dell\'anello inferiore di trasduttori WFS.',
          featured: true
        },
        {
          title: 'Calibrazione Proiettori Optoma 4K',
          shortLabel: 'Warp OpenCV',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/calibrazione_proiezione.webp',
          caption: 'Allineamento prospettico tramite griglia di calibrazione OpenCV e quattro proiettori a ottica corta Optoma 4K400STx.',
          featured: false
        },
        {
          title: 'Proiezione Panoramica 360° Attiva',
          shortLabel: 'Video 360°',
          mediaType: MEDIA_TYPE.VIDEO,
          image: 'assets/videos/proiezione_360_poster.webp',
          videoSrc: 'assets/videos/proiezione_360.mp4',
          videoWebmSrc: 'assets/videos/proiezione_360.webm',
          caption: 'Prova dinamica della proiezione immersiva a 360° lungo i teli ottagonali della sala con audio spazializzato.',
          featured: true
        },
        {
          title: 'Sala Agorà Pronta per l\'Apertura',
          shortLabel: 'Sala pronta',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/sala_pronta.webp',
          caption: 'Vista d\'insieme dell\'ottagono completo con sedute, diffusori Ambisonics su 3 anelli e barre WFS perimetrali.',
          featured: false
        },
        {
          title: 'Giornata Inaugurale a Tresigallo',
          shortLabel: 'Inaugurazione',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/inaugurazione_pubblico.webp',
          caption: 'Il pubblico e le istituzioni all\'interno della sala immersiva durante l\'inaugurazione all\'Urban Center "Sogni".',
          featured: false
        },
        {
          title: 'Pubblico Immerso nella Piazza 360°',
          shortLabel: 'Esperienza live',
          mediaType: MEDIA_TYPE.VIDEO,
          image: 'assets/videos/inaugurazione_sala_poster.webp',
          videoSrc: 'assets/videos/inaugurazione_sala.mp4',
          videoWebmSrc: 'assets/videos/inaugurazione_sala.webm',
          caption: 'Visitatori immersi nella ricostruzione audiovisiva della piazza storica durante la prima dimostrazione pubblica.',
          featured: true
        },
        {
          title: 'Sessione d\'Ascolto Collettiva',
          shortLabel: 'Ascolto 3D',
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/ascolto_collettivo.webp',
          caption: 'Fruizione condivisa inclusiva dentro il cerchio immersivo della Città del \'900 senza barriere motorie.',
          featured: false
        },
        {
          title: 'Soundbar WFS & Amplificatori ZOTech',
          shortLabel: 'Soundbar ZOTech',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/tresigallo_soundbar_zotech.webp',
          caption: 'Dettaglio delle soundbar modulari di derivazione SIPARIO e dei box di amplificazione dedicati ZOTech collegati via RME MADIface.',
          featured: false
        },
        {
          title: 'Interconnessione ZOTech ↔ RME MADIface',
          shortLabel: 'Bus MADI',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/tresigallo_allrad_layout.webp',
          caption: 'Interfaccia multicanale ad alta densità (fibra ottica MADI / cavo) tra Mac Studio e unità di amplificazione ZOTech in sala.',
          featured: false
        },
        {
          title: 'Calibrazione Omografica OpenCV Multi-Proiettore',
          shortLabel: 'Warp OpenCV 2D',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/tresigallo_warp_opencv.webp',
          caption: 'Uscita deformata e miscelazione dei bordi per mappare con precisione le superfici inclinate dei teli ottagonali dai quattro Optoma 4K.',
          featured: false
        },
        {
          title: 'Web UI di Regia AGORÀ Master Controller',
          shortLabel: 'Master Web UI',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/tresigallo_master_ui.webp',
          caption: 'Interfaccia web Python per la gestione di playlist delle scene e sincronizzazione OSC/UDP delle quattro istanze mpv e del motore audio.',
          featured: false
        },
        {
          title: 'Questionario Soggettivo di Qualità Percepita',
          shortLabel: 'Test Qualità',
          badge: MEDIA_BADGE.NONE,
          mediaType: MEDIA_TYPE.IMAGE,
          image: 'assets/tresigallo/tresigallo_questionario.webp',
          caption: 'Interfaccia di valutazione percettiva per confrontare la resa immersiva tra decodifica Ambisonics 3D e Wave Field Synthesis.',
          featured: false
        }
      ]
    }
  ];

  const TIMELINE_TONE = Object.freeze({
    HERITAGE: 'heritage',
    GRANT: 'grant',
    RESEARCH: 'research',
    MILESTONE: 'milestone',
    FUTURE: 'future'
  });

  const TIMELINE_CLASS = Object.freeze({
    META_STRIP: 'timeline-meta-strip',
    META_BADGE: 'timeline-meta-badge',
    TRACK: 'timeline-track',
    ITEM: 'timeline-item',
    NODE: 'timeline-node',
    CARD: 'timeline-card',
    HEADER: 'timeline-item-header',
    PERIOD: 'timeline-period',
    TAG: 'timeline-tag',
    TITLE: 'timeline-title',
    SUMMARY: 'timeline-summary',
    HIGHLIGHTS: 'timeline-highlights',
    NOTE: 'timeline-note'
  });

  const DRAWER_DATA = {
    timeline: {
      category: 'Cronoprogramma & Traguardi · 2019–2026',
      title: 'Timeline di Progetto',
      metaBadges: [
        'PR FESR Emilia-Romagna 2021–2027 · Azione 1.1.2',
        'D.G.R. 2097/2022 · PG/2023/312779',
        'CUP E97G22000580007',
        'Budget 763.535 € · Contributo 499.379,50 €',
        '30 mesi · 30/01/2024 – 29/07/2026 · TRL 4 → TRL 7'
      ],
      timelineItems: [
        {
          period: '2019 – 2021',
          tag: 'Progetto Propedeutico',
          tone: TIMELINE_TONE.HERITAGE,
          heading: 'Progetto SIPARIO: Il Suono dei Teatri d\'Opera',
          summary: 'Programma POR FESR 2014–2020 / FSC della Regione Emilia-Romagna (24 mesi, contributo regionale 501.500 €): documentazione dell\'acustica tridimensionale di 7 teatri d\'opera storici regionali.',
          highlights: [
            'Misure MIMO 3D con sorgente sferica a 32 altoparlanti, Eigenmike em32 e fotogrammetria con drone su Teatro Pavarotti (Modena), Teatro Masini (Faenza), Teatro Municipale (Piacenza), Teatro Comunale (Bologna) e altri teatri storici.',
            'Realizzazione delle prime sale d\'ascolto a Parma e Bologna e costruzione delle 20 barre WFS a 8 canali con amplificatori Zotech a 32 canali, poi riutilizzate in AGORÀ.'
          ]
        },
        {
          period: '28 Nov 2022 – 2023',
          tag: 'Bando & Approvazione',
          tone: TIMELINE_TONE.GRANT,
          heading: 'Bando PR FESR & Approvazione del Progetto AGORÀ',
          summary: 'Approvazione nell\'ambito della Delibera di Giunta Regionale (D.G.R.) Emilia-Romagna n. 2097 del 28/11/2022 (PR FESR 2021–2027, Priorità 1 – Azione 1.1.2, Ricerca industriale strategica).',
          highlights: [
            'Riferimenti amministrativi ufficiali: protocollo pratica PG/2023/312779 e Codice Unico di Progetto (CUP) E97G22000580007.',
            'Costo totale approvato 763.535,00 € con contributo regionale di 499.379,50 €; obiettivo di avanzamento tecnologico da TRL 4 (convalida in laboratorio) a TRL 7 (prototipo dimostrato in ambiente operativo).'
          ]
        },
        {
          period: '30 Gennaio 2024',
          tag: 'Avvio Ufficiale',
          tone: TIMELINE_TONE.GRANT,
          heading: 'Kick-off dei 30 Mesi & Protocollo di Acquisizione 3D',
          summary: 'Avvio formale del programma di ricerca industriale di 30 mesi (30/01/2024 – 29/07/2026) con capofila Gruppo C.S.A. S.p.A., CIRI-EC (Università di Bologna), CIDEA (Università di Parma) e Consorzio Futuro in Ricerca (CFR).',
          highlights: [
            'Trasposizione metodologica dal teatro chiuso allo spazio pubblico aperto delle piazze monumentali intese come patrimonio culturale immateriale.',
            'Definizione del protocollo di misura all\'aperto: sonda sferica Eigenmike em64 su rete Dante a 48 kHz, videocamera 360° 8K, testa binaurale Neumann KU 100 e sorgente omnidirezionale a dodecaedro con segnale ESS.'
          ]
        },
        {
          period: '2024 – 2025',
          tag: 'Campagna sul Campo',
          tone: TIMELINE_TONE.RESEARCH,
          heading: 'Rilievi Acustici e Video 360° in 5 Città e 11 Piazze',
          summary: 'Campagna sistematica di misure delle risposte all\'impulso spaziali (SRIR / MIMO) e riprese panoramiche sul territorio dell\'Emilia-Romagna, affiancate da rilievi comparativi internazionali.',
          highlights: [
            'Parma (6 scene: Piazza Duomo, Piazza Garibaldi, Piazzale San Francesco 28×50 m, Parco Ducale, Lungo Parma–Piazza Ghiaia), Rimini (Piazza Cavour e Tre Martiri) e Faenza (Piazza del Popolo e Teatro Masini).',
            'Comacchio (Piazza Trepponti e Abbazia di Pomposa) e Tresigallo (Piazza della Repubblica e Teatro del \'900), oltre al confronto acustico con 4 piazze storiche di Londra.'
          ]
        },
        {
          period: 'Lug – Set 2025',
          tag: 'Ricerca & I3DA 2025',
          tone: TIMELINE_TONE.RESEARCH,
          heading: 'Prime Pubblicazioni su Rivista & Congresso I3DA 2025 (Bologna)',
          summary: 'Consolidamento scientifico dei metodi di analisi in armoniche sferiche (HOA), mappe di direttività O3A e valutazione percettiva dello spazio sonoro urbano.',
          highlights: [
            'Articoli peer-reviewed su Urban Science (Vol. 9, n. 7, Luglio 2025) e Applied Acoustics (Vol. 233, 2025) sulle caratteristiche acustiche e percettive degli spazi storici.',
            'Presentazione di 13 contributi scientifici al congresso internazionale I3DA 2025 (Bologna, 10–12 Settembre 2025) e contributi a IEEE IS2 2025.'
          ]
        },
        {
          period: '2025 – 29 Lug 2026',
          tag: 'VR 6DoF & Prototipo TRL 7',
          tone: TIMELINE_TONE.MILESTONE,
          heading: 'Auralizzazione 6DoF, Sala Modulare & Chiusura del Ciclo',
          summary: 'Sviluppo dell\'ambiente virtuale a 6 gradi di libertà (6DoF), prototipazione della sala immersiva trasportabile e completamento del ciclo ufficiale di 30 mesi.',
          highlights: [
            'Ricostruzione VR 6DoF in Unreal Engine di Piazzale San Francesco (pubblicata su ASME Journal of Vibration and Acoustics, Vol. 148) e studio su Applied Acoustics (Vol. 258, 2026).',
            'Progettazione della sala ottagonale modulare (diametro 6 m, 160 kg, 24 diffusori Ambisonics + 20 barre WFS + 8 schermi 360°), ricollocata da Faenza all\'edificio razionalista "Sogni" di Tresigallo.',
            'Chiusura formale del periodo progettuale di 30 mesi il 29 Luglio 2026 con prototipo dimostrato in ambiente operativo (TRL 7).'
          ]
        },
        {
          period: '19 – 20 Set 2026',
          tag: 'Inaugurazione Pubblica',
          tone: TIMELINE_TONE.MILESTONE,
          heading: 'Apertura della Sala Immersiva "Sogni" a Tresigallo',
          summary: 'Inaugurazione aperta al pubblico della sala immersiva permanente durante la X edizione de "Le Giornate Metafisiche" e il festival Art\'30, in collaborazione con il Comune di Tresignana e l\'Associazione Torri di Marmo.',
          highlights: [
            'Fruizione delle 11 scene 3D delle piazze emiliano-romagnole e della scena musicale "Chitarra" in Ambisonics di 3° ordine (con plugin WFSMixer e amplificazione multicanale dedicata).',
            'Attivazione del modello 3D interattivo e della fruizione in realtà aumentata sul portale e-muse.it/tresigallo.'
          ]
        },
        {
          period: 'Nov 2026 & Oltre',
          tag: 'I3DA 2026 & Prospettive',
          tone: TIMELINE_TONE.FUTURE,
          heading: 'I3DA 2026 (Venezia), Workshop Conclusivo (Parma) & Sviluppi Futuri',
          summary: 'Disseminazione finale dei risultati sperimentali e avvio della roadmap post-progetto per la valorizzazione del patrimonio sonoro e la didattica immersiva.',
          highlights: [
            '7 nuovi contributi presentati a I3DA 2026 (Venezia, 19–22 Novembre 2026, conferenza insignita del patrocinio ECOSOC – Nazioni Unite) su rilievi MIMO di Rimini e Comacchio, sala ottagonale smontabile e questionario percettivo Ambisonics vs. WFS.',
            'Workshop conclusivo di sintesi a Parma (Centro Sant\'Elisabetta, 27 Novembre 2026).',
            'Prossimi sviluppi: estrazione automatica delle coordinate WFS da scansione 3D, convoluzione IR 3D a bassa latenza, test d\'ascolto inclusivi e apertura della sala a conservatori e istituzioni culturali.'
          ]
        }
      ]
    },
    pubblicazioni: {
      category: 'Letteratura Scientifica · 25 Contributi',
      title: 'Pubblicazioni & Ricerca',
      sections: [
        {
          heading: 'Articoli su Riviste Internazionali con Peer-Review (4)',
          text: [
            {
              text: '• Yan R., Tronchin L. (2026) — "Binaural and lateral energy parameters across seating zones in five historical European theatres: The role of architectural typology". Applied Acoustics, 258: 111663.',
              doi: 'https://doi.org/10.1016/j.apacoust.2026.111663'
            },
            {
              text: '• Bevilacqua A., Farina A., Tronchin L. (2026) — "Six-Degree-of-Freedom Audio Rendering Using Spatial Impulse Responses in an Urban Context". ASME Journal of Vibration and Acoustics, 148: 051002.',
              doi: 'https://doi.org/10.1115/1.4071504'
            },
            {
              text: '• Farina A., Bevilacqua A., Fadda M., Battisti L., Tommasino M.C., Tronchin L. (2025) — "Immersive 3D Soundscape: Analysis of Environmental Acoustic Parameters of Historical Squares in Parma (Italy)". Urban Science, 9(7): 259.',
              doi: 'https://doi.org/10.3390/urbansci9070259'
            },
            {
              text: '• Yan R., Tronchin L. (2025) — "Acoustic characteristics and objective evaluation of acoustic quality in historical Italian theaters". Applied Acoustics, 233: 110483 (Corrigendum: Vol. 245, 111207).',
              doi: 'https://doi.org/10.1016/j.apacoust.2024.110483'
            }
          ]
        },
        {
          heading: 'Atti del Congresso Internazionale I3DA 2025 — Bologna, 10–12 Settembre 2025 (13)',
          text: [
            {
              text: '• Battisti L., Tentoni G., Martinetti A., Fadda M., Farina A. — "3D Soundscape in Piazza Duomo of Parma, Italy".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202058'
            },
            {
              text: '• Tentoni G., Martinetti A., Battisti L., Fadda M., Farina A., Tommasino M.C. — "Soundscape in Piazza Garibaldi in Parma, Italy".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202100'
            },
            {
              text: '• Farina A., Tentoni G., Martinetti A., Battisti L., Fadda M., Tommasino M.C. — "Soundscape in Piazzale della Pilotta in Parma, Italy".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202060'
            },
            {
              text: '• Bevilacqua A., Tentoni G., Martinetti A., Guardigli L., Turillazzi B., Fadda M., Farina A., Battisti L., Tronchin L. — "Measured soundscapes in Piazzale San Francesco in Parma and Trafalgar Square in London".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202085'
            },
            {
              text: '• Martinetti A., Tentoni G., Bevilacqua A., Guardigli L., Turillazzi B., Battisti L., Farina A., Tronchin L. — "Soundscapes analysis: Piazza Tre Martiri in Rimini and Piccadilly Circus in London".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202075'
            },
            {
              text: '• Tentoni G., Martinetti A., Guardigli L., Turillazzi B., Bevilacqua A., Farina A., Battisti L., Tronchin L. — "Two soundscapes in comparison: Piazza Cavour in Rimini and Buckingham Palace Square in London".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202108'
            },
            {
              text: '• Bevilacqua A., Tentoni G., Martinetti A., Farina A., Yan R., Fadda M., Battisti L., van Tonder C., Tronchin L. — "Soundscapes across two historical cities: Piazza del Popolo in Faenza and Leicester Square in London".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202070'
            },
            {
              text: '• Bevilacqua A., Farina A., Binelli M., Ferrari J., Pinardi D., Martinetti A. — "Soundscapes across London: insight through Westminster Square and St James Park".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202038'
            },
            {
              text: '• Tentoni G., Martinetti A., Battisti L., Tronchin L., Gelli F. — "Soundscapes in Piazza della Repubblica of Tresigallo, Italy".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202116'
            },
            {
              text: '• Tronchin L., Yan R., Saito H., Gelli F. — "Acoustic Characteristics of Teatro 900 in Tresigallo, Italy".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202098'
            },
            {
              text: '• Tronchin L., Saito H., Denaro A., Tentoni G., Martinetti A., Gelli F. — "Acoustics measurements of Santa Maria\'s church in Pomposa, Italy".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202087'
            },
            {
              text: '• Tronchin L., Yan R., Jambrošić K., Horvat M., Battisti L., Fadda M., Farina A., van Tonder C. — "Comparative Acoustic Survey of Teatro Masini, Faenza: Insights from the 2020 and 2025 Investigations".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202083'
            },
            {
              text: '• Rimoldi V.D.F., Bevilacqua A., Saito H., Farina A., Yan R., Fadda M., Tronchin L. — "A Rare Event for the Teatro Comunale in Bologna: Acoustic Response without Seats".',
              doi: 'https://doi.org/10.1109/I3DA65421.2025.11202059'
            }
          ]
        },
        {
          heading: 'Atti del Congresso Internazionale I3DA 2026 — Venezia, 19–22 Novembre 2026 (7)',
          text: [
            '• Bevilacqua A., Farina A., Tronchin L. — "MIMO Measurements in Piazza Cavour: Innovative Approach for Measuring an Outdoor Environment".',
            '• Tronchin L., Farina A., Tommasino M.C., Bevilacqua A. — "A Fully Demountable AGORA Listening Room in Tresigallo: Project and Acoustic Specifications".',
            '• Farina A., Bevilacqua A. et al. — "MIMO Measurements inside the Teatro Municipale in Piacenza".',
            '• Denaro A. et al. — "Acoustic Characterisation of Piazza Trepponti in Comacchio".',
            '• Tronchin L., Gelli F., Tentoni G. — "Luigi Russolo and the Acoustic Heritage of Comacchio".',
            '• Tronchin L., Denaro A. et al. — "A New Questionnaire for Subjective Assessment of Acoustic Quality through Reproduction in Ambisonics and WFS Virtual Environments".',
            '• Bevilacqua A., Farina A. et al. — "Evaluation of Acoustic and Scenery within the Communal Theatre in Modena".'
          ]
        },
        {
          heading: 'Altri Congressi Internazionali — IEEE IS2 (Internet of Sounds) (1)',
          text: [
            {
              text: '• Yan R., Tronchin L., Saito H. (2025) — "Visual and Objective Comparison of Two Concert Halls Using B-Format Recordings and HOA-Based Immersive Maps". IEEE IS2 2025.',
              doi: 'https://doi.org/10.1109/IS264627.2025.11284636'
            }
          ]
        }
      ]
    },
    partnership: {
      category: 'Partenariato Istituzionale',
      title: 'Partnership & Ruoli',
      logos: [
        {
          name: 'Gruppo C.S.A. S.p.A. (Soggetto Capofila)',
          image: 'assets/gallery/image8.png',
          url: 'https://www.csaricerche.com/'
        },
        {
          name: 'Università di Bologna – CIRI-EC',
          image: 'assets/gallery/image9.png',
          url: 'https://centri.unibo.it/edilizia-costruzioni/'
        },
        {
          name: 'Università di Parma – CIDEA',
          image: 'assets/gallery/image10.png',
          url: 'http://www.centritecnopolo.unipr.it/cidea/'
        },
        {
          name: 'Consorzio Futuro in Ricerca (CFR)',
          image: 'assets/gallery/image11.png',
          url: 'https://www.cieffeerre.it/'
        }
      ],
      sections: [
        {
          heading: 'Soggetto Capofila',
          text: {
            parts: [
              { label: 'Gruppo C.S.A. S.p.A.', url: 'https://www.csaricerche.com/' },
              ' (Istituto di Ricerca Applicata e Ambientale): capofila responsabile del coordinamento operativo, monitoraggio delle milestone, supervisione amministrativa e raccordo tra i partner industriali e scientifici. Team: G. Tentoni, A. Martinetti, I. Berardi, A. Denaro.'
            ]
          }
        },
        {
          heading: 'Partner Scientifici e Accademici',
          text: [
            {
              parts: [
                { label: 'Università di Bologna – Dipartimento di Architettura e CIRI Edilizia e Costruzioni', url: 'https://centri.unibo.it/edilizia-costruzioni/' },
                ': Responsabile scientifico Prof. Lamberto Tronchin; team operativo: L. Battisti, R. Yan, A. Farina, M. Fadda.'
              ]
            },
            {
              parts: [
                { label: 'Università di Parma – CIDEA (Centro Interdipartimentale per l\'Energia e l\'Ambiente)', url: 'http://www.centritecnopolo.unipr.it/cidea/' },
                ': Prof. Sara Rainieri; A. Bevilacqua, M. Binelli.'
              ]
            },
            {
              parts: [
                { label: 'Consorzio Futuro in Ricerca (CFR)', url: 'https://www.cieffeerre.it/' },
                ': valorizzazione economica e trasferimento tecnologico dei risultati di ricerca verso il tessuto produttivo e le amministrazioni.'
              ]
            }
          ]
        },
        {
          heading: 'Partner Industriali',
          text: {
            parts: [
              'Imprese partner: ',
              { label: 'PGM Acustica', url: 'https://www.pgmacustica.it/' },
              ', ',
              { label: 'Mango Mobile Agency', url: 'https://mangomobi.com/' },
              ', ',
              { label: 'CreatiBo – Bologna Creative Hub', url: 'https://bologna-creativehub.it/' },
              '.'
            ]
          }
        }
      ]
    },
    credits: {
      category: 'Governance & Impatto',
      title: 'Credits & Governance',
      sections: [
        {
          heading: 'Inquadramento Programmatico & Finanziamento (Fondi Europei e Regionali)',
          text: [
            '• Progetto AGORÀ ("Atelier sonoro per il GiocO, la RicercA, l\'AcusticA"): Cofinanziato dai Fondi Europei della Regione Emilia-Romagna nell\'ambito del Programma PR FESR 2021–2027 (Azione 1.1.2 - Sostegno alla ricerca industriale delle filiere produttive e dell\'innovazione; D.G.R. n. 2097 del 28/11/2022, protocollo PG/2023/312779, CUP E97G22000580007). Costo totale approvato: 763.535,00 € · contributo regionale: 499.379,50 € (durata 30 mesi: 30/01/2024 – 29/07/2026).',
            '• Progetto SIPARIO ("Il Suono dei Teatri d\'Opera"): Progetto capostipite propedeutico, cofinanziato dal Programma POR FESR 2014–2020 / FSC della Regione Emilia-Romagna. Contributo pubblico regionale erogato: 501.500,00 € (durata 24 mesi: 2019–2021).',
            'Tutte le risorse economiche, gli stanziamenti e i contributi dei programmi comunitari sono accentrati sotto la supervisione e la rendicontazione amministrativa del soggetto capofila Gruppo C.S.A. S.p.A. e della Regione Emilia-Romagna.'
          ]
        },
        {
          heading: 'Coordinamento Scientifico Generale',
          text: 'Prof. Lamberto Tronchin (Alma Mater Studiorum – Università di Bologna, CIRI-EC), Prof. Sara Rainieri (Università di Parma, CIDEA), Dott. G. Tentoni (Gruppo C.S.A. S.p.A.). Ricercatori e sperimentatori di rilievo: A. Bevilacqua, A. Farina, L. Battisti, R. Yan, M. Binelli, A. Denaro, M. Fadda.'
        },
        {
          heading: 'Piattaforme Web & Documentazione',
          text: 'Siti ufficiali di approfondimento, archivi audio e video 360: progettoagora.org e progettosipario.org. Presentazione scientifica: Parma, Centro Elisabetta, 27 Novembre 2026.'
        }
      ]
    },
    gallery: {
      category: 'Archivio Visivo & Sperimentale',
      title: 'Gallery del Progetto',
      isGallery: true,
      items: [
        {
          title: 'Rimini, Piazza Cavour',
          caption: 'Sorgente acustica omnidirezionale a dodecaedro posizionata in Piazza Cavour per la misura della risposta all\'impulso (ESS).',
          image: 'assets/gallery/image12.webp',
          imagePosition: IMAGE_POSITION.RIMINI_DODECAHEDRON,
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Faenza, Piazza del Popolo',
          caption: 'Il gruppo di ricerca CIRI-EC dell\'Università di Bologna con la sorgente omnidirezionale a dodecaedro affacciato su Piazza del Popolo.',
          image: 'assets/gallery/image13.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Tresigallo, Piazza della Repubblica',
          caption: 'Postazione di ripresa presso la fontana monumentale: microfono Nevaton VR, array Brahma di 1° ordine, lavalier Røde e telecamera 360° combinati per una registrazione Ambisonics di 3° ordine.',
          image: 'assets/gallery/image14.webp',
          imageFrame: IMAGE_FRAME.TRESIGALLO_RIG,
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Faenza, Teatro Masini',
          caption: 'Misura delle risposte all\'impulso 3D (IR 3D) dai palchi verso il palcoscenico con microfono sferico Eigenmike em64, telecamera 360° e testa binaurale.',
          image: 'assets/gallery/image15.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Rimini, Piazza Cavour (Ripresa 360°)',
          caption: 'Scatto fotografico panoramico equirettangolare a 360° abbinato all\'acquisizione audio multicanale.',
          image: 'assets/gallery/image16.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Il Team di Misura al Teatro Masini',
          caption: 'I ricercatori di CIRI-EC (UniBo), CIDEA (UniPr) e Gruppo C.S.A. durante le sessioni sperimentali a Faenza.',
          image: 'assets/gallery/image17.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Sorgente a Dodecaedro sul Cavalletto',
          caption: 'Dettaglio della sorgente sonora omnidirezionale a dodecaedro su cavalletto in Piazza Cavour (Rimini, 2024).',
          image: 'assets/gallery/image27.webp',
          imageFrame: IMAGE_FRAME.DODECAHEDRON_CLOSEUP,
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Misura MIMO in Teatro (SIPARIO)',
          caption: 'Sorgente sferica a 32 altoparlanti e microfono Eigenmike sul palco nei teatri storici dell\'Emilia-Romagna.',
          image: 'assets/gallery/image23.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Sorgente Sferica a 32 Trasduttori',
          caption: 'Diffusore sferico multicanale a 32 trasduttori controllati singolarmente per misure acustiche MIMO.',
          image: 'assets/gallery/image24.webp',
          imagePosition: IMAGE_POSITION.SPHERICAL_SOURCE_32,
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Rilievo Aerofotogrammetrico con Drone',
          caption: 'Scansione volumetrica e fotogrammetrica con drone all\'interno del Teatro Comunale Pavarotti di Modena.',
          image: 'assets/gallery/image26.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Armoniche Sferiche fino al 3° Ordine',
          caption: 'Rappresentazione spaziale dei 16 canali Ambix (ACN/SN3D) dall\'ordine 0 (W) all\'ordine 3 (Q, O, M, K, L, N, P).',
          image: 'assets/gallery/image28.webp',
          imagePosition: IMAGE_POSITION.SPHERICAL_HARMONICS,
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Mappa Acustica 3D a Colori (Parma)',
          caption: 'Mappa di intensità e provenienza direzionale del paesaggio sonoro 3D sovrapposta a immagine 360 (Farina et al., Urban Science 2025).',
          image: 'assets/gallery/image29.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Profili di Loudness nel Tempo (sone)',
          caption: 'Analisi psicoacustica comparata tra Piazza Garibaldi (forte variabilità), Piazza Duomo (silenziosa) e Piazzale Pilotta.',
          image: 'assets/gallery/image30.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Piazza Cavour come Sala da Concerto',
          caption: 'Postazione di acquisizione in Piazza Cavour con Eigenmike em64, telecamera 360° e testa binaurale (decadimento misurato ≈ 1,6 s, analogo a una sala d\'opera media).',
          image: 'assets/gallery/image31.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Comacchio, Piazza Trepponti',
          caption: 'Prima caratterizzazione acustica dei ponti monumentali: sweep ESS su 9 posizioni con T30 tra 1,4 s e 1,9 s.',
          image: 'assets/gallery/image32.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Sala Immersiva WFS di Tresigallo (Edificio Sogni)',
          caption: 'Allestimento della sala d\'ascolto con array circolare di diffusori Wave Field Synthesis e sistema di videoproiezione a 360°.',
          image: 'assets/gallery/tresigallo_wfs_room.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Mappa delle Prime Riflessioni (Trepponti)',
          caption: 'Mappa panoramica delle prime riflessioni (0–80 ms) elaborata dalla sonda a 64 capsule a Comacchio.',
          image: 'assets/gallery/image33.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Flusso di Modellazione VR 6DoF',
          caption: 'Schema della catena: Rilievo Visivo (fotogrammetria) + Rilievo Acustico (IR HOA) → Ambiente Audiovisivo Immersivo a 6DoF.',
          image: 'assets/gallery/image34.webp',
          imageFit: 'contain',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Piazzale San Francesco in Unreal Engine',
          caption: 'Ricostruzione 3D e navigazione libera a 6 gradi di libertà con auralizzazione in tempo reale di un brano da Il Trovatore.',
          image: 'assets/gallery/image35.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Kit Completo di Acquisizione in Piazza',
          caption: 'Configurazione operativa in Piazza Cavour: Eigenmike em64, Insta360 8K, testa artificiale KU 100, Sennheiser Ambeo, ECM-8000 e Zoom F8.',
          image: 'assets/gallery/kit_acquisizione_rimini.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Catena Hardware MIMO & Dante',
          caption: 'Architettura di misura multicanale: PC e switch PoE su rete Dante, scheda RME Digiface Dante, amplificatore 32 ch Classe D e sorgente sferica.',
          image: 'assets/gallery/catena_dante_mimo.webp',
          imageFit: 'contain',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Spettrogramma Exponential Sine Sweep',
          caption: 'Analisi tempo-frequenza di uno sweep esponenziale da 20 Hz a 20 kHz e distorsioni armoniche separate nella deconvoluzione di Farina.',
          image: 'assets/gallery/spettrogramma_ess.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Chitarra Live in Piazza della Repubblica (Video)',
          caption: 'Esecuzione di chitarra classica davanti alla fontana di Tresigallo, registrata in Ambisonics di 3° ordine combinando Nevaton VR, array Brahma di 1° ordine e lavalier Røde.',
          image: 'assets/videos/chitarra_tresigallo_poster.webp',
          videoSrc: 'assets/videos/chitarra_tresigallo.mp4',
          videoWebmSrc: 'assets/videos/chitarra_tresigallo.webm',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.VIDEO
        },
        {
          title: 'Modello CAD 3D della Sala Ottagonale',
          caption: 'Progetto tridimensionale in Blender dell\'ottagono da 6 m all\'Urban Center "Sogni" con coni di proiezione e diffusori.',
          image: 'assets/tresigallo/cad_ottagono.webp',
          imageFit: 'contain',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Profilati Bosch Rexroth da 40 mm',
          caption: 'Trasporto dei profilati strutturali in alluminio estruso Bosch Rexroth (160 kg complessivi) verso il cantiere di Tresigallo.',
          image: 'assets/tresigallo/profilati_trasporto.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Piastre Base Zincate in Acciaio',
          caption: 'Assemblaggio delle piastre base Bosch Rexroth 40×40 (galvanizzate, fissaggio M8) per l\'ancoraggio dei montanti dell\'ottagono.',
          image: 'assets/tresigallo/piastra_base.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Erezione del Telaio Ottagonale (6 × 3,8 m)',
          caption: 'Montaggio su trabattello della struttura portante smontabile nella sala principale dell\'edificio razionalista "Sogni".',
          image: 'assets/tresigallo/telaio_ottagono.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Montaggio in Quota delle Barre WFS (Video)',
          caption: 'Installazione della cornice superiore e delle barre per l\'array Wave Field Synthesis a 128 canali nella sala di Tresigallo.',
          image: 'assets/videos/montaggio_wfs_poster.webp',
          videoSrc: 'assets/videos/montaggio_wfs.mp4',
          videoWebmSrc: 'assets/videos/montaggio_wfs.webm',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.VIDEO
        },
        {
          title: 'Banco Test Array WFS al Creative Hub',
          caption: 'Premontaggio e verifica acustica dei moduli di soundbar WFS e cablaggi audio prima del trasferimento in sala.',
          image: 'assets/tresigallo/test_wfs_hub.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Vista dall\'Alto: Teli & Anello WFS',
          caption: 'Allestimento dall\'interno con gli schermi bianchi a 360° e il perimetro continuo delle soundbar Wave Field Synthesis.',
          image: 'assets/tresigallo/schermi_wfs_alto.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Calibrazione Proiettori Optoma 4K400STx',
          caption: 'Fase di taratura ottica e warp prospettico con OpenCV sui quattro proiettori a ottica corta sincronizzati da Mac Studio.',
          image: 'assets/tresigallo/calibrazione_proiezione.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Proiezione Panoramica 360° Attiva (Video)',
          caption: 'Test completo di proiezione avvolgente a 360° e restituzione spaziale del paesaggio sonoro dentro l\'ottagono di Tresigallo.',
          image: 'assets/videos/proiezione_360_poster.webp',
          videoSrc: 'assets/videos/proiezione_360.mp4',
          videoWebmSrc: 'assets/videos/proiezione_360.webm',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.VIDEO
        },
        {
          title: 'Sala Immersiva Agorà Completata',
          caption: 'Configurazione finale della sala con accessibilità priva di barriere, 24 diffusori Ambisonics su 3 anelli più zenit e array WFS.',
          image: 'assets/tresigallo/sala_pronta.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Inaugurazione all\'Urban Center "Sogni"',
          caption: 'Il pubblico e gli ospiti all\'interno della sala immersiva di Tresigallo durante l\'apertura ufficiale al pubblico.',
          image: 'assets/tresigallo/inaugurazione_pubblico.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Visitatori Dentro la Piazza 360° (Video)',
          caption: 'Esperienza dal vivo durante l\'inaugurazione: i cittadini esplorano la piazza storica immersi tra suono 3D e video panoramico.',
          image: 'assets/videos/inaugurazione_sala_poster.webp',
          videoSrc: 'assets/videos/inaugurazione_sala.mp4',
          videoWebmSrc: 'assets/videos/inaugurazione_sala.webm',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.VIDEO
        },
        {
          title: 'Fruizione Inclusiva e Ascolto Condiviso',
          caption: 'Gruppi di visitatori seduti all\'interno dell\'ottagono di Tresigallo durante le dimostrazioni acustiche e visive.',
          image: 'assets/tresigallo/ascolto_collettivo.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Parma · Mappa Punti IR in Piazzale San Francesco',
          caption: 'Planimetria acustica della campagna in Piazzale San Francesco: 2 sorgenti omnidirezionali (SA, SB) × 6 ricevitori da 4,03 m a 37,40 m.',
          image: 'assets/campagna/parma_san_francesco_mappa_punti.webp',
          imageFit: 'contain',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Parma · Vista Aerea Piazzale San Francesco',
          caption: 'Rilievo dall\'alto della geometria urbanistica (28 × 50 m) collegata al modello acustico tridimensionale.',
          image: 'assets/campagna/parma_san_francesco_aerea.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Parma · Acquisizione davanti alla Chiesa',
          caption: 'Rilievo sul campo in Piazzale San Francesco con sorgente omnidirezionale e microfoni su cavalletto.',
          image: 'assets/campagna/parma_san_francesco_rilievo.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Bologna · Teatro Comunale senza Poltrone',
          caption: 'Sessione sperimentale nella cavea del Teatro Comunale di Bologna per lo studio comparato di spazi monumentali.',
          image: 'assets/campagna/bologna_teatro_comunale.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Ferrara · Camera Anecoica Universitaria',
          caption: 'Cattura di sorgenti sonore anecoiche asciutte da convolvere con le risposte all\'impulso delle piazze.',
          image: 'assets/campagna/ferrara_camera_anecoica.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Beamforming Spaziale su Mappa Sonoro-Visiva (Video)',
          caption: 'Visualizzazione animata della localizzazione direzionale tramite array sferico e filtri a fascio in ambiente storico.',
          image: 'assets/videos/beamforming_pompei_poster.webp',
          videoSrc: 'assets/videos/beamforming_pompei.mp4',
          videoWebmSrc: 'assets/videos/beamforming_pompei.webm',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.VIDEO
        },
        {
          title: 'Sorvolo Fotogrammetrico Piazzale San Francesco (Video)',
          caption: 'Ricostruzione fotogrammetrica RealityCapture da 2.910 fotografie (DJI Mini 4 Pro + Sony α7 IV) a Parma.',
          image: 'assets/videos/fotogrammetria_drone_parma_poster.webp',
          videoSrc: 'assets/videos/fotogrammetria_drone_parma.mp4',
          videoWebmSrc: 'assets/videos/fotogrammetria_drone_parma.webm',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.VIDEO
        },
        {
          title: 'Demo VR 6DOF · Il Trovatore in Piazza (Video)',
          caption: 'Navigazione libera con auralizzazione adattiva 6DOF dell\'aria "Ti tradì quell\'alma ingrata" in Piazzale San Francesco.',
          image: 'assets/videos/vr_auralizzazione_6dof_poster.webp',
          videoSrc: 'assets/videos/vr_auralizzazione_6dof.mp4',
          videoWebmSrc: 'assets/videos/vr_auralizzazione_6dof.webm',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.VIDEO
        },
        {
          title: 'Parma · Mappa delle 6 Zone Acustiche 6DOF',
          caption: 'Partizione spaziale di Piazzale San Francesco nelle 6 zone di interpolazione delle risposte all\'impulso HOA.',
          image: 'assets/fase4/parma_zone_6dof_mappa.webp',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'Parametri ISO 3382 · Grafico T30 (Parma)',
          caption: 'Andamento frequenziale (125–4000 Hz) del tempo di riverberazione T30 in Piazzale San Francesco per le sorgenti S1 e S2.',
          image: 'assets/fase2/grafico_t30_parma.webp',
          imageFit: 'contain',
          category: GALLERY_CATEGORY.SQUARES,
          mediaType: MEDIA_TYPE.IMAGE
        },
        {
          title: 'AGORÀ Master Controller · Web UI (Tresigallo)',
          caption: 'Regia web Python per il controllo sincronizzato dei flussi video a 360° e della decodifica Ambisonics/WFS nella sala immersiva.',
          image: 'assets/tresigallo/tresigallo_master_ui.webp',
          category: GALLERY_CATEGORY.TRESIGALLO,
          mediaType: MEDIA_TYPE.IMAGE
        }
      ]
    }
  };

  // =========================================================================
  // BLOCCO TEMA: "STILE EASY"
  // (Raggruppa tutti i parametri sonori, fisici e tipografici dell'onda spettrale)
  // Permette di sperimentare nuovi stili mantenendo intatta la struttura fissa.
  // =========================================================================
  const STILE_EASY = {
    id: 'easy',
    name: 'Stile Easy',
    description: 'Onda spettrale multifilamento ciano/ambra su fondo ossidiana, sintesi armonica eterea a due oscillatori e 2 soli font dedicati.',

    // I 2 caratteri tipografici associati allo Stile Easy
    typography: {
      titleFont: 'Space Grotesk',
      bodyFont: 'Plus Jakarta Sans'
    },

    // Parametri sonori specifici dello Stile Easy (Web Audio API — accordatura pentatonica La maggiore)
    audio: {
      masterVolume: 0.62,
      osc1Type: 'sine',               // Oscillatore 1: sinusoidale puro
      osc2Type: 'sine',               // Oscillatore 2: armonica sinusoidale pura
      baseFilterCutoff: 280,          // Cutoff filtro passa-basso a riposo (Hz)
      filterModulationRange: 880,     // Escursione morbida del filtro al movimento mouse
      filterQ: 0.7,                   // Roll-off naturale Butterworth senza picchi risonanti
      maxVoiceGain: 0.095,            // Guadagno massimo della voce durante il moto
      frequencies: {
        'lab-c1': 110.00, // La2
        'lab-c2': 138.59, // Do#3
        'lab-c3': 164.81, // Mi3
        'lab-c4': 220.00, // La3
        'lab-c5': 277.18, // Do#4
        'part-c1': 185.00, // Fa#3 (Partner)
        'part-c2': 246.94, // Si3 (Crediti)
        'part-c3': 329.63, // Mi4 (Pubblicazioni)
        'cred-c1': 369.99, // Fa#4 (Timeline)
        'cred-c2': 440.00  // La4 (Gallery)
      }
    },

    // Parametri dinamici di risposta visiva dello Stile Easy
    dynamics: {
      maxWaveAmp: 8.5,        // Ampiezza massima dell'ondina al passaggio del mouse (px)
      energyDecay: 0.026,     // Decadimento inerziale dell'increspatura
      hoverPulseRadius: 4.5,  // Escursione pulsazione in-out ad hover stazionario (+/- px)
      hoverPulseSpeed: 3.5,   // Frequenza pulsazione in-out
      circleWaves: {
        'lab-c1': { cycles: 10, speed: 1.8 },
        'lab-c2': { cycles: 13, speed: 2.1 },
        'lab-c3': { cycles: 17, speed: 1.9 },
        'lab-c4': { cycles: 21, speed: 2.2 },
        'lab-c5': { cycles: 25, speed: 1.7 },
        'part-c1': { cycles: 9, speed: 2.0 },
        'part-c2': { cycles: 13, speed: 2.2 },
        'part-c3': { cycles: 17, speed: 1.8 },
        'cred-c1': { cycles: 10, speed: 1.9 },
        'cred-c2': { cycles: 14, speed: 2.1 }
      }
    }
  };

  // Modalità di adattamento immagine nella gallery (evita stringhe sparse)
  const IMAGE_FIT = Object.freeze({
    COVER: 'cover',
    CONTAIN: 'contain'
  });

  const GALLERY_DESKTOP_PAGE_SIZE = 6;
  const PHASE_CIRCLE_FADE_MS = 120;
  const LIGHTBOX_FADE_DELAY_MS = 60;
  const INNERMOST_CIRCLE_IDS = Object.freeze(new Set(['lab-c1', 'part-c1', 'cred-c1']));
  const DIALOG_FOCUS_SELECTOR = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

  const SCRUB_CONFIG = Object.freeze({
    OUTER_MARGIN_SVG: 24,
    CLICK_SUPPRESS_MS: 450,
    HAPTIC_MS: 8
  });

  const SCRUB_HINT = Object.freeze({
    RELEASE_TO_OPEN: 'Rilascia per aprire',
    RELEASE_TO_CANCEL: 'Rilascia fuori per annullare',
    CANCEL_LABEL: 'Selezione annullata'
  });

  const SCRUB_MODE = Object.freeze({
    IDLE: 'idle',
    ACTIVE: 'active'
  });

  const LIGHTBOX_SOURCE = Object.freeze({
    GALLERY: 'gallery',
    PHASE: 'phase',
    PHASE_MEDIA: 'phase_media'
  });

  const LIGHTBOX_TAG = Object.freeze({
    GALLERY: 'Archivio Sperimentale',
    PHASE: 'Laboratorio Virtuale',
    PHASE_MEDIA: 'Sala Immersiva · Tresigallo',
    VIDEO: 'Video Sperimentale'
  });

  const ROOM_3D_IFRAME_CONFIG = Object.freeze({
    ID: 'room3dIframe',
    STAGE_ID: 'room3dStage',
    CLASS_NAME: 'room3d-iframe',
    ALLOW: 'fullscreen; xr-spatial-tracking; accelerometer; gyroscope',
    REFERRER_POLICY: 'no-referrer-when-downgrade',
    DEFAULT_TITLE: 'Simulatore 3D della Sala Immersiva di Tresigallo'
  });

  const ROOM_3D_PROGRESS_CONFIG = Object.freeze({
    START_PERCENT: 6,
    MAX_PENDING_PERCENT: 92,
    COMPLETE_PERCENT: 100,
    ASYMPTOTE_TAU_MS: 2800,
    COMPLETE_HOLD_MS: 320,
    SLOW_HINT_DELAY_MS: 8000,
    STAGE_SCENE_THRESHOLD: 35,
    STAGE_INIT_THRESHOLD: 72
  });

  const ROOM_3D_LOAD_STAGE = Object.freeze({
    CONNECTING: 'Caricamento modello 3D…',
    LOADING_SCENE: 'Caricamento modello 3D…',
    BUILDING_MODEL: 'Costruzione modello 3D…',
    INITIALIZING: 'Preparazione vista 3D…',
    READY: 'Modello 3D pronto',
    DEFAULT_HINT: 'Sala Immersiva AGORÀ · Tresigallo',
    SLOW_HINT: 'Caricamento lento — puoi aprire a schermo intero ↗',
    ERROR: 'Impossibile caricare l\'anteprima integrata.'
  });

  const ESS_SIGNAL_TYPE = Object.freeze({
    SWEEP: 'sweep',
    INVERSE: 'inverse',
    DELTA: 'delta'
  });

  const FFT_DIRECTION = Object.freeze({
    FORWARD: 1,
    INVERSE: -1
  });

  const ESS_CONFIG = Object.freeze({
    F1_HZ: 80,
    F2_HZ: 8000,
    DURATION_SEC: 1.25,
    FADE_SEC: 0.015,
    FALLBACK_SAMPLE_RATE: 48000,
    SWEEP_PLAYBACK_GAIN: 0.16,
    DELTA_PLAYBACK_GAIN: 0.24,
    DELTA_PLAYBACK_WINDOW_SEC: 0.28,
    DELTA_PEAK_OFFSET_SEC: 0.04,
    DELTA_VISUAL_HALF_WINDOW_SEC: 0.04,
    SIDELOBE_GUARD_SEC: 0.002,
    CANVAS_BG: '#030712'
  });

  const ESS_LABELS = Object.freeze({
    SWEEP_FORMULA: 'x(t) · Sweep 80 Hz → 8 kHz (1,25 s)',
    INVERSE_FORMULA: 'f(t) · Filtro inverso (−6 dB/ott)',
    DELTA_FORMULA: 'x(t) * f(t) = δ(t) · Impulso di Dirac',
    SWEEP_STATUS: 'Sweep esponenziale x(t): la frequenza cresce esponenzialmente nel tempo.',
    INVERSE_STATUS: 'Filtro inverso f(t): sweep invertito nel tempo con inviluppo −6 dB/ottava.',
    MUTED_SUFFIX: ' (audio silenziato)'
  });

  // Stile attivo applicato: Stile Easy (Onda spettrale su fondo ossidiana)
  let activeStyle = STILE_EASY;

  const CIRCLE_GAP_CONFIG = Object.freeze({
    DESKTOP_FALLBACK_CHAR_PX: 13.2,
    MOBILE_FALLBACK_CHAR_PX: 14.0,
    DESKTOP_PADDING_PX: 30,
    MOBILE_PADDING_PX: 24,
    HOVER_BOLD_FACTOR: 1.08,
    MAX_GAP_HALF_ANGLE: Math.PI * 0.78,
    GUIDE_EXTRA_RAD: 0.35,
    MIN_GUIDE_SPAN_RAD: 0.72,
    MAX_GUIDE_SPAN_RAD: Math.PI * 0.92,
    BACK_HOME_FALLBACK_CHAR_PX: 10.2,
    BACK_HOME_PADDING_PX: 20
  });

  // -------------------------------------------------------------------------
  // REGISTRO DEI CERCHI (COORDINATE DINAMICHE: Desktop Orizzontale | Mobile Verticale)
  // -------------------------------------------------------------------------
  const CIRCLES_REGISTRY = [
    // --- ONDA 1: LABORATORIO VIRTUALE (5 ONDE CONCENTRICHE, DISTANZE ARMONIZZATE E AMPIE) ---
    {
      id: 'lab-c1',
      system: 'laboratorio',
      cx: 540, cy: 475, radius: 100, labelAngle: 0.85 * Math.PI,
      mobileCx: 300, mobileCy: 360, mobileRadius: 78, mobileLabelAngle: 0.85 * Math.PI,
      labelText: '1 • Acquisizione 3D',
      isPhase: true,
      phaseIndex: 0
    },
    {
      id: 'lab-c2',
      system: 'laboratorio',
      cx: 540, cy: 475, radius: 162, labelAngle: 0.25 * Math.PI,
      mobileCx: 300, mobileCy: 360, mobileRadius: 118, mobileLabelAngle: 0.25 * Math.PI,
      labelText: '2 • Risposte all \'Impulso',
      isPhase: true,
      phaseIndex: 1
    },
    {
      id: 'lab-c3',
      system: 'laboratorio',
      cx: 540, cy: 475, radius: 224, labelAngle: 1.25 * Math.PI,
      mobileCx: 300, mobileCy: 360, mobileRadius: 158, mobileLabelAngle: 1.25 * Math.PI,
      labelText: '3 • Armoniche Sferiche',
      isPhase: true,
      phaseIndex: 2
    },
    {
      id: 'lab-c4',
      system: 'laboratorio',
      cx: 540, cy: 475, radius: 286, labelAngle: 1.75 * Math.PI,
      mobileCx: 300, mobileCy: 360, mobileRadius: 198, mobileLabelAngle: 1.75 * Math.PI,
      labelText: '4 • Realtà Virtuale 6DoF',
      isPhase: true,
      phaseIndex: 3
    },
    {
      id: 'lab-c5',
      system: 'laboratorio',
      cx: 540, cy: 475, radius: 348, labelAngle: 0.00 * Math.PI,
      mobileCx: 300, mobileCy: 360, mobileRadius: 238, mobileLabelAngle: 0.05 * Math.PI,
      labelText: '5 • Restituzione Immersiva',
      isPhase: true,
      phaseIndex: 4
    },

    // --- ONDA 2: RETE & RICERCA (Partner, Crediti, Pubblicazioni - CONTINUITÀ ACUSTICA) ---
    {
      id: 'part-c1',
      system: 'partnership',
      cx: 1240, cy: 295, radius: 76, labelAngle: 0.90 * Math.PI,
      mobileCx: 300, mobileCy: 890, mobileRadius: 78, mobileLabelAngle: 0.85 * Math.PI,
      labelText: 'Partner',
      isPhase: false
    },
    {
      id: 'part-c2',
      system: 'credits',
      cx: 1240, cy: 295, radius: 130, labelAngle: 1.65 * Math.PI,
      mobileCx: 300, mobileCy: 890, mobileRadius: 130, mobileLabelAngle: 1.65 * Math.PI,
      labelText: 'Crediti',
      isPhase: false
    },
    {
      id: 'part-c3',
      system: 'pubblicazioni',
      cx: 1240, cy: 295, radius: 184, labelAngle: 0.00 * Math.PI,
      mobileCx: 300, mobileCy: 890, mobileRadius: 182, mobileLabelAngle: 0.15 * Math.PI,
      labelText: 'Pubblicazioni',
      isPhase: false
    },

    // --- ONDA 3: ARCHIVIO (Timeline & Gallery - RACCORDO FLUIDO) ---
    {
      id: 'cred-c1',
      system: 'timeline',
      cx: 1240, cy: 700, radius: 76, labelAngle: 0.85 * Math.PI,
      mobileCx: 300, mobileCy: 1340, mobileRadius: 85, mobileLabelAngle: 0.85 * Math.PI,
      labelText: 'Timeline',
      isPhase: false
    },
    {
      id: 'cred-c2',
      system: 'gallery',
      cx: 1240, cy: 700, radius: 130, labelAngle: 0.00 * Math.PI,
      mobileCx: 300, mobileCy: 1340, mobileRadius: 150, mobileLabelAngle: 0.05 * Math.PI,
      labelText: 'Gallery',
      isPhase: false
    }
  ];

  // Hub centrali: disattivati su richiesta dell'utente per massima pulizia ed eleganza acustica
  const SYSTEM_HUBS = [];

  function isMobileViewport() {
    return window.innerWidth <= 900;
  }

  function getCircleCoords(c) {
    const isMob = isMobileViewport();
    return {
      cx: isMob ? (c.mobileCx || c.cx) : c.cx,
      cy: isMob ? (c.mobileCy || c.cy) : c.cy,
      radius: isMob ? (c.mobileRadius || c.radius) : c.radius,
      labelAngle: isMob ? (c.mobileLabelAngle || c.labelAngle) : c.labelAngle
    };
  }

  // -------------------------------------------------------------------------
  // STATO DINAMICO DELL'INTERAZIONE
  // -------------------------------------------------------------------------
  const state = {
    activeSection: 'laboratorio',
    currentPhaseIndex: 0,
    currentGalleryTrioIndex: 0,
    galleryCategory: GALLERY_CATEGORY.ALL,
    galleryLightboxOpen: false,
    lightboxSource: LIGHTBOX_SOURCE.GALLERY,
    lightboxPhaseIndex: 0,
    lightboxPhaseMediaIndex: 0,
    currentLightboxIndex: 0,
    activeMapCityId: CAMPAIGN_CITIES[0].id,
    room3dOpen: false,
    room3dSourceKind: ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR,
    room3dSimMode: SIMULATOR_MODE.PROJECTION,
    portalOpen: false,
    audioMuted: false,
    audioUnlockedOnce: false,
    audioPromptDismissed: false,
    suppressHoverAudioUntil: 0,
    introRippleAudioPlayed: false,
    initialIntroStarted: false,
    initialIntroCompleted: false,

    circles: {}
  };

  CIRCLES_REGISTRY.forEach(function (c) {
    state.circles[c.id] = {
      isHovered: false,
      motionEnergy: 0,
      pulsePhase: Math.random() * Math.PI * 2
    };
  });

  const circleDOM = {};

  // -------------------------------------------------------------------------
  // SINTESI ACUSTICA (Web Audio API — Motore Armonico Morbido & Riverbero)
  // -------------------------------------------------------------------------
  const AUDIO_WAVEFORM = Object.freeze({
    SINE: 'sine',
    LOWPASS: 'lowpass'
  });

  const AUDIO_BUS_CONFIG = Object.freeze({
    MASTER_FILTER_HZ: 3200,
    MASTER_FILTER_Q: 0.5,
    COMP_THRESHOLD_DB: -16,
    COMP_KNEE_DB: 24,
    COMP_RATIO: 4,
    COMP_ATTACK_SEC: 0.02,
    COMP_RELEASE_SEC: 0.25,
    REVERB_DURATION_SEC: 1.6,
    REVERB_DECAY_RATE: 3.0,
    REVERB_DAMPING_HZ: 2400,
    DRY_MIX: 0.85,
    WET_MIX: 0.28,
    DEFAULT_VOICE_FREQ: 220.0,
    BACK_HOME_FREQ: 329.63,
    PORTAL_MEDIA_FREQ: 246.94
  });

  const VOICE_HARMONICS = Object.freeze({
    CHORUS_DETUNE_CENTS: 3.5,
    CHORUS_GAIN: 0.32,
    OCTAVE_RATIO: 2.0,
    OCTAVE_GAIN: 0.20,
    FIFTH_RATIO: 1.5,
    FIFTH_GAIN: 0.12
  });

  const VOICE_ENVELOPE = Object.freeze({
    EXP_RAMP_FLOOR: 0.0001,
    SILENT_GAIN: 0,
    IDLE_INTENSITY_EPS: 0.005,
    NOTE_ZERO_SNAP_SEC: 0.015,
    INTENSITY_CURVE_EXP: 1.6,
    ATTACK_TAU_SEC: 0.14,
    RELEASE_TAU_SEC: 0.24,
    FILTER_TAU_SEC: 0.18,
    SILENCE_FADE_SEC: 0.12,
    TAB_HIDE_FADE_SEC: 0.03,
    MUTE_FADE_SEC: 0.08,
    UNMUTE_FADE_SEC: 0.12
  });

  // Margini temporali per sospendere l'AudioContext quando nessun suono o riverbero è attivo
  const AUDIO_IDLE_CONFIG = Object.freeze({
    REVERB_TAIL_MS: 1850,
    VOICE_RELEASE_TAIL_MS: 1200,
    MUTE_SUSPEND_DELAY_MS: 220,
    TAB_HIDE_SUSPEND_DELAY_MS: 160,
    IDLE_TIMER_BUFFER_MS: 60,
    ESS_END_TAIL_MS: 140,
    UNLOCK_GRACE_MS: 600
  });

  const AUDIO_CTX_STATE = Object.freeze({
    RUNNING: 'running',
    SUSPENDED: 'suspended',
    INTERRUPTED: 'interrupted'
  });

  const AUDIO_SESSION_TYPE = Object.freeze({
    PLAYBACK: 'playback'
  });

  const PAGE_BG_REASON = Object.freeze({
    HIDDEN: 'hidden',
    BLUR: 'blur',
    PAGEHIDE: 'pagehide'
  });

  const WAVE_RENDER_CONFIG = Object.freeze({
    REST_AMP_EPS: 0.01,
    FULL_CIRCLE_EPS: 0.001,
    POLYLINE_POINTS: 100
  });

  const SILENT_WAV_SPEC = Object.freeze({
    SAMPLE_RATE_HZ: 8000,
    DURATION_SAMPLES: 800,
    HEADER_BYTES: 44,
    PCM_CENTER_U8: 128
  });

  const CHIME_CONFIG = Object.freeze({
    ZOOM_PARTIALS: Object.freeze([
      Object.freeze({ ratio: 1.0, gain: 0.070 }),
      Object.freeze({ ratio: VOICE_HARMONICS.FIFTH_RATIO, gain: 0.035 }),
      Object.freeze({ ratio: VOICE_HARMONICS.OCTAVE_RATIO, gain: 0.025 })
    ]),
    ZOOM_FILTER_MULT: 3.2,
    ZOOM_FILTER_Q: 0.7,
    ZOOM_ATTACK_SEC: 0.09,
    ZOOM_DECAY_SEC: 0.95,
    ZOOM_STOP_SEC: 1.05,
    RETURN_CHORD_HZ: Object.freeze([440.00, 329.63, 277.18, 220.00]),
    RETURN_STAGGER_SEC: 0.09,
    RETURN_ATTACK_SEC: 0.07,
    RETURN_DECAY_SEC: 0.95,
    RETURN_STOP_SEC: 1.05,
    RETURN_PEAK_GAIN: 0.055,
    RETURN_FILTER_MULT: 3.2,
    STEP_BASE_HZ: 329.63,
    STEP_OVERTONE_HZ: 440.00,
    STEP_BASE_GAIN: 0.055,
    STEP_OVERTONE_GAIN: 0.020,
    STEP_FILTER_HZ: 1600,
    STEP_ATTACK_SEC: 0.045,
    STEP_DECAY_SEC: 0.48,
    STEP_STOP_SEC: 0.55,
    RIPPLE_FILTER_MULT: 3.5,
    RIPPLE_ATTACK_SEC: 0.06,
    RIPPLE_DECAY_SEC: 0.90,
    RIPPLE_STOP_SEC: 0.98,
    RIPPLE_PEAK_GAIN: 0.045,
    RIPPLE_OCTAVE_RATIO: 0.22
  });

  let audioCtx = null;
  let masterGainNode = null;
  let masterCompressorNode = null;
  let essDryGainNode = null;
  const audioNodes = {};
  let audioBusyUntilMs = 0;
  let audioSuspendPending = false;
  let muteSuspendTimerId = null;
  let idleSuspendTimerId = null;
  let tabHideSuspendTimerId = null;
  let legacyIosKeepaliveAudio = null;

  function isAudioContextPaused(ctx) {
    return Boolean(ctx && (ctx.state === AUDIO_CTX_STATE.SUSPENDED || ctx.state === AUDIO_CTX_STATE.INTERRUPTED));
  }

  // Imposta la sessione audio iOS su playback per ignorare il selettore hardware silenzioso
  function configureIosPlaybackAudioSession() {
    if (typeof navigator === 'undefined' || !navigator.audioSession) return;

    try {
      if (navigator.audioSession.type !== AUDIO_SESSION_TYPE.PLAYBACK) {
        navigator.audioSession.type = AUDIO_SESSION_TYPE.PLAYBACK;
      }
    } catch (err) { }
  }

  function needsLegacyIosPlaybackFallback() {
    if (typeof navigator === 'undefined') return false;
    if (navigator.audioSession) return false;

    const ua = navigator.userAgent || '';
    const isIosUa = /iPad|iPhone|iPod/.test(ua);
    const isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    return isIosUa || isIpadOs;
  }

  // Genera un breve WAV silenzioso in PCM a 8 bit per attivare il canale media su iOS legacy
  function buildSilentWavDataUri() {
    const dataSize = SILENT_WAV_SPEC.DURATION_SAMPLES;
    const buffer = new ArrayBuffer(SILENT_WAV_SPEC.HEADER_BYTES + dataSize);
    const view = new DataView(buffer);

    function writeAscii(offset, text) {
      for (let i = 0; i < text.length; i++) {
        view.setUint8(offset + i, text.charCodeAt(i));
      }
    }

    writeAscii(0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    writeAscii(8, 'WAVE');
    writeAscii(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, SILENT_WAV_SPEC.SAMPLE_RATE_HZ, true);
    view.setUint32(28, SILENT_WAV_SPEC.SAMPLE_RATE_HZ, true);
    view.setUint16(32, 1, true);
    view.setUint16(34, 8, true);
    writeAscii(36, 'data');
    view.setUint32(40, dataSize, true);

    const bytes = new Uint8Array(buffer);
    bytes.fill(SILENT_WAV_SPEC.PCM_CENTER_U8, SILENT_WAV_SPEC.HEADER_BYTES);

    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return 'data:audio/wav;base64,' + btoa(binary);
  }

  function startLegacyIosAudioKeepalive() {
    if (!needsLegacyIosPlaybackFallback() || state.audioMuted) return;

    if (!legacyIosKeepaliveAudio) {
      legacyIosKeepaliveAudio = new Audio(buildSilentWavDataUri());
      legacyIosKeepaliveAudio.loop = true;
      legacyIosKeepaliveAudio.playsInline = true;
      legacyIosKeepaliveAudio.preload = 'auto';
    }

    if (legacyIosKeepaliveAudio.paused) {
      legacyIosKeepaliveAudio.play().catch(function () { });
    }
  }

  function stopLegacyIosAudioKeepalive() {
    if (!legacyIosKeepaliveAudio || legacyIosKeepaliveAudio.paused) return;

    try {
      legacyIosKeepaliveAudio.pause();
    } catch (err) { }
  }

  // Estende la finestra di attività audio e riattiva il contesto se era sospeso a riposo
  function markAudioActive(durationMs) {
    if (state.audioMuted || !state.audioPromptDismissed) return;

    if (muteSuspendTimerId) {
      clearTimeout(muteSuspendTimerId);
      muteSuspendTimerId = null;
    }

    if (tabHideSuspendTimerId) {
      clearTimeout(tabHideSuspendTimerId);
      tabHideSuspendTimerId = null;
    }

    audioBusyUntilMs = Math.max(audioBusyUntilMs, performance.now() + durationMs);

    if (idleSuspendTimerId) {
      clearTimeout(idleSuspendTimerId);
    }
    const waitMs = Math.max(0, audioBusyUntilMs - performance.now()) + AUDIO_IDLE_CONFIG.IDLE_TIMER_BUFFER_MS;
    idleSuspendTimerId = setTimeout(function () {
      idleSuspendTimerId = null;
      suspendAudioIfIdle();
    }, waitMs);

    if (isAudioContextPaused(audioCtx) && state.audioUnlockedOnce) {
      configureIosPlaybackAudioSession();
      audioCtx.resume().catch(function () { });
    }
  }

  // Garantisce che l'AudioContext sia attivo prima di schedulare un suono one-shot
  function runWhenAudioRunning(durationMs, playFn) {
    if (!audioCtx || state.audioMuted || !state.audioPromptDismissed) return;

    markAudioActive(durationMs);

    if (audioCtx.state === AUDIO_CTX_STATE.RUNNING) {
      playFn();
      return;
    }

    if (isAudioContextPaused(audioCtx)) {
      configureIosPlaybackAudioSession();
      audioCtx.resume().then(function () {
        if (audioCtx && audioCtx.state === AUDIO_CTX_STATE.RUNNING && !state.audioMuted) {
          playFn();
        }
      }).catch(function () { });
    }
  }

  // Azzera istantaneamente i guadagni delle voci persistenti prima della sospensione
  function snapAllVoiceGainsToZero() {
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    Object.keys(audioNodes).forEach(function (key) {
      const voice = audioNodes[key];
      if (!voice || !voice.gain) return;

      voice.currentGain = VOICE_ENVELOPE.SILENT_GAIN;
      voice.gain.gain.cancelScheduledValues(now);
      voice.gain.gain.setValueAtTime(VOICE_ENVELOPE.SILENT_GAIN, now);
    });
  }

  // Sospende il grafo Web Audio quando non ci sono suoni né code di riverbero in corso
  // così l'icona dell'altoparlante nella scheda del browser si spegne a riposo
  function suspendAudioIfIdle() {
    if (!audioCtx || audioCtx.state !== 'running' || audioSuspendPending) return;
    if (essDemoState && essDemoState.activeSource) return;
    if (!state.audioMuted && performance.now() < audioBusyUntilMs) return;

    snapAllVoiceGainsToZero();
    audioSuspendPending = true;

    audioCtx.suspend().then(function () {
      audioSuspendPending = false;
      const hasPendingAudio = (performance.now() < audioBusyUntilMs) || (essDemoState && essDemoState.activeSource);
      if (!state.audioMuted && hasPendingAudio) {
        audioCtx.resume().catch(function () { });
      }
    }).catch(function () {
      audioSuspendPending = false;
    });
  }

  function getAudioOutputNode() {
    return masterGainNode || audioCtx.destination;
  }

  function getEssDryOutputNode() {
    return essDryGainNode || masterCompressorNode || audioCtx.destination;
  }

  // Genera una risposta all'impulso stereo morbida per dare coda acustica naturale ai toni
  function createHarmonicReverbBuffer(ctx, durationSec, decayRate) {
    try {
      const sampleRate = ctx.sampleRate;
      const length = Math.max(1, Math.floor(sampleRate * durationSec));
      const impulse = ctx.createBuffer(2, length, sampleRate);
      const rcCoeff = 1 / (2 * Math.PI * AUDIO_BUS_CONFIG.REVERB_DAMPING_HZ);
      const dt = 1 / sampleRate;
      const alpha = dt / (rcCoeff + dt);

      for (let ch = 0; ch < 2; ch++) {
        const channelData = impulse.getChannelData(ch);
        let prevSample = 0;

        for (let i = 0; i < length; i++) {
          const progress = i / length;
          const fadeIn = Math.min(1, i / (sampleRate * 0.015));
          const env = fadeIn * Math.pow(1 - progress, decayRate);
          const white = Math.random() * 2 - 1;
          prevSample = prevSample + alpha * (white - prevSample);
          channelData[i] = prevSample * env;
        }
      }

      return impulse;
    } catch (e) {
      return null;
    }
  }

  function initAudioContext() {
    if (audioCtx) return;
    try {
      configureIosPlaybackAudioSession();
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      audioCtx = new AudioContext();

      // Bus master: somma segnale dry + riverbero morbido, filtro caldo e limiter dolce
      masterGainNode = audioCtx.createGain();
      const initialMaster = state.audioMuted ? VOICE_ENVELOPE.SILENT_GAIN : activeStyle.audio.masterVolume;
      masterGainNode.gain.setValueAtTime(initialMaster, audioCtx.currentTime);

      const masterFilter = audioCtx.createBiquadFilter();
      masterFilter.type = AUDIO_WAVEFORM.LOWPASS;
      masterFilter.frequency.setValueAtTime(AUDIO_BUS_CONFIG.MASTER_FILTER_HZ, audioCtx.currentTime);
      masterFilter.Q.setValueAtTime(AUDIO_BUS_CONFIG.MASTER_FILTER_Q, audioCtx.currentTime);

      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(AUDIO_BUS_CONFIG.COMP_THRESHOLD_DB, audioCtx.currentTime);
      compressor.knee.setValueAtTime(AUDIO_BUS_CONFIG.COMP_KNEE_DB, audioCtx.currentTime);
      compressor.ratio.setValueAtTime(AUDIO_BUS_CONFIG.COMP_RATIO, audioCtx.currentTime);
      compressor.attack.setValueAtTime(AUDIO_BUS_CONFIG.COMP_ATTACK_SEC, audioCtx.currentTime);
      compressor.release.setValueAtTime(AUDIO_BUS_CONFIG.COMP_RELEASE_SEC, audioCtx.currentTime);

      const dryGain = audioCtx.createGain();
      dryGain.gain.setValueAtTime(AUDIO_BUS_CONFIG.DRY_MIX, audioCtx.currentTime);
      masterGainNode.connect(dryGain);
      dryGain.connect(masterFilter);

      const reverbBuffer = createHarmonicReverbBuffer(
        audioCtx,
        AUDIO_BUS_CONFIG.REVERB_DURATION_SEC,
        AUDIO_BUS_CONFIG.REVERB_DECAY_RATE
      );
      if (reverbBuffer) {
        const convolver = audioCtx.createConvolver();
        convolver.buffer = reverbBuffer;
        const wetGain = audioCtx.createGain();
        wetGain.gain.setValueAtTime(AUDIO_BUS_CONFIG.WET_MIX, audioCtx.currentTime);
        masterGainNode.connect(convolver);
        convolver.connect(wetGain);
        wetGain.connect(masterFilter);
      }

      masterCompressorNode = compressor;
      masterFilter.connect(compressor);
      compressor.connect(audioCtx.destination);

      // Ramo dry per segnali di laboratorio ESS senza riverbero artificiale
      essDryGainNode = audioCtx.createGain();
      essDryGainNode.gain.setValueAtTime(initialMaster, audioCtx.currentTime);
      essDryGainNode.connect(compressor);

      CIRCLES_REGISTRY.forEach(function (c) {
        const freq = activeStyle.audio.frequencies[c.id] || AUDIO_BUS_CONFIG.DEFAULT_VOICE_FREQ;
        createAudioVoice(c.id, freq);
      });

      // Voci audio dedicate per il pulsante rotante "Torna alla Home" e l'immagine circolare
      createAudioVoice('back-home', AUDIO_BUS_CONFIG.BACK_HOME_FREQ);
      createAudioVoice('portal-media', AUDIO_BUS_CONFIG.PORTAL_MEDIA_FREQ);

      // Tenta l'attivazione immediata all'avvio
      audioCtx.resume().then(function () {
        if (audioCtx.state === 'running') {
          detachUnlockListeners();
        }
      }).catch(function () { });
    } catch (err) {
      console.warn('Audio non supportato:', err);
    }
  }

  function createAudioVoice(id, freq) {
    if (!audioCtx) return null;
    try {
      const now = audioCtx.currentTime;
      const filter = audioCtx.createBiquadFilter();
      filter.type = AUDIO_WAVEFORM.LOWPASS;
      filter.frequency.setValueAtTime(activeStyle.audio.baseFilterCutoff, now);
      filter.Q.setValueAtTime(activeStyle.audio.filterQ, now);

      const gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(VOICE_ENVELOPE.SILENT_GAIN, now);

      // Tre parziali sinusoidali pure: fondamentale, coro caldo e ottava soffice
      const partials = [
        { freq: freq, detune: 0, level: 1.0 },
        { freq: freq, detune: VOICE_HARMONICS.CHORUS_DETUNE_CENTS, level: VOICE_HARMONICS.CHORUS_GAIN },
        { freq: freq * VOICE_HARMONICS.OCTAVE_RATIO, detune: 0, level: VOICE_HARMONICS.OCTAVE_GAIN }
      ];
      const oscillators = [];

      partials.forEach(function (spec) {
        const osc = audioCtx.createOscillator();
        osc.type = AUDIO_WAVEFORM.SINE;
        osc.frequency.setValueAtTime(spec.freq, now);
        if (spec.detune !== 0) {
          osc.detune.setValueAtTime(spec.detune, now);
        }

        const subGain = audioCtx.createGain();
        subGain.gain.setValueAtTime(spec.level, now);

        osc.connect(subGain);
        subGain.connect(filter);
        osc.start(now);
        oscillators.push(osc);
      });

      filter.connect(gainNode);
      gainNode.connect(getAudioOutputNode());

      const voiceObj = {
        osc1: oscillators[0],
        osc2: oscillators[2],
        oscillators: oscillators,
        filter: filter,
        gain: gainNode,
        baseFreq: freq,
        currentGain: VOICE_ENVELOPE.SILENT_GAIN
      };

      audioNodes[id] = voiceObj;
      return voiceObj;
    } catch (e) {
      return null;
    }
  }

  // Modula volume e filtro di una voce con attacco fluido e rilascio piu lungo
  function modulateHarmonicVoice(voice, intensity) {
    if (!audioCtx || !voice || !voice.gain || !voice.filter) return;

    const now = audioCtx.currentTime;
    const clamped = Math.max(0, Math.min(1.0, intensity));

    if (clamped <= VOICE_ENVELOPE.IDLE_INTENSITY_EPS) {
      if ((voice.currentGain || VOICE_ENVELOPE.SILENT_GAIN) === VOICE_ENVELOPE.SILENT_GAIN) return;

      voice.currentGain = VOICE_ENVELOPE.SILENT_GAIN;
      voice.gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, now, VOICE_ENVELOPE.RELEASE_TAU_SEC);
      return;
    }

    markAudioActive(AUDIO_IDLE_CONFIG.VOICE_RELEASE_TAIL_MS + AUDIO_IDLE_CONFIG.REVERB_TAIL_MS);

    const targetVol = Math.pow(clamped, VOICE_ENVELOPE.INTENSITY_CURVE_EXP) * activeStyle.audio.maxVoiceGain;
    const targetCutoff = activeStyle.audio.baseFilterCutoff + clamped * activeStyle.audio.filterModulationRange;
    const tau = targetVol >= (voice.currentGain || VOICE_ENVELOPE.SILENT_GAIN)
      ? VOICE_ENVELOPE.ATTACK_TAU_SEC
      : VOICE_ENVELOPE.RELEASE_TAU_SEC;

    voice.currentGain = targetVol;
    voice.gain.gain.setTargetAtTime(targetVol, now, tau);
    voice.filter.frequency.setTargetAtTime(targetCutoff, now, VOICE_ENVELOPE.FILTER_TAU_SEC);
  }

  const AUDIO_MUTE_MODE = Object.freeze({
    ACTIVE: 'active',
    MUTED: 'muted'
  });

  const AUDIO_PROMPT_CONFIG = Object.freeze({
    CHECK_DELAY_MS: 0,
    VISIBLE_CLASS: 'visible',
    REOPENED_CLASS: 'is-reopened',
    OVERLAY_ID: 'audioPromptOverlay',
    ENABLE_BTN_ID: 'btnAudioPromptEnable',
    MUTE_BTN_ID: 'btnAudioPromptMute',
    CLOSE_BTN_ID: 'btnAudioPromptClose',
    INFO_BTN_ID: 'btnIntroInfo',
    INFO_MOBILE_BTN_ID: 'btnIntroInfoMobile'
  });

  let lastIntroTriggerEl = null;

  function updateAudioMuteUI() {
    const muteToggle = document.getElementById('btnAudioMute');
    const muteLabel = document.getElementById('audioMuteLabel');
    if (muteToggle) muteToggle.classList.toggle('muted', state.audioMuted);
    if (muteLabel) muteLabel.textContent = state.audioMuted ? 'Audio Spento' : 'Audio Attivo';

    const drawerToggle = document.getElementById('btnDrawerAudioToggle');
    const drawerLabel = document.getElementById('drawerAudioStatusLabel') || document.getElementById('drawerAudioLabel');
    if (drawerToggle) drawerToggle.classList.toggle('muted', state.audioMuted);
    if (drawerLabel) drawerLabel.textContent = state.audioMuted ? 'Audio Spento' : 'Audio Attivo';
  }

  // Sincronizza lo stato globale attivo/silenzioso e i gain del bus master
  function setAudioMuteMode(mode) {
    state.audioMuted = mode === AUDIO_MUTE_MODE.MUTED;
    updateAudioMuteUI();

    if (muteSuspendTimerId) {
      clearTimeout(muteSuspendTimerId);
      muteSuspendTimerId = null;
    }

    if (!audioCtx) {
      if (state.audioMuted) stopLegacyIosAudioKeepalive();
      return;
    }

    if (masterGainNode) {
      const targetMaster = state.audioMuted ? VOICE_ENVELOPE.SILENT_GAIN : activeStyle.audio.masterVolume;
      const fadeTau = state.audioMuted ? VOICE_ENVELOPE.MUTE_FADE_SEC : VOICE_ENVELOPE.UNMUTE_FADE_SEC;
      masterGainNode.gain.setTargetAtTime(targetMaster, audioCtx.currentTime, fadeTau);
      if (essDryGainNode) {
        essDryGainNode.gain.setTargetAtTime(targetMaster, audioCtx.currentTime, fadeTau);
      }
    }

    if (state.audioMuted) {
      audioBusyUntilMs = 0;
      if (idleSuspendTimerId) {
        clearTimeout(idleSuspendTimerId);
        idleSuspendTimerId = null;
      }
      stopEssDemoPlayback();
      stopSoundscapeExcerpt();
      stopLegacyIosAudioKeepalive();
      silenceAllVoices(VOICE_ENVELOPE.MUTE_FADE_SEC);
      muteSuspendTimerId = setTimeout(suspendAudioIfIdle, AUDIO_IDLE_CONFIG.MUTE_SUSPEND_DELAY_MS);
    }
  }

  function scheduleInitialHomeEmergence(delayMs) {
    if (state.initialIntroStarted || state.initialIntroCompleted || state.portalOpen || state.room3dOpen) return;
    setTimeout(function () {
      if (!state.initialIntroStarted && !state.initialIntroCompleted && !state.portalOpen && !state.room3dOpen) {
        triggerInitialEmergenceIntro();
      }
    }, typeof delayMs === 'number' ? delayMs : 120);
  }

  let introHideTimerId = null;

  function dismissAudioPrompt() {
    state.audioPromptDismissed = true;
    const overlay = document.getElementById(AUDIO_PROMPT_CONFIG.OVERLAY_ID);
    if (!overlay) return;

    const wasReopened = overlay.classList.contains(AUDIO_PROMPT_CONFIG.REOPENED_CLASS);
    overlay.classList.remove(AUDIO_PROMPT_CONFIG.VISIBLE_CLASS, AUDIO_PROMPT_CONFIG.REOPENED_CLASS);
    overlay.setAttribute('aria-hidden', 'true');

    if (introHideTimerId) clearTimeout(introHideTimerId);
    introHideTimerId = setTimeout(function () {
      if (!overlay.classList.contains(AUDIO_PROMPT_CONFIG.VISIBLE_CLASS)) {
        overlay.classList.add('is-hidden');
      }
      introHideTimerId = null;
    }, 340);

    if (wasReopened && lastIntroTriggerEl && typeof lastIntroTriggerEl.focus === 'function') {
      lastIntroTriggerEl.focus({ preventScroll: true });
      lastIntroTriggerEl = null;
    }
  }

  // Mostra la schermata introduttiva al primo caricamento finché l'utente non sceglie
  function showAudioPromptOnLoad() {
    if (state.audioPromptDismissed || state.room3dOpen) return;

    const overlay = document.getElementById(AUDIO_PROMPT_CONFIG.OVERLAY_ID);
    if (!overlay) return;

    if (introHideTimerId) {
      clearTimeout(introHideTimerId);
      introHideTimerId = null;
    }
    overlay.classList.remove('is-hidden', AUDIO_PROMPT_CONFIG.REOPENED_CLASS);
    overlay.classList.add(AUDIO_PROMPT_CONFIG.VISIBLE_CLASS);
    overlay.setAttribute('aria-hidden', 'false');
    overlay.scrollTop = 0;
    overlay.focus({ preventScroll: true });
  }

  // Riapre la schermata introduttiva e guida tramite l'icona Info (senza alterare l'audio finché l'utente non sceglie)
  function reopenIntroOverlay(triggerEl) {
    closeMobileNavDrawer();
    if (state.room3dOpen) {
      closeRoom3dModal(URL_SYNC_MODE.PUSH);
    }
    lastIntroTriggerEl = triggerEl || null;

    const overlay = document.getElementById(AUDIO_PROMPT_CONFIG.OVERLAY_ID);
    if (!overlay) return;

    if (introHideTimerId) {
      clearTimeout(introHideTimerId);
      introHideTimerId = null;
    }
    overlay.classList.remove('is-hidden');
    void overlay.offsetWidth;
    overlay.classList.add(AUDIO_PROMPT_CONFIG.REOPENED_CLASS, AUDIO_PROMPT_CONFIG.VISIBLE_CLASS);
    overlay.setAttribute('aria-hidden', 'false');
    overlay.scrollTop = 0;
    overlay.focus({ preventScroll: true });
  }

  function initAudioPromptControls() {
    const enableBtn = document.getElementById(AUDIO_PROMPT_CONFIG.ENABLE_BTN_ID);
    const muteBtn = document.getElementById(AUDIO_PROMPT_CONFIG.MUTE_BTN_ID);
    const closeBtn = document.getElementById(AUDIO_PROMPT_CONFIG.CLOSE_BTN_ID);
    const infoBtn = document.getElementById(AUDIO_PROMPT_CONFIG.INFO_BTN_ID);
    const infoMobileBtn = document.getElementById(AUDIO_PROMPT_CONFIG.INFO_MOBILE_BTN_ID);

    if (enableBtn) {
      enableBtn.addEventListener('click', function () {
        setAudioMuteMode(AUDIO_MUTE_MODE.ACTIVE);
        dismissAudioPrompt();
        ensureAudioUnlocked(function () {
          if (state.portalOpen) playPhaseStepSound();
        });
        // Garanzia di comparsa delle onde anche se l'audio fosse bloccato/non supportato
        scheduleInitialHomeEmergence(240);
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        setAudioMuteMode(AUDIO_MUTE_MODE.MUTED);
        dismissAudioPrompt();
        scheduleInitialHomeEmergence(120);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        dismissAudioPrompt();
        scheduleInitialHomeEmergence(120);
      });
    }

    if (infoBtn) {
      infoBtn.addEventListener('click', function () {
        reopenIntroOverlay(infoBtn);
      });
    }

    if (infoMobileBtn) {
      infoMobileBtn.addEventListener('click', function () {
        reopenIntroOverlay(infoMobileBtn);
      });
    }

    document.addEventListener('keydown', function (e) {
      const overlay = document.getElementById(AUDIO_PROMPT_CONFIG.OVERLAY_ID);
      if (!overlay || !overlay.classList.contains(AUDIO_PROMPT_CONFIG.VISIBLE_CLASS)) return;

      trapDialogFocus(e, overlay);

      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();

      const isReopened = overlay.classList.contains(AUDIO_PROMPT_CONFIG.REOPENED_CLASS);
      if (!isReopened) {
        setAudioMuteMode(AUDIO_MUTE_MODE.MUTED);
      }
      dismissAudioPrompt();
      scheduleInitialHomeEmergence(120);
    });
  }

  function ensureAudioUnlocked(callback) {
    if (state.audioMuted) return;

    configureIosPlaybackAudioSession();
    startLegacyIosAudioKeepalive();

    if (!audioCtx) initAudioContext();
    if (!audioCtx) return;

    // Non riattivare il contesto a riposo per semplici eventi passivi senza suoni in coda:
    // saranno le funzioni che emettono audio a riprendere il contesto al momento opportuno.
    if (state.audioUnlockedOnce && typeof callback !== 'function') return;

    audioBusyUntilMs = Math.max(audioBusyUntilMs, performance.now() + AUDIO_IDLE_CONFIG.UNLOCK_GRACE_MS);

    function onUnlocked() {
      state.audioUnlockedOnce = true;
      markAudioActive(AUDIO_IDLE_CONFIG.UNLOCK_GRACE_MS);
      detachUnlockListeners();
      dismissAudioPrompt();
      if (!state.portalOpen) {
        if (!state.initialIntroStarted && !state.initialIntroCompleted) {
          state.introRippleAudioPlayed = true;
          triggerInitialEmergenceIntro();
        } else if (!state.introRippleAudioPlayed) {
          state.introRippleAudioPlayed = true;
          triggerIntroExpansionRipple();
        }
      }
      if (typeof callback === 'function') callback();
    }

    if (audioCtx.state === AUDIO_CTX_STATE.RUNNING) {
      onUnlocked();
      return;
    }

    if (isAudioContextPaused(audioCtx)) {
      audioCtx.resume().then(function () {
        if (audioCtx.state === AUDIO_CTX_STATE.RUNNING) {
          onUnlocked();
        }
      }).catch(function () { });
    }
  }

  // Ascoltatori reattivi su qualsiasi movimento del mouse, tocco o tasto
  const UNLOCK_EVENTS = [
    'pointermove', 'mousemove', 'mouseenter', 'mouseover', 'wheel',
    'pointerdown', 'mousedown', 'touchstart', 'touchend', 'keydown'
  ];
  function onUserWakeGesture() {
    if (!state.audioPromptDismissed || state.audioMuted || state.audioUnlockedOnce) return;
    ensureAudioUnlocked();
  }
  function attachUnlockListeners() {
    UNLOCK_EVENTS.forEach(function (evt) {
      window.addEventListener(evt, onUserWakeGesture, { capture: true, passive: true });
      document.addEventListener(evt, onUserWakeGesture, { capture: true, passive: true });
    });
  }
  function detachUnlockListeners() {
    UNLOCK_EVENTS.forEach(function (evt) {
      window.removeEventListener(evt, onUserWakeGesture, { capture: true });
      document.removeEventListener(evt, onUserWakeGesture, { capture: true });
    });
  }

  // -------------------------------------------------------------------------
  // SILENZIAMENTO RIGOROSO DI TUTTE LE VOCI AUDIO RESIDUE
  // (Evita droni continui al cambio pagina o al ritorno alla home)
  // -------------------------------------------------------------------------
  function silenceAllVoices(fadeSec) {
    if (!audioCtx) return;
    const time = audioCtx.currentTime;
    const ramp = fadeSec || VOICE_ENVELOPE.SILENCE_FADE_SEC;

    backHomeState.isHovered = false;
    backHomeState.motionEnergy = 0;
    mediaWaveState.isHovered = false;
    mediaWaveState.motionEnergy = 0;

    CIRCLES_REGISTRY.forEach(function (c) {
      if (state.circles[c.id]) {
        state.circles[c.id].isHovered = false;
        state.circles[c.id].motionEnergy = 0;
      }
      if (audioNodes[c.id] && audioNodes[c.id].gain) {
        try {
          audioNodes[c.id].currentGain = VOICE_ENVELOPE.SILENT_GAIN;
          audioNodes[c.id].gain.gain.cancelScheduledValues(time);
          audioNodes[c.id].gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, time, ramp);
        } catch (e) { }
      }
    });

    if (audioNodes['back-home'] && audioNodes['back-home'].gain) {
      try {
        audioNodes['back-home'].currentGain = VOICE_ENVELOPE.SILENT_GAIN;
        audioNodes['back-home'].gain.gain.cancelScheduledValues(time);
        audioNodes['back-home'].gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, time, ramp);
      } catch (e) { }
    }

    if (audioNodes['portal-media'] && audioNodes['portal-media'].gain) {
      try {
        audioNodes['portal-media'].currentGain = VOICE_ENVELOPE.SILENT_GAIN;
        audioNodes['portal-media'].gain.gain.cancelScheduledValues(time);
        audioNodes['portal-media'].gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, time, ramp);
      } catch (e) { }
    }
  }

  // Silenzia subito voci e stati hover quando la scheda perde visibilità o focus
  function handlePageBackgrounded(reason) {
    galleryCirclesRegistry.forEach(function (gc) {
      gc.isHovered = false;
      gc.motionEnergy = 0;
    });

    silenceAllVoices(VOICE_ENVELOPE.TAB_HIDE_FADE_SEC);

    audioBusyUntilMs = 0;
    if (idleSuspendTimerId) {
      clearTimeout(idleSuspendTimerId);
      idleSuspendTimerId = null;
    }
    if (tabHideSuspendTimerId) {
      clearTimeout(tabHideSuspendTimerId);
      tabHideSuspendTimerId = null;
    }

    if (state.room3dOpen && state.room3dSourceKind === ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR) {
      sendSimulatorCommand(SIM_COMMAND.PAUSE_AUDIO);
    }

    if (reason === PAGE_BG_REASON.HIDDEN || reason === PAGE_BG_REASON.PAGEHIDE) {
      stopLegacyIosAudioKeepalive();
    }

    if (reason === PAGE_BG_REASON.PAGEHIDE) {
      suspendAudioIfIdle();
      return;
    }

    tabHideSuspendTimerId = setTimeout(function () {
      tabHideSuspendTimerId = null;
      suspendAudioIfIdle();
    }, AUDIO_IDLE_CONFIG.TAB_HIDE_SUSPEND_DELAY_MS);
  }

  function handlePageForegrounded() {
    if (tabHideSuspendTimerId) {
      clearTimeout(tabHideSuspendTimerId);
      tabHideSuspendTimerId = null;
    }
  }

  // Crea una nota sinusoidale filtrata con inviluppo privo di scatti
  function triggerSoftFilteredNote(freq, peakGain, attackSec, decaySec, stopSec, filterHz, delaySec) {
    markAudioActive(((delaySec || 0) + stopSec) * 1000 + AUDIO_IDLE_CONFIG.REVERB_TAIL_MS);

    const startAt = audioCtx.currentTime + (delaySec || 0);
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = AUDIO_WAVEFORM.SINE;
    osc.frequency.setValueAtTime(freq, startAt);

    filter.type = AUDIO_WAVEFORM.LOWPASS;
    filter.frequency.setValueAtTime(filterHz, startAt);
    filter.Q.setValueAtTime(CHIME_CONFIG.ZOOM_FILTER_Q, startAt);

    gain.gain.setValueAtTime(VOICE_ENVELOPE.EXP_RAMP_FLOOR, startAt);
    gain.gain.exponentialRampToValueAtTime(peakGain, startAt + attackSec);
    gain.gain.exponentialRampToValueAtTime(VOICE_ENVELOPE.EXP_RAMP_FLOOR, startAt + decaySec);
    gain.gain.setValueAtTime(VOICE_ENVELOPE.SILENT_GAIN, startAt + decaySec + VOICE_ENVELOPE.NOTE_ZERO_SNAP_SEC);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(getAudioOutputNode());

    osc.start(startAt);
    osc.stop(startAt + stopSec);
  }

  // -------------------------------------------------------------------------
  // SINTESI EFFETTI SONORI TRANSIZIONI (TRIADE MORBIDA, RITORNO, FASI)
  // -------------------------------------------------------------------------
  function playZoomInChime(baseFreq) {
    if (!audioCtx || state.audioMuted || !state.audioPromptDismissed) return;
    try {
      const freq = baseFreq || AUDIO_BUS_CONFIG.DEFAULT_VOICE_FREQ;
      const filterHz = freq * CHIME_CONFIG.ZOOM_FILTER_MULT;
      const activeWindowMs = CHIME_CONFIG.ZOOM_STOP_SEC * 1000 + AUDIO_IDLE_CONFIG.REVERB_TAIL_MS;

      runWhenAudioRunning(activeWindowMs, function () {
        CHIME_CONFIG.ZOOM_PARTIALS.forEach(function (partial) {
          triggerSoftFilteredNote(
            freq * partial.ratio,
            partial.gain,
            CHIME_CONFIG.ZOOM_ATTACK_SEC,
            CHIME_CONFIG.ZOOM_DECAY_SEC,
            CHIME_CONFIG.ZOOM_STOP_SEC,
            filterHz,
            0
          );
        });
      });
    } catch (e) {
      // Ignora errori di contesto non inizializzato
    }
  }

  function playReturnChime() {
    if (!audioCtx || state.audioMuted || !state.audioPromptDismissed) return;
    try {
      const maxDelay = (CHIME_CONFIG.RETURN_CHORD_HZ.length - 1) * CHIME_CONFIG.RETURN_STAGGER_SEC;
      const activeWindowMs = (maxDelay + CHIME_CONFIG.RETURN_STOP_SEC) * 1000 + AUDIO_IDLE_CONFIG.REVERB_TAIL_MS;

      runWhenAudioRunning(activeWindowMs, function () {
        CHIME_CONFIG.RETURN_CHORD_HZ.forEach(function (freq, i) {
          triggerSoftFilteredNote(
            freq,
            CHIME_CONFIG.RETURN_PEAK_GAIN,
            CHIME_CONFIG.RETURN_ATTACK_SEC,
            CHIME_CONFIG.RETURN_DECAY_SEC,
            CHIME_CONFIG.RETURN_STOP_SEC,
            freq * CHIME_CONFIG.RETURN_FILTER_MULT,
            i * CHIME_CONFIG.RETURN_STAGGER_SEC
          );
        });
      });
    } catch (e) {
      // Ignora errori
    }
  }

  function playPhaseStepSound() {
    if (!audioCtx || state.audioMuted || !state.audioPromptDismissed) return;
    try {
      const activeWindowMs = CHIME_CONFIG.STEP_STOP_SEC * 1000 + AUDIO_IDLE_CONFIG.REVERB_TAIL_MS;

      runWhenAudioRunning(activeWindowMs, function () {
        triggerSoftFilteredNote(
          CHIME_CONFIG.STEP_BASE_HZ,
          CHIME_CONFIG.STEP_BASE_GAIN,
          CHIME_CONFIG.STEP_ATTACK_SEC,
          CHIME_CONFIG.STEP_DECAY_SEC,
          CHIME_CONFIG.STEP_STOP_SEC,
          CHIME_CONFIG.STEP_FILTER_HZ,
          0
        );
        triggerSoftFilteredNote(
          CHIME_CONFIG.STEP_OVERTONE_HZ,
          CHIME_CONFIG.STEP_OVERTONE_GAIN,
          CHIME_CONFIG.STEP_ATTACK_SEC,
          CHIME_CONFIG.STEP_DECAY_SEC,
          CHIME_CONFIG.STEP_STOP_SEC,
          CHIME_CONFIG.STEP_FILTER_HZ,
          0
        );
      });
    } catch (e) {
      // Ignora errori
    }
  }

  function playRipplePulseSound(freq) {
    if (!audioCtx || state.audioMuted || !state.audioPromptDismissed) return;

    const activeWindowMs = CHIME_CONFIG.RIPPLE_STOP_SEC * 1000 + AUDIO_IDLE_CONFIG.REVERB_TAIL_MS;
    runWhenAudioRunning(activeWindowMs, function () {
      playSineTone(freq);
    });
  }

  function playSineTone(freq) {
    try {
      const filterHz = freq * CHIME_CONFIG.RIPPLE_FILTER_MULT;
      triggerSoftFilteredNote(
        freq,
        CHIME_CONFIG.RIPPLE_PEAK_GAIN,
        CHIME_CONFIG.RIPPLE_ATTACK_SEC,
        CHIME_CONFIG.RIPPLE_DECAY_SEC,
        CHIME_CONFIG.RIPPLE_STOP_SEC,
        filterHz,
        0
      );
      triggerSoftFilteredNote(
        freq * VOICE_HARMONICS.OCTAVE_RATIO,
        CHIME_CONFIG.RIPPLE_PEAK_GAIN * CHIME_CONFIG.RIPPLE_OCTAVE_RATIO,
        CHIME_CONFIG.RIPPLE_ATTACK_SEC,
        CHIME_CONFIG.RIPPLE_DECAY_SEC,
        CHIME_CONFIG.RIPPLE_STOP_SEC,
        filterHz,
        0
      );
    } catch (e) {
      // Ignora errori
    }
  }

  // -------------------------------------------------------------------------
  // LABORATORIO INTERATTIVO ESS (Farina 2000: Sweep, Filtro Inverso, FFT)
  // -------------------------------------------------------------------------
  const essDemoState = {
    activeSignal: ESS_SIGNAL_TYPE.SWEEP,
    activeSource: null,
    playheadRafId: null,
    cache: new Map()
  };

  function nextPowerOfTwo(n) {
    let size = 1;
    while (size < n) size <<= 1;
    return size;
  }

  // FFT iterativa Radix-2 Cooley-Tukey (direction = FFT_DIRECTION.FORWARD | INVERSE)
  function fftRadix2(re, im, direction) {
    const n = re.length;
    let j = 0;

    for (let i = 1; i < n; i++) {
      let bit = n >> 1;
      while (j & bit) {
        j ^= bit;
        bit >>= 1;
      }
      j ^= bit;

      if (i < j) {
        const tmpRe = re[i];
        re[i] = re[j];
        re[j] = tmpRe;

        const tmpIm = im[i];
        im[i] = im[j];
        im[j] = tmpIm;
      }
    }

    const sign = direction === FFT_DIRECTION.INVERSE ? 1 : -1;

    for (let len = 2; len <= n; len <<= 1) {
      const halfLen = len >> 1;
      const angleStep = sign * ((2 * Math.PI) / len);
      const wStepRe = Math.cos(angleStep);
      const wStepIm = Math.sin(angleStep);

      for (let start = 0; start < n; start += len) {
        let wRe = 1;
        let wIm = 0;

        for (let k = 0; k < halfLen; k++) {
          const evenIdx = start + k;
          const oddIdx = evenIdx + halfLen;
          const tRe = wRe * re[oddIdx] - wIm * im[oddIdx];
          const tIm = wRe * im[oddIdx] + wIm * re[oddIdx];

          re[oddIdx] = re[evenIdx] - tRe;
          im[oddIdx] = im[evenIdx] - tIm;
          re[evenIdx] += tRe;
          im[evenIdx] += tIm;

          const nextWRe = wRe * wStepRe - wIm * wStepIm;
          wIm = wRe * wStepIm + wIm * wStepRe;
          wRe = nextWRe;
        }
      }
    }

    if (direction === FFT_DIRECTION.INVERSE) {
      const invN = 1 / n;
      for (let i = 0; i < n; i++) {
        re[i] *= invN;
        im[i] *= invN;
      }
    }
  }

  // Esegue convoluzione lineare reale a * b nel dominio della frequenza tramite FFT
  function convolveViaFft(sigA, sigB) {
    const outLen = sigA.length + sigB.length - 1;
    const fftSize = nextPowerOfTwo(outLen);

    const aRe = new Float64Array(fftSize);
    const aIm = new Float64Array(fftSize);
    const bRe = new Float64Array(fftSize);
    const bIm = new Float64Array(fftSize);

    aRe.set(sigA);
    bRe.set(sigB);

    fftRadix2(aRe, aIm, FFT_DIRECTION.FORWARD);
    fftRadix2(bRe, bIm, FFT_DIRECTION.FORWARD);

    for (let i = 0; i < fftSize; i++) {
      const prodRe = aRe[i] * bRe[i] - aIm[i] * bIm[i];
      const prodIm = aRe[i] * bIm[i] + aIm[i] * bRe[i];
      aRe[i] = prodRe;
      aIm[i] = prodIm;
    }

    fftRadix2(aRe, aIm, FFT_DIRECTION.INVERSE);

    const result = new Float32Array(outLen);
    let maxAbs = 0;
    let peakIndex = 0;

    for (let i = 0; i < outLen; i++) {
      const val = aRe[i];
      result[i] = val;
      const absVal = Math.abs(val);
      if (absVal > maxAbs) {
        maxAbs = absVal;
        peakIndex = i;
      }
    }

    if (maxAbs > 0) {
      const invMax = 1 / maxAbs;
      for (let i = 0; i < outLen; i++) {
        result[i] *= invMax;
      }
    }

    return { samples: result, peakIndex: peakIndex };
  }

  // Sintetizza sweep ESS x(t), filtro inverso f(t) a -6 dB/ott e convoluzione δ(t)
  function generateEssBuffers(sampleRate) {
    if (essDemoState.cache.has(sampleRate)) {
      return essDemoState.cache.get(sampleRate);
    }

    const numSamples = Math.round(sampleRate * ESS_CONFIG.DURATION_SEC);
    const fadeSamples = Math.min(Math.floor(numSamples / 4), Math.round(sampleRate * ESS_CONFIG.FADE_SEC));
    const lnRatio = Math.log(ESS_CONFIG.F2_HZ / ESS_CONFIG.F1_HZ);
    const k = (2 * Math.PI * ESS_CONFIG.F1_HZ * ESS_CONFIG.DURATION_SEC) / lnRatio;

    const sweep = new Float32Array(numSamples);
    const rawInverse = new Float32Array(numSamples);
    const inverseDisplay = new Float32Array(numSamples);

    for (let n = 0; n < numSamples; n++) {
      const tNorm = n / (numSamples - 1);
      let win = 1;
      if (n < fadeSamples) {
        win = 0.5 * (1 - Math.cos((Math.PI * n) / fadeSamples));
      } else if (n >= numSamples - fadeSamples) {
        const rem = numSamples - 1 - n;
        win = 0.5 * (1 - Math.cos((Math.PI * rem) / fadeSamples));
      }

      const phase = k * (Math.exp(tNorm * lnRatio) - 1);
      sweep[n] = win * Math.sin(phase);
    }

    // Filtro inverso: sweep invertito nel tempo con attenuazione -6 dB/ottava (Farina 2000)
    let invPeak = 0;
    for (let n = 0; n < numSamples; n++) {
      const revVal = sweep[numSamples - 1 - n];
      const decayWeight = Math.exp(-(n / (numSamples - 1)) * lnRatio);
      const val = revVal * decayWeight;
      rawInverse[n] = val;
      const absVal = Math.abs(val);
      if (absVal > invPeak) invPeak = absVal;
    }

    if (invPeak > 0) {
      const invScale = 1 / invPeak;
      for (let n = 0; n < numSamples; n++) {
        inverseDisplay[n] = rawInverse[n] * invScale;
      }
    }

    const conv = convolveViaFft(sweep, rawInverse);
    const guardHalfSamples = Math.round(sampleRate * ESS_CONFIG.SIDELOBE_GUARD_SEC);
    let sidelobeSqSum = 0;
    let sidelobeCount = 0;

    for (let i = 0; i < conv.samples.length; i++) {
      if (Math.abs(i - conv.peakIndex) <= guardHalfSamples) continue;
      sidelobeSqSum += conv.samples[i] * conv.samples[i];
      sidelobeCount++;
    }

    const sidelobeRms = sidelobeCount > 0 ? Math.sqrt(sidelobeSqSum / sidelobeCount) : 1e-6;
    const snrDb = 20 * Math.log10(1 / Math.max(1e-6, sidelobeRms));

    // Finestra visiva centrata sul picco per mostrare nitidamente l'impulso di Dirac
    const visHalf = Math.round(sampleRate * ESS_CONFIG.DELTA_VISUAL_HALF_WINDOW_SEC);
    const visStart = Math.max(0, conv.peakIndex - visHalf);
    const visEnd = Math.min(conv.samples.length, conv.peakIndex + visHalf + 1);
    const deltaVisual = conv.samples.slice(visStart, visEnd);

    // Finestra audio breve attorno all'impulso per riprodurre uno scatto secco e fedele
    const playLen = Math.round(sampleRate * ESS_CONFIG.DELTA_PLAYBACK_WINDOW_SEC);
    const playOffset = Math.round(sampleRate * ESS_CONFIG.DELTA_PEAK_OFFSET_SEC);
    const deltaAudio = new Float32Array(playLen);
    const srcStart = conv.peakIndex - playOffset;

    for (let i = 0; i < playLen; i++) {
      const srcIdx = srcStart + i;
      if (srcIdx >= 0 && srcIdx < conv.samples.length) {
        deltaAudio[i] = conv.samples[srcIdx];
      }
    }

    const bundle = {
      sampleRate: sampleRate,
      sweep: sweep,
      inverse: inverseDisplay,
      deltaVisual: deltaVisual,
      deltaAudio: deltaAudio,
      deltaPeak: Math.abs(conv.samples[conv.peakIndex]),
      snrDb: snrDb
    };

    essDemoState.cache.set(sampleRate, bundle);
    return bundle;
  }

  function stopEssDemoPlayback() {
    if (essDemoState.playheadRafId) {
      cancelAnimationFrame(essDemoState.playheadRafId);
      essDemoState.playheadRafId = null;
    }

    if (essDemoState.activeSource) {
      try {
        essDemoState.activeSource.stop();
        essDemoState.activeSource.disconnect();
      } catch (e) { }
      essDemoState.activeSource = null;
    }
  }

  // Disegna forma d'onda min/max ad alta nitidezza HiDPI sul canvas del widget ESS
  function drawEssWaveform(signalType, samples, playProgress) {
    const canvas = document.getElementById('essWaveCanvas');
    if (!canvas || !samples || samples.length === 0) return;

    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssWidth = canvas.clientWidth || 480;
    const cssHeight = canvas.clientHeight || 86;
    const targetW = Math.max(1, Math.round(cssWidth * dpr));
    const targetH = Math.max(1, Math.round(cssHeight * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx2d.save();
    ctx2d.scale(dpr, dpr);

    ctx2d.fillStyle = ESS_CONFIG.CANVAS_BG;
    ctx2d.fillRect(0, 0, cssWidth, cssHeight);

    const midY = cssHeight / 2;

    // Griglia discreta di riferimento
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx2d.lineWidth = 1;
    ctx2d.beginPath();
    ctx2d.moveTo(0, midY);
    ctx2d.lineTo(cssWidth, midY);
    ctx2d.stroke();

    const grad = ctx2d.createLinearGradient(0, 0, cssWidth, 0);
    if (signalType === ESS_SIGNAL_TYPE.DELTA) {
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(0.5, '#fbbf24');
      grad.addColorStop(1, '#38bdf8');
    } else if (signalType === ESS_SIGNAL_TYPE.INVERSE) {
      grad.addColorStop(0, '#fbbf24');
      grad.addColorStop(0.45, '#22d3ee');
      grad.addColorStop(1, '#38bdf8');
    } else {
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(0.6, '#22d3ee');
      grad.addColorStop(1, '#f59e0b');
    }

    ctx2d.strokeStyle = grad;
    ctx2d.lineWidth = signalType === ESS_SIGNAL_TYPE.DELTA ? 1.8 : 1.3;
    ctx2d.beginPath();

    const ampScale = cssHeight * 0.42;
    const step = samples.length / cssWidth;

    for (let x = 0; x < cssWidth; x++) {
      const startIdx = Math.floor(x * step);
      const endIdx = Math.min(samples.length, Math.max(startIdx + 1, Math.floor((x + 1) * step)));
      let minVal = 1;
      let maxVal = -1;

      for (let i = startIdx; i < endIdx; i++) {
        const v = samples[i];
        if (v < minVal) minVal = v;
        if (v > maxVal) maxVal = v;
      }

      const yTop = midY - maxVal * ampScale;
      const yBot = midY - minVal * ampScale;
      ctx2d.moveTo(x + 0.5, yTop);
      ctx2d.lineTo(x + 0.5, Math.max(yTop + 1, yBot));
    }
    ctx2d.stroke();

    if (typeof playProgress === 'number' && playProgress >= 0 && playProgress <= 1) {
      const px = playProgress * cssWidth;
      ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(px, 0);
      ctx2d.lineTo(px, cssHeight);
      ctx2d.stroke();
    }

    ctx2d.restore();
  }

  function updateEssWidgetUi(signalType, bundle) {
    const widget = document.getElementById('essDemoWidget');
    const formulaEl = document.getElementById('essSignalFormula');
    const statusEl = document.getElementById('essDemoStatus');
    const btnSweep = document.getElementById('btnEssPlaySweep');
    const btnInv = document.getElementById('btnEssPlayInverse');
    const btnConv = document.getElementById('btnEssConvolve');

    if (widget) {
      widget.classList.toggle('is-delta', signalType === ESS_SIGNAL_TYPE.DELTA);
      widget.setAttribute('data-ess-mode', signalType);
      if (signalType === ESS_SIGNAL_TYPE.DELTA) {
        widget.setAttribute('data-delta-peak', bundle.deltaPeak.toFixed(2));
        widget.setAttribute('data-delta-snr', bundle.snrDb.toFixed(1));
      }
    }

    if (btnSweep) btnSweep.classList.toggle('active', signalType === ESS_SIGNAL_TYPE.SWEEP);
    if (btnInv) btnInv.classList.toggle('active', signalType === ESS_SIGNAL_TYPE.INVERSE);
    if (btnConv) btnConv.classList.toggle('active', signalType === ESS_SIGNAL_TYPE.DELTA);

    const mutedSuffix = state.audioMuted ? ESS_LABELS.MUTED_SUFFIX : '';

    if (signalType === ESS_SIGNAL_TYPE.DELTA) {
      if (formulaEl) formulaEl.textContent = ESS_LABELS.DELTA_FORMULA;
      if (statusEl) {
        statusEl.textContent = `Convoluzione FFT completata: picco δ(t) = ${bundle.deltaPeak.toFixed(2)}, SNR ≈ ${bundle.snrDb.toFixed(1)} dB${mutedSuffix}.`;
      }
      return;
    }

    if (signalType === ESS_SIGNAL_TYPE.INVERSE) {
      if (formulaEl) formulaEl.textContent = ESS_LABELS.INVERSE_FORMULA;
      if (statusEl) statusEl.textContent = ESS_LABELS.INVERSE_STATUS + mutedSuffix;
      return;
    }

    if (formulaEl) formulaEl.textContent = ESS_LABELS.SWEEP_FORMULA;
    if (statusEl) statusEl.textContent = ESS_LABELS.SWEEP_STATUS + mutedSuffix;
  }

  function playEssAudioBuffer(signalType, audioSamples, visualSamples, sampleRate) {
    if (state.audioMuted || !audioCtx || audioCtx.state !== 'running') {
      drawEssWaveform(signalType, visualSamples, -1);
      return;
    }

    const buffer = audioCtx.createBuffer(1, audioSamples.length, sampleRate);
    buffer.copyToChannel(audioSamples, 0);

    const src = audioCtx.createBufferSource();
    src.buffer = buffer;

    const gain = audioCtx.createGain();
    const level = signalType === ESS_SIGNAL_TYPE.DELTA
      ? ESS_CONFIG.DELTA_PLAYBACK_GAIN
      : ESS_CONFIG.SWEEP_PLAYBACK_GAIN;
    gain.gain.setValueAtTime(level, audioCtx.currentTime);

    src.connect(gain);
    gain.connect(getEssDryOutputNode());

    const durationMs = (audioSamples.length / sampleRate) * 1000;
    const startedAt = performance.now();
    essDemoState.activeSource = src;
    markAudioActive(durationMs + AUDIO_IDLE_CONFIG.ESS_END_TAIL_MS);

    src.onended = function () {
      if (essDemoState.activeSource === src) {
        essDemoState.activeSource = null;
        audioBusyUntilMs = Math.max(audioBusyUntilMs, performance.now() + AUDIO_IDLE_CONFIG.ESS_END_TAIL_MS);
      }
      if (essDemoState.playheadRafId) {
        cancelAnimationFrame(essDemoState.playheadRafId);
        essDemoState.playheadRafId = null;
      }
      drawEssWaveform(signalType, visualSamples, -1);
    };

    src.start();

    function stepPlayhead() {
      const elapsed = performance.now() - startedAt;
      const progress = Math.min(1, elapsed / Math.max(1, durationMs));
      drawEssWaveform(signalType, visualSamples, progress);

      if (progress < 1 && essDemoState.activeSource === src) {
        essDemoState.playheadRafId = requestAnimationFrame(stepPlayhead);
      }
    }

    essDemoState.playheadRafId = requestAnimationFrame(stepPlayhead);
  }

  const SOUNDSCAPE_PLAYBACK_STATE = Object.freeze({
    IDLE: 'idle',
    PLAYING: 'playing'
  });

  const SOUNDSCAPE_PLAYER_CONFIG = Object.freeze({
    FALLBACK_DURATION_SEC: 30,
    SEEK_STEPS: 1000,
    MIN_BAR_PX: 5,
    BAR_GAP_PX: 2,
    PLAYHEAD_WIDTH_PX: 2,
    PLAY_ICON: '▶',
    PAUSE_ICON: '❚❚',
    PLAY_LABEL: 'Ascolta',
    PAUSE_LABEL: 'Pausa',
    PLAY_ARIA_LABEL: 'Riproduci estratto soundscape di Rimini',
    PAUSE_ARIA_LABEL: 'Metti in pausa estratto soundscape di Rimini'
  });

  // Inviluppo RMS normalizzato (48 bande) estratto dal rilievo stereo in Piazza Cavour a Rimini
  const SOUNDSCAPE_WAVEFORM_PEAKS = Object.freeze([
    0.28, 0.55, 0.79, 0.86, 0.86, 0.84, 0.93, 0.96,
    0.84, 0.83, 0.89, 0.83, 0.88, 0.91, 0.9, 0.85,
    0.79, 0.84, 0.87, 0.93, 0.87, 1.0, 0.95, 0.88,
    0.92, 0.87, 0.82, 0.83, 0.9, 0.84, 0.95, 0.93,
    0.9, 0.86, 0.99, 0.91, 0.82, 0.89, 0.85, 0.82,
    0.82, 0.88, 0.89, 0.9, 0.92, 0.72, 0.53, 0.29
  ]);

  const soundscapePlayerState = {
    rafId: null,
    durationSec: SOUNDSCAPE_PLAYER_CONFIG.FALLBACK_DURATION_SEC
  };

  function formatAudioTime(seconds) {
    const safeSec = Math.max(0, Math.floor(seconds || 0));
    const mins = Math.floor(safeSec / 60);
    const secs = safeSec % 60;
    return mins + ':' + (secs < 10 ? '0' + secs : String(secs));
  }

  function getSoundscapeDurationSec(audioElem) {
    if (audioElem && Number.isFinite(audioElem.duration) && audioElem.duration > 0) {
      return audioElem.duration;
    }
    return soundscapePlayerState.durationSec || SOUNDSCAPE_PLAYER_CONFIG.FALLBACK_DURATION_SEC;
  }

  // Disegna le 48 barre RMS del paesaggio sonoro con avanzamento ciano/ambra
  function drawSoundscapeWaveform(progressRatio) {
    const canvas = document.getElementById('soundscapeWaveCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const clampedProgress = Math.max(0, Math.min(1, progressRatio || 0));
    const barCount = SOUNDSCAPE_WAVEFORM_PEAKS.length;
    const gapPx = SOUNDSCAPE_PLAYER_CONFIG.BAR_GAP_PX;
    const barWidth = Math.max(2, (w - gapPx * (barCount - 1)) / barCount);
    const stepX = barWidth + gapPx;
    const activeGrad = ctx.createLinearGradient(0, 0, w, 0);
    activeGrad.addColorStop(0, '#38bdf8');
    activeGrad.addColorStop(0.55, '#22d3ee');
    activeGrad.addColorStop(1, '#fbbf24');

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < barCount; i++) {
      const peak = SOUNDSCAPE_WAVEFORM_PEAKS[i];
      const barHeight = Math.max(SOUNDSCAPE_PLAYER_CONFIG.MIN_BAR_PX, peak * (h - 8));
      const x = i * stepX;
      const y = (h - barHeight) / 2;
      const isPlayed = ((x + barWidth * 0.5) / w) <= clampedProgress;

      ctx.fillStyle = isPlayed ? activeGrad : 'rgba(148, 163, 184, 0.34)';
      ctx.fillRect(x, y, barWidth, barHeight);
    }

    if (clampedProgress > 0 && clampedProgress < 1) {
      const markerX = clampedProgress * w;
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(markerX - 1, 2, SOUNDSCAPE_PLAYER_CONFIG.PLAYHEAD_WIDTH_PX, h - 4);
    }
  }

  function updateSoundscapePlayerUi(playbackState) {
    const isPlaying = playbackState === SOUNDSCAPE_PLAYBACK_STATE.PLAYING;
    const card = document.getElementById('phaseSoundscapeCard');
    const toggleBtn = document.getElementById('btnSoundscapeToggle');
    const iconEl = document.getElementById('soundscapePlayIcon');
    const labelEl = document.getElementById('soundscapePlayLabel');
    const audioElem = document.getElementById('phaseSoundscapeAudio');
    const seekInput = document.getElementById('soundscapeSeekInput');
    const timeEl = document.getElementById('soundscapeTimeReadout');

    if (card) card.classList.toggle('is-playing', isPlaying);
    if (iconEl) iconEl.textContent = isPlaying ? SOUNDSCAPE_PLAYER_CONFIG.PAUSE_ICON : SOUNDSCAPE_PLAYER_CONFIG.PLAY_ICON;
    if (labelEl) labelEl.textContent = isPlaying ? SOUNDSCAPE_PLAYER_CONFIG.PAUSE_LABEL : SOUNDSCAPE_PLAYER_CONFIG.PLAY_LABEL;
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        isPlaying ? SOUNDSCAPE_PLAYER_CONFIG.PAUSE_ARIA_LABEL : SOUNDSCAPE_PLAYER_CONFIG.PLAY_ARIA_LABEL
      );
    }

    const totalSec = getSoundscapeDurationSec(audioElem);
    const currentSec = audioElem ? (audioElem.currentTime || 0) : 0;
    const ratio = totalSec > 0 ? Math.max(0, Math.min(1, currentSec / totalSec)) : 0;

    if (seekInput) {
      seekInput.value = String(Math.round(ratio * SOUNDSCAPE_PLAYER_CONFIG.SEEK_STEPS));
    }
    if (timeEl) {
      timeEl.textContent = formatAudioTime(currentSec) + ' / ' + formatAudioTime(totalSec);
    }

    drawSoundscapeWaveform(ratio);
  }

  function cancelSoundscapeRaf() {
    if (!soundscapePlayerState.rafId) return;
    cancelAnimationFrame(soundscapePlayerState.rafId);
    soundscapePlayerState.rafId = null;
  }

  function stopSoundscapeExcerpt() {
    cancelSoundscapeRaf();
    const audioElem = document.getElementById('phaseSoundscapeAudio');
    if (audioElem) {
      if (!audioElem.paused) audioElem.pause();
      audioElem.currentTime = 0;
    }
    updateSoundscapePlayerUi(SOUNDSCAPE_PLAYBACK_STATE.IDLE);
  }

  function syncPhaseSoundscapeCard(phaseData) {
    const card = document.getElementById('phaseSoundscapeCard');
    const sample = phaseData && phaseData.soundscapeSample ? phaseData.soundscapeSample : null;

    if (!sample) {
      stopSoundscapeExcerpt();
      if (card) card.style.display = 'none';
      return;
    }

    soundscapePlayerState.durationSec = sample.durationSec || SOUNDSCAPE_PLAYER_CONFIG.FALLBACK_DURATION_SEC;

    const tagEl = document.getElementById('soundscapeCardTag');
    const metaEl = document.getElementById('soundscapeCardMeta');
    const captionEl = document.getElementById('soundscapeCardCaption');

    if (tagEl) tagEl.textContent = sample.tag;
    if (metaEl) metaEl.textContent = sample.meta;
    if (captionEl) captionEl.textContent = sample.caption;
    if (card) card.style.display = 'flex';

    const audioElem = document.getElementById('phaseSoundscapeAudio');
    const initialState = (audioElem && !audioElem.paused)
      ? SOUNDSCAPE_PLAYBACK_STATE.PLAYING
      : SOUNDSCAPE_PLAYBACK_STATE.IDLE;
    updateSoundscapePlayerUi(initialState);
  }

  function initSoundscapePlayerControls() {
    const toggleBtn = document.getElementById('btnSoundscapeToggle');
    const seekInput = document.getElementById('soundscapeSeekInput');
    const audioElem = document.getElementById('phaseSoundscapeAudio');
    if (!toggleBtn || !audioElem) return;

    function tickPlayhead() {
      if (audioElem.paused) {
        soundscapePlayerState.rafId = null;
        return;
      }
      updateSoundscapePlayerUi(SOUNDSCAPE_PLAYBACK_STATE.PLAYING);
      soundscapePlayerState.rafId = requestAnimationFrame(tickPlayhead);
    }

    toggleBtn.addEventListener('click', function () {
      if (!audioElem.paused) {
        audioElem.pause();
        return;
      }

      stopEssDemoPlayback();
      audioElem.play().catch(function () { });
    });

    if (seekInput) {
      seekInput.addEventListener('input', function () {
        const totalSec = getSoundscapeDurationSec(audioElem);
        const targetRatio = Number(seekInput.value) / SOUNDSCAPE_PLAYER_CONFIG.SEEK_STEPS;
        audioElem.currentTime = Math.max(0, Math.min(totalSec, targetRatio * totalSec));

        const stateNow = audioElem.paused
          ? SOUNDSCAPE_PLAYBACK_STATE.IDLE
          : SOUNDSCAPE_PLAYBACK_STATE.PLAYING;
        updateSoundscapePlayerUi(stateNow);
      });
    }

    audioElem.addEventListener('loadedmetadata', function () {
      const stateNow = audioElem.paused
        ? SOUNDSCAPE_PLAYBACK_STATE.IDLE
        : SOUNDSCAPE_PLAYBACK_STATE.PLAYING;
      updateSoundscapePlayerUi(stateNow);
    });

    audioElem.addEventListener('play', function () {
      cancelSoundscapeRaf();
      updateSoundscapePlayerUi(SOUNDSCAPE_PLAYBACK_STATE.PLAYING);
      soundscapePlayerState.rafId = requestAnimationFrame(tickPlayhead);
    });

    audioElem.addEventListener('pause', function () {
      cancelSoundscapeRaf();
      updateSoundscapePlayerUi(SOUNDSCAPE_PLAYBACK_STATE.IDLE);
    });

    audioElem.addEventListener('ended', function () {
      cancelSoundscapeRaf();
      audioElem.currentTime = 0;
      updateSoundscapePlayerUi(SOUNDSCAPE_PLAYBACK_STATE.IDLE);
    });
  }

  function triggerEssAction(signalType) {
    ensureAudioUnlocked();
    markAudioActive(AUDIO_IDLE_CONFIG.UNLOCK_GRACE_MS);
    stopEssDemoPlayback();

    const sampleRate = audioCtx ? audioCtx.sampleRate : ESS_CONFIG.FALLBACK_SAMPLE_RATE;
    const bundle = generateEssBuffers(sampleRate);
    essDemoState.activeSignal = signalType;

    let visualSamples = bundle.sweep;
    let audioSamples = bundle.sweep;

    if (signalType === ESS_SIGNAL_TYPE.INVERSE) {
      visualSamples = bundle.inverse;
      audioSamples = bundle.inverse;
    } else if (signalType === ESS_SIGNAL_TYPE.DELTA) {
      visualSamples = bundle.deltaVisual;
      audioSamples = bundle.deltaAudio;
    }

    updateEssWidgetUi(signalType, bundle);
    drawEssWaveform(signalType, visualSamples, -1);

    if (isAudioContextPaused(audioCtx)) {
      configureIosPlaybackAudioSession();
      audioCtx.resume().then(function () {
        if (audioCtx.state === AUDIO_CTX_STATE.RUNNING && essDemoState.activeSignal === signalType) {
          playEssAudioBuffer(signalType, audioSamples, visualSamples, sampleRate);
        }
      }).catch(function () { });
      return;
    }

    playEssAudioBuffer(signalType, audioSamples, visualSamples, sampleRate);
  }

  function syncEssWidgetVisibility(phaseData) {
    const widget = document.getElementById('essDemoWidget');
    const bodyElem = document.getElementById('portalBodyText');
    const showEss = Boolean(phaseData && phaseData.hasEssDemo);

    if (bodyElem) {
      bodyElem.classList.toggle('has-ess-demo', showEss);
    }

    if (!widget) return;

    widget.style.display = showEss ? 'flex' : 'none';
    if (!showEss) return;

    const sampleRate = audioCtx ? audioCtx.sampleRate : ESS_CONFIG.FALLBACK_SAMPLE_RATE;
    const bundle = generateEssBuffers(sampleRate);
    essDemoState.activeSignal = ESS_SIGNAL_TYPE.SWEEP;
    updateEssWidgetUi(ESS_SIGNAL_TYPE.SWEEP, bundle);

    requestAnimationFrame(function () {
      drawEssWaveform(ESS_SIGNAL_TYPE.SWEEP, bundle.sweep, -1);
    });
  }

  // -------------------------------------------------------------------------
  // ESPLORATORE INTERATTIVO ARMONICHE SFERICHE HOA / AMBIX (FASE 3)
  // Visualizza le 16 armoniche reali SN3D (ACN 0-15) e la sintesi direzionale
  // -------------------------------------------------------------------------
  const SH_MODE = Object.freeze({
    BASIS: 'basis',
    SYNTHESIS: 'synthesis'
  });

  const SH_ANIM_STATE = Object.freeze({
    STOPPED: 'stopped',
    RUNNING: 'running'
  });

  const SH_AXIS_STYLE = Object.freeze({
    REFERENCE: 'reference',
    TARGET: 'target'
  });

  const SH_MAX_ORDER = 3;
  const SH_CHANNELS_TOTAL = 16;

  const SH_CONFIG = Object.freeze({
    GRID_THETA_STEPS: 22,
    GRID_PHI_STEPS: 40,
    DEFAULT_ACN: 7,
    DEFAULT_ORDER: 3,
    DEFAULT_AZIMUTH_DEG: 0,
    DEFAULT_ELEVATION_DEG: 20,
    DEFAULT_YAW_RAD: 0.72,
    DEFAULT_PITCH_RAD: 0.36,
    MIN_PITCH_RAD: -1.35,
    MAX_PITCH_RAD: 1.35,
    AUTO_SPIN_RAD_PER_SEC: 0.32,
    DRAG_SENSITIVITY: 0.0085,
    BALLOON_RADIUS_FRACTION: 0.38,
    SYNTH_RADIUS_FRACTION: 0.42,
    AXIS_LENGTH_SCALE: 1.18,
    TARGET_LENGTH_SCALE: 1.26,
    CAMERA_FOV: 3.2,
    CAMERA_DEPTH_FACTOR: 0.42,
    QUAD_MIN_RADIUS: 0.003,
    CANVAS_MIN_WIDTH: 260,
    CANVAS_DEFAULT_HEIGHT: 210,
    TWO_PI: Math.PI * 2,
    DEG_TO_RAD: Math.PI / 180,
    REDUCED_MOTION_QUERY: '(prefers-reduced-motion: reduce)'
  });

  const SH_HARMONICS = Object.freeze([
    Object.freeze({ acn: 0, order: 0, degree: 0, letter: 'W', label: 'Y₀⁰', formula: 'Y₀⁰ = 1', desc: 'Ordine 0 · Componente omnidirezionale: cattura la pressione acustica totale da tutte le direzioni.' }),
    Object.freeze({ acn: 1, order: 1, degree: -1, letter: 'Y', label: 'Y₁⁻¹', formula: 'Y₁⁻¹ = sen(φ)·cos(θ) = y', desc: 'Ordine 1 · Dipolo laterale Sinistra–Destra lungo l\'asse Y.' }),
    Object.freeze({ acn: 2, order: 1, degree: 0, letter: 'Z', label: 'Y₁⁰', formula: 'Y₁⁰ = sen(θ) = z', desc: 'Ordine 1 · Dipolo verticale Alto–Basso lungo l\'asse Z (elevazione).' }),
    Object.freeze({ acn: 3, order: 1, degree: 1, letter: 'X', label: 'Y₁⁺¹', formula: 'Y₁⁺¹ = cos(φ)·cos(θ) = x', desc: 'Ordine 1 · Dipolo frontale Avanti–Dietro lungo l\'asse X.' }),
    Object.freeze({ acn: 4, order: 2, degree: -2, letter: 'V', label: 'Y₂⁻²', formula: 'Y₂⁻² = (√3 / 2)·cos²(θ)·sen(2φ)', desc: 'Ordine 2 · Quadrifoglio sul piano orizzontale XY a 45° dagli assi.' }),
    Object.freeze({ acn: 5, order: 2, degree: -1, letter: 'T', label: 'Y₂⁻¹', formula: 'Y₂⁻¹ = √3·sen(θ)·cos(θ)·sen(φ)', desc: 'Ordine 2 · Lobi inclinati sul piano verticale laterale YZ.' }),
    Object.freeze({ acn: 6, order: 2, degree: 0, letter: 'R', label: 'Y₂⁰', formula: 'Y₂⁰ = ½·(3·sen²(θ) − 1)', desc: 'Ordine 2 · Armonica zonale a doppia polarità (lobi ai poli Z e anello equatoriale).' }),
    Object.freeze({ acn: 7, order: 2, degree: 1, letter: 'S', label: 'Y₂⁺¹', formula: 'Y₂⁺¹ = √3·sen(θ)·cos(θ)·cos(φ)', desc: 'Ordine 2 · Lobi inclinati sul piano verticale frontale XZ.' }),
    Object.freeze({ acn: 8, order: 2, degree: 2, letter: 'U', label: 'Y₂⁺²', formula: 'Y₂⁺² = (√3 / 2)·cos²(θ)·cos(2φ)', desc: 'Ordine 2 · Quadrifoglio allineato lungo gli assi orizzontali X e Y.' }),
    Object.freeze({ acn: 9, order: 3, degree: -3, letter: 'Q', label: 'Y₃⁻³', formula: 'Y₃⁻³ = √(5/8)·cos³(θ)·sen(3φ)', desc: 'Ordine 3 · Esapolo azimutale sul piano orizzontale (6 lobi alternati).' }),
    Object.freeze({ acn: 10, order: 3, degree: -2, letter: 'O', label: 'Y₃⁻²', formula: 'Y₃⁻² = (√15 / 2)·sen(θ)·cos²(θ)·sen(2φ)', desc: 'Ordine 3 · Otto lobi tridimensionali ruotati tra i piani diagonali e l\'elevazione.' }),
    Object.freeze({ acn: 11, order: 3, degree: -1, letter: 'M', label: 'Y₃⁻¹', formula: 'Y₃⁻¹ = √(3/8)·cos(θ)·(5·sen²(θ) − 1)·sen(φ)', desc: 'Ordine 3 · Struttura tesseralizzata lungo Y con fascia intermedia opposta.' }),
    Object.freeze({ acn: 12, order: 3, degree: 0, letter: 'K', label: 'Y₃⁰', formula: 'Y₃⁰ = ½·sen(θ)·(5·sen²(θ) − 3)', desc: 'Ordine 3 · Armonica zonale a tre bande verticali lungo l\'asse Z.' }),
    Object.freeze({ acn: 13, order: 3, degree: 1, letter: 'L', label: 'Y₃⁺¹', formula: 'Y₃⁺¹ = √(3/8)·cos(θ)·(5·sen²(θ) − 1)·cos(φ)', desc: 'Ordine 3 · Struttura tesseralizzata lungo X per affinare la provenienza frontale.' }),
    Object.freeze({ acn: 14, order: 3, degree: 2, letter: 'N', label: 'Y₃⁺²', formula: 'Y₃⁺² = (√15 / 2)·sen(θ)·cos²(θ)·cos(2φ)', desc: 'Ordine 3 · Otto lobi tridimensionali simmetrici attorno agli assi X e Y.' }),
    Object.freeze({ acn: 15, order: 3, degree: 3, letter: 'P', label: 'Y₃⁺³', formula: 'Y₃⁺³ = √(5/8)·cos³(θ)·cos(3φ)', desc: 'Ordine 3 · Esapolo azimutale con lobo principale lungo l\'asse X.' })
  ]);

  const SH_ORDER_SPECS = Object.freeze([
    Object.freeze({ order: 0, channels: 1, label: 'O0 · 1 ch', desc: 'Ordine 0 (1 canale): pattern omnidirezionale privo di selettività spaziale.' }),
    Object.freeze({ order: 1, channels: 4, label: 'O1 · 4 ch', desc: 'Ordine 1 (4 canali): pattern cardioide ampio per localizzazione iniziale.' }),
    Object.freeze({ order: 2, channels: 9, label: 'O2 · 9 ch', desc: 'Ordine 2 (9 canali): lobo iperdirettivo intermedio che separa facciate e portici.' }),
    Object.freeze({ order: 3, channels: 16, label: 'O3 · 16 ch', desc: 'Ordine 3 (16 canali AmbiX): massima selettività spaziale delle 64 capsule dell\'Eigenmike em64.' })
  ]);

  const SQRT_3 = Math.sqrt(3);
  const SQRT_3_HALF = SQRT_3 * 0.5;
  const SQRT_15_HALF = Math.sqrt(15) * 0.5;
  const SQRT_5_8 = Math.sqrt(5 / 8);
  const SQRT_3_8 = Math.sqrt(3 / 8);

  const shExplorerState = {
    initialized: false,
    visible: false,
    mode: SH_MODE.BASIS,
    selectedAcn: SH_CONFIG.DEFAULT_ACN,
    synthOrder: SH_CONFIG.DEFAULT_ORDER,
    azimuthDeg: SH_CONFIG.DEFAULT_AZIMUTH_DEG,
    elevationDeg: SH_CONFIG.DEFAULT_ELEVATION_DEG,
    yawRad: SH_CONFIG.DEFAULT_YAW_RAD,
    pitchRad: SH_CONFIG.DEFAULT_PITCH_RAD,
    animState: SH_ANIM_STATE.STOPPED,
    rafId: null,
    lastFrameMs: 0,
    isDragging: false,
    activePointerId: null,
    dragLastX: 0,
    dragLastY: 0,
    trigGrid: null
  };

  // Valuta un'armonica sferica reale AmbiX (ACN 0-15, normalizzazione SN3D, senza fase Condon-Shortley)
  function evalSphericalHarmonicSn3d(acn, phi, theta) {
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const cosP = Math.cos(phi);
    const sinP = Math.sin(phi);
    const cosT2 = cosT * cosT;
    const sinT2 = sinT * sinT;

    switch (acn) {
      case 0: return 1;
      case 1: return cosT * sinP;
      case 2: return sinT;
      case 3: return cosT * cosP;
      case 4: return SQRT_3_HALF * cosT2 * Math.sin(2 * phi);
      case 5: return SQRT_3 * sinT * cosT * sinP;
      case 6: return 0.5 * (3 * sinT2 - 1);
      case 7: return SQRT_3 * sinT * cosT * cosP;
      case 8: return SQRT_3_HALF * cosT2 * Math.cos(2 * phi);
      case 9: return SQRT_5_8 * cosT2 * cosT * Math.sin(3 * phi);
      case 10: return SQRT_15_HALF * sinT * cosT2 * Math.sin(2 * phi);
      case 11: return SQRT_3_8 * cosT * (5 * sinT2 - 1) * sinP;
      case 12: return 0.5 * sinT * (5 * sinT2 - 3);
      case 13: return SQRT_3_8 * cosT * (5 * sinT2 - 1) * cosP;
      case 14: return SQRT_15_HALF * sinT * cosT2 * Math.cos(2 * phi);
      case 15: return SQRT_5_8 * cosT2 * cosT * Math.cos(3 * phi);
      default: return 0;
    }
  }

  // Calcola i 16 pesi AmbiX SN3D per un'onda piana proveniente da (azRad, elRad)
  function computeAmbiXWeights(azRad, elRad) {
    const weights = new Float32Array(SH_CHANNELS_TOTAL);
    for (let acn = 0; acn < SH_CHANNELS_TOTAL; acn += 1) {
      weights[acn] = evalSphericalHarmonicSn3d(acn, azRad, elRad);
    }
    return weights;
  }

  // Sintetizza il fascio direzionale HOA troncato all'ordine N (somma ponderata (2n + 1) / (N + 1)^2)
  function evalBeamSynthesis(maxOrder, weights, phi, theta) {
    const channelLimit = (maxOrder + 1) * (maxOrder + 1);
    const normFactor = 1 / channelLimit;
    let total = 0;

    for (let acn = 0; acn < channelLimit; acn += 1) {
      const order = SH_HARMONICS[acn].order;
      const orderWeight = 2 * order + 1;
      total += orderWeight * weights[acn] * evalSphericalHarmonicSn3d(acn, phi, theta);
    }

    return total * normFactor;
  }

  // Precalcola la griglia angolare (theta, phi) per mantenere il rendering 3D leggero
  function buildShTrigGrid() {
    if (shExplorerState.trigGrid) return shExplorerState.trigGrid;

    const tSteps = SH_CONFIG.GRID_THETA_STEPS;
    const pSteps = SH_CONFIG.GRID_PHI_STEPS;
    const rows = tSteps + 1;
    const cols = pSteps + 1;
    const phiArr = new Float32Array(cols);
    const cosPhi = new Float32Array(cols);
    const sinPhi = new Float32Array(cols);
    const thetaArr = new Float32Array(rows);
    const cosTheta = new Float32Array(rows);
    const sinTheta = new Float32Array(rows);

    for (let j = 0; j < cols; j += 1) {
      const phi = (j / pSteps) * SH_CONFIG.TWO_PI;
      phiArr[j] = phi;
      cosPhi[j] = Math.cos(phi);
      sinPhi[j] = Math.sin(phi);
    }

    for (let i = 0; i < rows; i += 1) {
      const theta = (0.5 - i / tSteps) * Math.PI;
      thetaArr[i] = theta;
      cosTheta[i] = Math.cos(theta);
      sinTheta[i] = Math.sin(theta);
    }

    shExplorerState.trigGrid = {
      rows: rows,
      cols: cols,
      tSteps: tSteps,
      pSteps: pSteps,
      phi: phiArr,
      cosPhi: cosPhi,
      sinPhi: sinPhi,
      theta: thetaArr,
      cosTheta: cosTheta,
      sinTheta: sinTheta
    };

    return shExplorerState.trigGrid;
  }

  // Proietta un punto 3D nello spazio camera right-handed coerente con la figura AmbiX
  function projectShPoint(px, py, pz, cam, halfW, halfH, scalePx) {
    const rightVal = px * cam.rx + py * cam.ry;
    const upVal = px * cam.ux + py * cam.uy + pz * cam.uz;
    const depthVal = px * cam.fx + py * cam.fy + pz * cam.fz;
    const persp = SH_CONFIG.CAMERA_FOV / (SH_CONFIG.CAMERA_FOV - depthVal * SH_CONFIG.CAMERA_DEPTH_FACTOR);

    return {
      x: halfW + rightVal * scalePx * persp,
      y: halfH - upVal * scalePx * persp,
      depth: depthVal,
      persp: persp
    };
  }

  // Disegna un asse 3D di riferimento (X/Y/Z) oppure il vettore bersaglio della sintesi
  function drawShAxisLine(ctx2d, px, py, pz, label, axisStyle, cam, halfW, halfH, scalePx) {
    const origin = projectShPoint(0, 0, 0, cam, halfW, halfH, scalePx);
    const tip = projectShPoint(px, py, pz, cam, halfW, halfH, scalePx);

    ctx2d.save();
    if (axisStyle === SH_AXIS_STYLE.TARGET) {
      ctx2d.strokeStyle = '#fbbf24';
      ctx2d.lineWidth = 2.1;
      ctx2d.beginPath();
      ctx2d.moveTo(origin.x, origin.y);
      ctx2d.lineTo(tip.x, tip.y);
      ctx2d.stroke();

      ctx2d.fillStyle = '#fde68a';
      ctx2d.beginPath();
      ctx2d.arc(tip.x, tip.y, 4, 0, SH_CONFIG.TWO_PI);
      ctx2d.fill();
    } else {
      ctx2d.strokeStyle = 'rgba(148, 163, 184, 0.34)';
      ctx2d.lineWidth = 1;
      ctx2d.beginPath();
      ctx2d.moveTo(origin.x, origin.y);
      ctx2d.lineTo(tip.x, tip.y);
      ctx2d.stroke();

      ctx2d.fillStyle = 'rgba(203, 213, 225, 0.72)';
      ctx2d.font = '600 10px Inter, system-ui, sans-serif';
      ctx2d.fillText(label, tip.x + 4, tip.y + 3);
    }
    ctx2d.restore();
  }

  // Restituisce il colore ombreggiato del pannello in base al segno del lobo e alla luce
  function computeShFacetFill(valSign, nx, ny, nz, cam) {
    const lightCamX = -0.36;
    const lightCamY = 0.56;
    const lightCamZ = 0.74;

    const camNx = nx * cam.rx + ny * cam.ry;
    const camNy = nx * cam.ux + ny * cam.uy + nz * cam.uz;
    const camNz = nx * cam.fx + ny * cam.fy + nz * cam.fz;
    const diffuse = Math.max(0, Math.abs(camNx * lightCamX + camNy * lightCamY + camNz * lightCamZ));
    const shade = 0.34 + 0.66 * diffuse;

    if (valSign >= 0) {
      const r = Math.round(130 + 125 * shade);
      const g = Math.round(35 + 115 * shade * shade);
      const b = Math.round(12 + 34 * Math.pow(shade, 3));
      return `rgb(${r}, ${g}, ${b})`;
    }

    const r = Math.round(10 + 52 * Math.pow(shade, 2));
    const g = Math.round(62 + 138 * shade);
    const b = Math.round(145 + 108 * shade);
    return `rgb(${r}, ${g}, ${b})`;
  }

  // Campiona i quad 3D del pallone polare (singola armonica o fascio sintetizzato)
  function computeShSurfaceQuads(weights, cam, halfW, halfH, scalePx) {
    const grid = buildShTrigGrid();
    const rows = grid.rows;
    const cols = grid.cols;
    const sx = new Float32Array(rows * cols);
    const sy = new Float32Array(rows * cols);
    const sDepth = new Float32Array(rows * cols);
    const wx = new Float32Array(rows * cols);
    const wy = new Float32Array(rows * cols);
    const wz = new Float32Array(rows * cols);
    const sVal = new Float32Array(rows * cols);

    const isSynthesis = shExplorerState.mode === SH_MODE.SYNTHESIS;

    for (let i = 0; i < rows; i += 1) {
      const theta = grid.theta[i];
      const cosT = grid.cosTheta[i];
      const sinT = grid.sinTheta[i];

      for (let j = 0; j < cols; j += 1) {
        const idx = i * cols + j;
        const phi = grid.phi[j];
        const val = isSynthesis
          ? evalBeamSynthesis(shExplorerState.synthOrder, weights, phi, theta)
          : evalSphericalHarmonicSn3d(shExplorerState.selectedAcn, phi, theta);

        const radius = Math.abs(val);
        const px = radius * cosT * grid.cosPhi[j];
        const py = radius * cosT * grid.sinPhi[j];
        const pz = radius * sinT;

        const proj = projectShPoint(px, py, pz, cam, halfW, halfH, scalePx);
        sx[idx] = proj.x;
        sy[idx] = proj.y;
        sDepth[idx] = proj.depth;
        wx[idx] = px;
        wy[idx] = py;
        wz[idx] = pz;
        sVal[idx] = val;
      }
    }

    const quads = [];
    for (let i = 0; i < grid.tSteps; i += 1) {
      for (let j = 0; j < grid.pSteps; j += 1) {
        const a = i * cols + j;
        const b = a + 1;
        const c = (i + 1) * cols + j + 1;
        const d = (i + 1) * cols + j;

        const maxR = Math.max(Math.abs(sVal[a]), Math.abs(sVal[b]), Math.abs(sVal[c]), Math.abs(sVal[d]));
        if (maxR < SH_CONFIG.QUAD_MIN_RADIUS) continue;

        const ux = wx[c] - wx[a];
        const uy = wy[c] - wy[a];
        const uz = wz[c] - wz[a];
        const vx = wx[d] - wx[b];
        const vy = wy[d] - wy[b];
        const vz = wz[d] - wz[b];
        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;

        const avgVal = (sVal[a] + sVal[b] + sVal[c] + sVal[d]) * 0.25;
        const avgDepth = (sDepth[a] + sDepth[b] + sDepth[c] + sDepth[d]) * 0.25;

        quads.push({
          ax: sx[a], ay: sy[a],
          bx: sx[b], by: sy[b],
          cx: sx[c], cy: sy[c],
          dx: sx[d], dy: sy[d],
          depth: avgDepth,
          fill: computeShFacetFill(avgVal, nx, ny, nz, cam)
        });
      }
    }

    quads.sort(function (q1, q2) {
      return q1.depth - q2.depth;
    });

    return quads;
  }

  // Renderizza la vista 3D dell'esploratore nel canvas della Fase 3
  function renderShCanvas() {
    if (!shExplorerState.visible) return;

    const canvas = document.getElementById('shCanvas');
    if (!canvas) return;
    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const rect = canvas.getBoundingClientRect();
    const cssWidth = Math.max(SH_CONFIG.CANVAS_MIN_WIDTH, rect.width || canvas.clientWidth || 440);
    const cssHeight = Math.max(SH_CONFIG.CANVAS_DEFAULT_HEIGHT, rect.height || canvas.clientHeight || SH_CONFIG.CANVAS_DEFAULT_HEIGHT);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx2d.save();
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx2d.clearRect(0, 0, cssWidth, cssHeight);

    const cosP = Math.cos(shExplorerState.pitchRad);
    const sinP = Math.sin(shExplorerState.pitchRad);
    const cosY = Math.cos(shExplorerState.yawRad);
    const sinY = Math.sin(shExplorerState.yawRad);

    const cam = {
      fx: cosP * cosY,
      fy: cosP * sinY,
      fz: sinP,
      rx: -sinY,
      ry: cosY,
      ux: -sinP * cosY,
      uy: -sinP * sinY,
      uz: cosP
    };

    const halfW = cssWidth * 0.5;
    const halfH = cssHeight * 0.52;
    const radiusFrac = shExplorerState.mode === SH_MODE.SYNTHESIS
      ? SH_CONFIG.SYNTH_RADIUS_FRACTION
      : SH_CONFIG.BALLOON_RADIUS_FRACTION;
    const scalePx = Math.min(cssWidth, cssHeight) * radiusFrac;

    const azRad = shExplorerState.azimuthDeg * SH_CONFIG.DEG_TO_RAD;
    const elRad = shExplorerState.elevationDeg * SH_CONFIG.DEG_TO_RAD;
    const weights = shExplorerState.mode === SH_MODE.SYNTHESIS
      ? computeAmbiXWeights(azRad, elRad)
      : null;

    const axisLen = SH_CONFIG.AXIS_LENGTH_SCALE;
    drawShAxisLine(ctx2d, axisLen, 0, 0, 'X', SH_AXIS_STYLE.REFERENCE, cam, halfW, halfH, scalePx);
    drawShAxisLine(ctx2d, 0, axisLen, 0, 'Y', SH_AXIS_STYLE.REFERENCE, cam, halfW, halfH, scalePx);
    drawShAxisLine(ctx2d, 0, 0, axisLen, 'Z', SH_AXIS_STYLE.REFERENCE, cam, halfW, halfH, scalePx);

    const quads = computeShSurfaceQuads(weights, cam, halfW, halfH, scalePx);
    for (let i = 0; i < quads.length; i += 1) {
      const q = quads[i];
      ctx2d.fillStyle = q.fill;
      ctx2d.strokeStyle = 'rgba(2, 6, 23, 0.22)';
      ctx2d.lineWidth = 0.4;
      ctx2d.beginPath();
      ctx2d.moveTo(q.ax, q.ay);
      ctx2d.lineTo(q.bx, q.by);
      ctx2d.lineTo(q.cx, q.cy);
      ctx2d.lineTo(q.dx, q.dy);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
    }

    if (shExplorerState.mode === SH_MODE.SYNTHESIS) {
      const tx = SH_CONFIG.TARGET_LENGTH_SCALE * Math.cos(elRad) * Math.cos(azRad);
      const ty = SH_CONFIG.TARGET_LENGTH_SCALE * Math.cos(elRad) * Math.sin(azRad);
      const tz = SH_CONFIG.TARGET_LENGTH_SCALE * Math.sin(elRad);
      drawShAxisLine(ctx2d, tx, ty, tz, '', SH_AXIS_STYLE.TARGET, cam, halfW, halfH, scalePx);
    }

    ctx2d.restore();
  }

  function stopShExplorerAnimation() {
    shExplorerState.animState = SH_ANIM_STATE.STOPPED;
    shExplorerState.visible = false;
    if (shExplorerState.rafId) {
      cancelAnimationFrame(shExplorerState.rafId);
      shExplorerState.rafId = null;
    }
  }

  function startShExplorerAnimation() {
    if (!shExplorerState.visible) return;
    if (shExplorerState.animState === SH_ANIM_STATE.RUNNING) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia(SH_CONFIG.REDUCED_MOTION_QUERY).matches;
    if (prefersReducedMotion) {
      renderShCanvas();
      return;
    }

    shExplorerState.animState = SH_ANIM_STATE.RUNNING;
    shExplorerState.lastFrameMs = performance.now();

    function stepShFrame(nowMs) {
      if (!shExplorerState.visible || shExplorerState.animState !== SH_ANIM_STATE.RUNNING) {
        shExplorerState.rafId = null;
        return;
      }

      const dtSec = Math.min(0.05, Math.max(0, (nowMs - shExplorerState.lastFrameMs) / 1000));
      shExplorerState.lastFrameMs = nowMs;

      if (!shExplorerState.isDragging) {
        shExplorerState.yawRad += dtSec * SH_CONFIG.AUTO_SPIN_RAD_PER_SEC;
      }

      renderShCanvas();
      shExplorerState.rafId = requestAnimationFrame(stepShFrame);
    }

    shExplorerState.rafId = requestAnimationFrame(stepShFrame);
  }

  // Costruisce la piramide dei 16 bottoni AmbiX (ordini 0..3)
  function buildShPyramidUi() {
    const pyramidEl = document.getElementById('shPyramid');
    if (!pyramidEl) return;

    pyramidEl.innerHTML = '';
    for (let order = 0; order <= SH_MAX_ORDER; order += 1) {
      const row = document.createElement('div');
      row.className = 'sh-pyramid-row';

      const rowLabel = document.createElement('span');
      rowLabel.className = 'sh-row-order';
      rowLabel.textContent = `O${order}`;
      row.appendChild(rowLabel);

      for (let acn = 0; acn < SH_CHANNELS_TOTAL; acn += 1) {
        const spec = SH_HARMONICS[acn];
        if (spec.order !== order) continue;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sh-harmonic-btn';
        btn.setAttribute('data-acn', String(spec.acn));
        btn.setAttribute('title', `ACN ${spec.acn} · ${spec.label} (${spec.letter})`);
        btn.textContent = spec.letter;
        row.appendChild(btn);
      }

      pyramidEl.appendChild(row);
    }
  }

  function buildShOrderButtonsUi() {
    const container = document.getElementById('shOrderButtons');
    if (!container) return;

    container.innerHTML = '';
    SH_ORDER_SPECS.forEach(function (spec) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sh-order-btn';
      btn.setAttribute('data-order', String(spec.order));
      btn.textContent = spec.label;
      container.appendChild(btn);
    });
  }

  function buildShWeightsUi() {
    const container = document.getElementById('shWeightsBars');
    if (!container) return;

    container.innerHTML = '';
    for (let acn = 0; acn < SH_CHANNELS_TOTAL; acn += 1) {
      const spec = SH_HARMONICS[acn];
      const col = document.createElement('div');
      col.className = 'sh-weight-col';
      col.setAttribute('data-acn', String(acn));
      col.setAttribute('title', `ACN ${acn} (${spec.letter})`);

      const track = document.createElement('div');
      track.className = 'sh-weight-track';

      const mid = document.createElement('div');
      mid.className = 'sh-weight-mid';

      const fill = document.createElement('div');
      fill.className = 'sh-weight-fill';

      track.appendChild(mid);
      track.appendChild(fill);

      const lbl = document.createElement('span');
      lbl.className = 'sh-weight-lbl';
      lbl.textContent = spec.letter;

      col.appendChild(track);
      col.appendChild(lbl);
      container.appendChild(col);
    }
  }

  function updateShExplorerUi() {
    const widget = document.getElementById('shExplorerWidget');
    const btnBasis = document.getElementById('btnShModeBasis');
    const btnSynth = document.getElementById('btnShModeSynth');
    const basisPanel = document.getElementById('shBasisPanel');
    const synthPanel = document.getElementById('shSynthPanel');
    const badgeEl = document.getElementById('shCanvasBadge');
    const formulaEl = document.getElementById('shInfoFormula');
    const descEl = document.getElementById('shInfoDesc');
    const azValEl = document.getElementById('shAzimuthVal');
    const elValEl = document.getElementById('shElevationVal');

    const isSynth = shExplorerState.mode === SH_MODE.SYNTHESIS;

    if (widget) {
      widget.setAttribute('data-sh-mode', shExplorerState.mode);
      widget.setAttribute('data-sh-acn', String(shExplorerState.selectedAcn));
      widget.setAttribute('data-sh-order', String(shExplorerState.synthOrder));
    }

    if (btnBasis) {
      btnBasis.classList.toggle('active', !isSynth);
      btnBasis.setAttribute('aria-selected', !isSynth ? 'true' : 'false');
    }
    if (btnSynth) {
      btnSynth.classList.toggle('active', isSynth);
      btnSynth.setAttribute('aria-selected', isSynth ? 'true' : 'false');
    }
    if (basisPanel) basisPanel.style.display = isSynth ? 'none' : 'block';
    if (synthPanel) synthPanel.style.display = isSynth ? 'flex' : 'none';

    const harmBtns = document.querySelectorAll('#shPyramid .sh-harmonic-btn');
    harmBtns.forEach(function (btn) {
      const btnAcn = Number(btn.getAttribute('data-acn'));
      const isSelected = btnAcn === shExplorerState.selectedAcn;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    const orderBtns = document.querySelectorAll('#shOrderButtons .sh-order-btn');
    orderBtns.forEach(function (btn) {
      const btnOrder = Number(btn.getAttribute('data-order'));
      const isSelected = btnOrder === shExplorerState.synthOrder;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (azValEl) azValEl.textContent = `${shExplorerState.azimuthDeg}°`;
    if (elValEl) elValEl.textContent = `${shExplorerState.elevationDeg}°`;

    if (!isSynth) {
      const activeHarm = SH_HARMONICS[shExplorerState.selectedAcn] || SH_HARMONICS[0];
      if (badgeEl) badgeEl.textContent = `ACN ${activeHarm.acn} · ${activeHarm.label} (${activeHarm.letter})`;
      if (formulaEl) formulaEl.textContent = `${activeHarm.formula}  ·  Ordine ${activeHarm.order}`;
      if (descEl) descEl.textContent = activeHarm.desc;
      return;
    }

    const orderSpec = SH_ORDER_SPECS[shExplorerState.synthOrder] || SH_ORDER_SPECS[SH_MAX_ORDER];
    const weights = computeAmbiXWeights(
      shExplorerState.azimuthDeg * SH_CONFIG.DEG_TO_RAD,
      shExplorerState.elevationDeg * SH_CONFIG.DEG_TO_RAD
    );
    const activeChannels = orderSpec.channels;

    const cols = document.querySelectorAll('#shWeightsBars .sh-weight-col');
    cols.forEach(function (col) {
      const acn = Number(col.getAttribute('data-acn'));
      col.classList.toggle('is-inactive', acn >= activeChannels);
      const fill = col.querySelector('.sh-weight-fill');
      if (!fill) return;

      const w = weights[acn];
      const magPct = Math.min(50, Math.abs(w) * 50);
      fill.classList.toggle('is-pos', w >= 0);
      fill.classList.toggle('is-neg', w < 0);
      if (w >= 0) {
        fill.style.top = `${50 - magPct}%`;
        fill.style.height = `${Math.max(1.5, magPct)}%`;
      } else {
        fill.style.top = '50%';
        fill.style.height = `${Math.max(1.5, magPct)}%`;
      }
    });

    if (badgeEl) badgeEl.textContent = `Ordine ${orderSpec.order} · ${activeChannels} ch · φ=${shExplorerState.azimuthDeg}° θ=${shExplorerState.elevationDeg}°`;
    if (formulaEl) formulaEl.textContent = `B_${orderSpec.order}(φ, θ) = (1 / ${activeChannels}) · Σ (2n + 1) Yₙᵐ(φ₀, θ₀) Yₙᵐ(φ, θ)`;
    if (descEl) descEl.textContent = orderSpec.desc;
  }

  function setShMode(mode) {
    shExplorerState.mode = mode;
    updateShExplorerUi();
    renderShCanvas();
  }

  function syncShExplorerVisibility(phaseData) {
    const widget = document.getElementById('shExplorerWidget');
    const bodyElem = document.getElementById('portalBodyText');
    const showExplorer = Boolean(phaseData && phaseData.hasShExplorer);

    if (bodyElem) {
      bodyElem.classList.toggle('has-sh-explorer', showExplorer);
    }

    if (!widget) return;

    if (!showExplorer) {
      widget.style.display = 'none';
      stopShExplorerAnimation();
      return;
    }

    if (!shExplorerState.initialized) {
      buildShPyramidUi();
      buildShOrderButtonsUi();
      buildShWeightsUi();
      shExplorerState.initialized = true;
    }

    widget.style.display = 'flex';
    shExplorerState.visible = true;
    updateShExplorerUi();

    requestAnimationFrame(function () {
      renderShCanvas();
      startShExplorerAnimation();
    });
  }

  function bindShExplorerEvents() {
    const btnBasis = document.getElementById('btnShModeBasis');
    const btnSynth = document.getElementById('btnShModeSynth');
    const pyramidEl = document.getElementById('shPyramid');
    const orderBtnsEl = document.getElementById('shOrderButtons');
    const azSlider = document.getElementById('shAzimuthSlider');
    const elSlider = document.getElementById('shElevationSlider');
    const canvas = document.getElementById('shCanvas');

    if (btnBasis) {
      btnBasis.addEventListener('click', function () {
        setShMode(SH_MODE.BASIS);
      });
    }

    if (btnSynth) {
      btnSynth.addEventListener('click', function () {
        setShMode(SH_MODE.SYNTHESIS);
      });
    }

    if (pyramidEl) {
      pyramidEl.addEventListener('click', function (e) {
        const btn = e.target.closest('.sh-harmonic-btn');
        if (!btn) return;
        shExplorerState.selectedAcn = Number(btn.getAttribute('data-acn'));
        updateShExplorerUi();
        renderShCanvas();
      });
    }

    if (orderBtnsEl) {
      orderBtnsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('.sh-order-btn');
        if (!btn) return;
        shExplorerState.synthOrder = Number(btn.getAttribute('data-order'));
        updateShExplorerUi();
        renderShCanvas();
      });
    }

    if (azSlider) {
      azSlider.addEventListener('input', function () {
        shExplorerState.azimuthDeg = Number(azSlider.value);
        updateShExplorerUi();
        renderShCanvas();
      });
    }

    if (elSlider) {
      elSlider.addEventListener('input', function () {
        shExplorerState.elevationDeg = Number(elSlider.value);
        updateShExplorerUi();
        renderShCanvas();
      });
    }

    if (canvas) {
      canvas.addEventListener('pointerdown', function (e) {
        shExplorerState.isDragging = true;
        shExplorerState.activePointerId = e.pointerId;
        shExplorerState.dragLastX = e.clientX;
        shExplorerState.dragLastY = e.clientY;
        canvas.classList.add('is-dragging');
        if (typeof canvas.setPointerCapture === 'function') {
          try {
            canvas.setPointerCapture(e.pointerId);
          } catch (_) { }
        }
      });

      canvas.addEventListener('pointermove', function (e) {
        if (!shExplorerState.isDragging || e.pointerId !== shExplorerState.activePointerId) return;
        const dx = e.clientX - shExplorerState.dragLastX;
        const dy = e.clientY - shExplorerState.dragLastY;
        shExplorerState.dragLastX = e.clientX;
        shExplorerState.dragLastY = e.clientY;
        shExplorerState.yawRad -= dx * SH_CONFIG.DRAG_SENSITIVITY;
        shExplorerState.pitchRad = Math.max(
          SH_CONFIG.MIN_PITCH_RAD,
          Math.min(SH_CONFIG.MAX_PITCH_RAD, shExplorerState.pitchRad + dy * SH_CONFIG.DRAG_SENSITIVITY)
        );
        renderShCanvas();
      });

      function endCanvasDrag(e) {
        if (!shExplorerState.isDragging || e.pointerId !== shExplorerState.activePointerId) return;
        shExplorerState.isDragging = false;
        shExplorerState.activePointerId = null;
        canvas.classList.remove('is-dragging');
      }

      canvas.addEventListener('pointerup', endCanvasDrag);
      canvas.addEventListener('pointercancel', endCanvasDrag);
    }
  }

  // -------------------------------------------------------------------------
  // CALCOLO GEOMETRICO: CERCHIO APERTO CON RESPIRO LATERALE PER IL TESTO
  // -------------------------------------------------------------------------
  function computeCircleGapArc(c, textElem) {
    if (!c.labelText) {
      return { hasGap: false };
    }

    const coords = getCircleCoords(c);
    const isMob = isMobileViewport();
    const fallbackCharPx = isMob ? CIRCLE_GAP_CONFIG.MOBILE_FALLBACK_CHAR_PX : CIRCLE_GAP_CONFIG.DESKTOP_FALLBACK_CHAR_PX;
    const fallbackWidth = c.labelText.length * fallbackCharPx;

    let measuredWidth = 0;
    if (textElem && typeof textElem.getComputedTextLength === 'function') {
      try {
        measuredWidth = textElem.getComputedTextLength();
      } catch (err) {
        measuredWidth = 0;
      }
    }

    // Include il fattore di ingrossamento hover-bold per impedire contatti anche al passaggio del mouse
    const textPxWidth = measuredWidth > 0
      ? Math.max(measuredWidth * CIRCLE_GAP_CONFIG.HOVER_BOLD_FACTOR, fallbackWidth * 0.85)
      : fallbackWidth;
    const paddingPx = isMob ? CIRCLE_GAP_CONFIG.MOBILE_PADDING_PX : CIRCLE_GAP_CONFIG.DESKTOP_PADDING_PX;
    const totalGapPx = textPxWidth + paddingPx * 2;

    const effectiveRadius = Math.max(24, coords.radius - activeStyle.dynamics.hoverPulseRadius);
    const rawHalfAngle = (totalGapPx / 2) / effectiveRadius;
    const gapHalfAngle = Math.min(CIRCLE_GAP_CONFIG.MAX_GAP_HALF_ANGLE, rawHalfAngle);
    const centerAngle = coords.labelAngle;

    const arcStartAngle = centerAngle + gapHalfAngle;
    const arcEndAngle = centerAngle - gapHalfAngle;

    return {
      hasGap: true,
      centerAngle: centerAngle,
      gapHalfAngle: gapHalfAngle,
      arcStartAngle: arcStartAngle,
      arcEndAngle: arcEndAngle
    };
  }

  // Ricalcola tracce guida e varchi su tutti i cerchi dopo font-load o cambio layout
  function refreshAllCircleGaps() {
    backHomeDOM.cachedGapHalfAngle = null;

    CIRCLES_REGISTRY.forEach(function (c) {
      const dom = circleDOM[c.id];
      if (!dom) return;

      dom.hasRenderedRest = false;
      dom.hasRenderedHit = false;

      const coords = getCircleCoords(c);
      if (dom.guidePath && c.labelText) {
        const seedArc = generateTextGuideArc(
          coords.cx,
          coords.cy,
          coords.radius,
          coords.labelAngle,
          c.labelText,
          CIRCLE_GAP_CONFIG.MAX_GUIDE_SPAN_RAD - CIRCLE_GAP_CONFIG.GUIDE_EXTRA_RAD
        );
        dom.guidePath.setAttribute('d', seedArc);
      }

      dom.gapData = computeCircleGapArc(c, dom.textElem);

      if (dom.guidePath && dom.gapData.hasGap) {
        const finalArc = generateTextGuideArc(
          coords.cx,
          coords.cy,
          coords.radius,
          dom.gapData.centerAngle,
          c.labelText,
          dom.gapData.gapHalfAngle
        );
        dom.guidePath.setAttribute('d', finalArc);
      }
    });
  }

  function revealAllCirclesImmediately() {
    state.initialIntroStarted = true;
    state.initialIntroCompleted = true;
    CIRCLES_REGISTRY.forEach(function (c) {
      const dom = circleDOM[c.id];
      if (dom && dom.group) {
        dom.group.classList.remove('initial-hidden', 'circle-revealing');
        dom.group.classList.add('circle-revealed');
      }
    });
  }

  function updateSvgLayout() {
    const svg = document.getElementById('soundWavesSvg');
    if (!svg) return;
    const isMob = isMobileViewport();
    if (isMob) {
      svg.setAttribute('viewBox', '0 0 600 1700');
    } else {
      svg.setAttribute('viewBox', '0 0 1600 950');
    }

    // Aggiorna le posizioni degli Hub centrali (se presenti)
    SYSTEM_HUBS.forEach(function (hub) {
      const g = document.getElementById('hub-group-' + hub.id);
      if (!g) return;
      const hx = isMob ? hub.mobileCx : hub.desktopCx;
      const hy = isMob ? hub.mobileCy : hub.desktopCy;
      const tTitle = g.querySelector('.system-hub-title');
      const tSub = g.querySelector('.system-hub-subtitle');
      const hit = g.querySelector('.hub-hit-circle');
      if (tTitle) {
        tTitle.setAttribute('x', hx);
        tTitle.setAttribute('y', hy - 5);
      }
      if (tSub) {
        tSub.setAttribute('x', hx);
        tSub.setAttribute('y', hy + 14);
      }
      if (hit) {
        hit.setAttribute('cx', hx);
        hit.setAttribute('cy', hy);
        hit.setAttribute('r', isMob ? 46 : 40);
      }
    });

    refreshAllCircleGaps();
  }

  // -------------------------------------------------------------------------
  // COSTRUZIONE SCENA SVG (CON FILAMENTI ARMONICI MULTIPLI & ONDE GRANDI)
  // -------------------------------------------------------------------------
  function renderSvgScene() {
    const sceneGroup = document.getElementById('wavesSceneGroup');
    if (!sceneGroup) return;
    sceneGroup.innerHTML = '';

    const svg = document.getElementById('soundWavesSvg');
    const isMob = isMobileViewport();
    if (svg) {
      svg.setAttribute('viewBox', isMob ? '0 0 600 1700' : '0 0 1600 950');
    }

    CIRCLES_REGISTRY.forEach(function (c) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', state.initialIntroCompleted ? 'circle-item circle-revealed' : 'circle-item initial-hidden');
      g.setAttribute('id', 'item-' + c.id);
      g.setAttribute('data-id', c.id);
      g.setAttribute('data-system', c.system);
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      if (c.labelText) g.setAttribute('aria-label', c.labelText);
      if (c.isPhase) g.setAttribute('data-phase-index', c.phaseIndex);

      // 1. Filamenti Armonici Secondari (Texture a nastro spettrale come da moodboard)
      const strandA = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      strandA.setAttribute('class', 'wave-harmonic-strand strand-inner');
      g.appendChild(strandA);

      const strandB = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      strandB.setAttribute('class', 'wave-harmonic-strand strand-outer');
      g.appendChild(strandB);

      // 2. Tracciato Principale Luminescente (Cerchio Aperto)
      const pathVis = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      pathVis.setAttribute('class', 'wave-single-circle');
      pathVis.setAttribute('id', 'vis-' + c.id);
      g.appendChild(pathVis);

      // 3. Tracciato Guida per il Testo su Path (<textPath>)
      let guidePath = null;
      let textElem = null;
      let textPathElem = null;
      if (c.labelText) {
        guidePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        guidePath.setAttribute('id', 'guide-' + c.id);
        guidePath.setAttribute('fill', 'none');
        guidePath.setAttribute('stroke', 'none');
        g.appendChild(guidePath);

        textElem = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        textElem.setAttribute('class', 'wave-path-text');
        textElem.setAttribute('dominant-baseline', 'central');

        textPathElem = document.createElementNS('http://www.w3.org/2000/svg', 'textPath');
        textPathElem.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#guide-' + c.id);
        textPathElem.setAttribute('href', '#guide-' + c.id);
        textPathElem.setAttribute('startOffset', '50%');
        textPathElem.setAttribute('text-anchor', 'middle');
        textPathElem.setAttribute('dominant-baseline', 'central');
        textPathElem.setAttribute('alignment-baseline', 'central');
        textPathElem.textContent = c.labelText;

        textElem.appendChild(textPathElem);
        g.appendChild(textElem);
      }

      // 4. Hit Proxy Trasparente (esteso all'interno per gli anelli centrali)
      const hitProxy = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const hitProxyClass = INNERMOST_CIRCLE_IDS.has(c.id)
        ? 'circle-hit-proxy circle-hit-proxy--innermost'
        : 'circle-hit-proxy';
      hitProxy.setAttribute('class', hitProxyClass);
      hitProxy.setAttribute('id', 'hit-' + c.id);
      g.appendChild(hitProxy);

      sceneGroup.appendChild(g);

      circleDOM[c.id] = {
        config: c,
        group: g,
        pathVis: pathVis,
        strandA: strandA,
        strandB: strandB,
        guidePath: guidePath,
        textElem: textElem,
        textPathElem: textPathElem,
        hitProxy: hitProxy,
        gapData: { hasGap: false },
        hasRenderedRest: false,
        hasRenderedHit: false
      };
    });

    // Misura la larghezza reale dei testi ora che gli elementi SVG sono nel DOM
    refreshAllCircleGaps();

    // 5. Hub Centrali Informativi (Rendono immediatamente chiaro il contenuto di ogni gruppo di onde)
    SYSTEM_HUBS.forEach(function (hub) {
      const hx = isMob ? hub.mobileCx : hub.desktopCx;
      const hy = isMob ? hub.mobileCy : hub.desktopCy;

      const gHub = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      gHub.setAttribute('class', 'system-hub-group');
      gHub.setAttribute('id', 'hub-group-' + hub.id);
      gHub.setAttribute('role', 'button');
      gHub.setAttribute('tabindex', '0');

      const hitCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      hitCircle.setAttribute('class', 'hub-hit-circle');
      hitCircle.setAttribute('cx', hx);
      hitCircle.setAttribute('cy', hy);
      hitCircle.setAttribute('r', isMob ? 46 : 40);
      hitCircle.setAttribute('fill', 'rgba(3, 7, 18, 0.55)');
      hitCircle.setAttribute('stroke', 'rgba(56, 189, 248, 0.28)');
      hitCircle.setAttribute('stroke-width', '1');
      gHub.appendChild(hitCircle);

      const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      title.setAttribute('class', 'system-hub-title');
      title.setAttribute('x', hx);
      title.setAttribute('y', hy - 5);
      title.setAttribute('text-anchor', 'middle');
      title.textContent = hub.title;
      gHub.appendChild(title);

      const sub = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      sub.setAttribute('class', 'system-hub-subtitle');
      sub.setAttribute('x', hx);
      sub.setAttribute('y', hy + 14);
      sub.setAttribute('text-anchor', 'middle');
      sub.textContent = hub.subtitle;
      gHub.appendChild(sub);

      hitCircle.addEventListener('click', function (e) {
        e.stopPropagation();
        ensureAudioUnlocked();
        if (hub.system === 'laboratorio') {
          openCircularPortal('laboratorio', hub.phaseIndex || 0, { x: hx, y: hy });
        } else {
          openCircularPortal(hub.system, null, { x: hx, y: hy });
        }
      });

      sceneGroup.appendChild(gHub);
    });
  }

  // -------------------------------------------------------------------------
  // GENERATORE TRACCIATO ARCO CON DISPERSIONE ARMONICA
  // -------------------------------------------------------------------------
  function generateArcPathString(cx, cy, radius, startAngle, endAngle, waveAmp, cycles, speedPhase) {
    let totalSpan = endAngle - startAngle;
    while (totalSpan <= 0) totalSpan += Math.PI * 2;

    // A riposo usa archi SVG nativi al posto di 100 segmenti per evitare lavoro superfluo ad ogni frame
    if (Math.abs(waveAmp) <= WAVE_RENDER_CONFIG.REST_AMP_EPS) {
      const rFixed = radius.toFixed(2);
      if (totalSpan >= Math.PI * 2 - WAVE_RENDER_CONFIG.FULL_CIRCLE_EPS) {
        const cxFixed = cx.toFixed(2);
        const topY = (cy - radius).toFixed(2);
        const bottomY = (cy + radius).toFixed(2);
        return [
          'M', cxFixed, topY,
          'A', rFixed, rFixed, 0, 1, 1, cxFixed, bottomY,
          'A', rFixed, rFixed, 0, 1, 1, cxFixed, topY
        ].join(' ');
      }

      const x1 = cx + radius * Math.sin(startAngle);
      const y1 = cy - radius * Math.cos(startAngle);
      const x2 = cx + radius * Math.sin(endAngle);
      const y2 = cy - radius * Math.cos(endAngle);
      const largeArcFlag = totalSpan > Math.PI ? 1 : 0;
      return ['M', x1.toFixed(2), y1.toFixed(2), 'A', rFixed, rFixed, 0, largeArcFlag, 1, x2.toFixed(2), y2.toFixed(2)].join(' ');
    }

    const pointsCount = WAVE_RENDER_CONFIG.POLYLINE_POINTS;
    const pathParts = [];

    for (let i = 0; i <= pointsCount; i++) {
      const frac = i / pointsCount;
      const angle = startAngle + frac * totalSpan;

      const ripple = waveAmp * Math.sin(cycles * angle + speedPhase);
      const r = radius + ripple;

      const x = cx + r * Math.sin(angle);
      const y = cy - r * Math.cos(angle);

      if (i === 0) {
        pathParts.push('M', x.toFixed(2), y.toFixed(2));
      } else {
        pathParts.push('L', x.toFixed(2), y.toFixed(2));
      }
    }

    return pathParts.join(' ');
  }

  function generateTextGuideArc(cx, cy, radius, centerAngle, labelText, gapHalfAngle) {
    const isMob = isMobileViewport();
    const safeRadius = Math.max(24, radius);
    let span = 0;

    if (typeof gapHalfAngle === 'number' && gapHalfAngle > 0) {
      span = Math.min(
        CIRCLE_GAP_CONFIG.MAX_GUIDE_SPAN_RAD,
        Math.max(CIRCLE_GAP_CONFIG.MIN_GUIDE_SPAN_RAD, gapHalfAngle + CIRCLE_GAP_CONFIG.GUIDE_EXTRA_RAD)
      );
    } else {
      const textLen = (labelText && labelText.length) ? labelText.length : 12;
      const charPx = isMob ? CIRCLE_GAP_CONFIG.MOBILE_FALLBACK_CHAR_PX : CIRCLE_GAP_CONFIG.DESKTOP_FALLBACK_CHAR_PX;
      const charAngle = charPx / safeRadius;
      span = Math.min(
        CIRCLE_GAP_CONFIG.MAX_GUIDE_SPAN_RAD,
        Math.max(CIRCLE_GAP_CONFIG.MIN_GUIDE_SPAN_RAD, (textLen * charAngle) / 2 + CIRCLE_GAP_CONFIG.GUIDE_EXTRA_RAD)
      );
    }

    // Normalizziamo l'angolo centrale in [0, 2*PI)
    let normAngle = centerAngle % (Math.PI * 2);
    if (normAngle < 0) normAngle += Math.PI * 2;

    const isUpsideDown = normAngle > 0.45 * Math.PI && normAngle < 1.55 * Math.PI;
    const largeArcFlag = (span * 2 > Math.PI) ? 1 : 0;

    const a1 = centerAngle - span;
    const a2 = centerAngle + span;

    if (isUpsideDown) {
      const guideR = safeRadius + (isMob ? 4.0 : 3.0);
      const x1 = cx + guideR * Math.sin(a1);
      const y1 = cy - guideR * Math.cos(a1);
      const x2 = cx + guideR * Math.sin(a2);
      const y2 = cy - guideR * Math.cos(a2);

      return ['M', x2.toFixed(2), y2.toFixed(2), 'A', guideR.toFixed(2), guideR.toFixed(2), 0, largeArcFlag, 0, x1.toFixed(2), y1.toFixed(2)].join(' ');
    }

    const guideR = safeRadius - 0.5;
    const x1 = cx + guideR * Math.sin(a1);
    const y1 = cy - guideR * Math.cos(a1);
    const x2 = cx + guideR * Math.sin(a2);
    const y2 = cy - guideR * Math.cos(a2);

    return ['M', x1.toFixed(2), y1.toFixed(2), 'A', guideR.toFixed(2), guideR.toFixed(2), 0, largeArcFlag, 1, x2.toFixed(2), y2.toFixed(2)].join(' ');
  }

  // -------------------------------------------------------------------------
  // ANIMATION LOOP A 60 FPS (MULTIFILAMENTO ARMONICO & PULSAZIONE IN-OUT)
  // -------------------------------------------------------------------------
  let animTime = 0;

  function mainAnimationLoop(timestamp) {
    if (document.hidden) {
      requestAnimationFrame(mainAnimationLoop);
      return;
    }

    animTime = timestamp * 0.003;

    // Quando il portale è aperto i cerchi della Home sono nascosti: aggiorniamoli solo sulla Home
    if (!state.portalOpen) {
      CIRCLES_REGISTRY.forEach(function (c) {
        const st = state.circles[c.id];
        const dom = circleDOM[c.id];
        if (!dom) return;

        // 1. Passaggio del mouse: energia di moto per le ondine
        st.motionEnergy = Math.max(0, st.motionEnergy - activeStyle.dynamics.energyDecay);
        const isAtRest = st.motionEnergy === 0 && !st.isHovered;

        if (!isAtRest || !dom.hasRenderedRest) {
          const coords = getCircleCoords(c);
          const waveProfile = activeStyle.dynamics.circleWaves[c.id] || { cycles: 12, speed: 2.0 };
          const cycles = waveProfile.cycles;
          const speed = waveProfile.speed;
          const waveAmplitude = st.motionEnergy * activeStyle.dynamics.maxWaveAmp;

          // 2. Hover stazionario: pulsazione ritmica in-out
          let radiusOffset = 0;
          if (st.isHovered) {
            radiusOffset = Math.sin(animTime * activeStyle.dynamics.hoverPulseSpeed) * activeStyle.dynamics.hoverPulseRadius;
          }
          const currentRadius = coords.radius + radiusOffset;

          // 3. Generazione tracciato cerchio aperto principale
          let dVisible = '';
          let dStrandInner = '';
          let dStrandOuter = '';

          if (dom.gapData.hasGap) {
            dVisible = generateArcPathString(
              coords.cx,
              coords.cy,
              currentRadius,
              dom.gapData.arcStartAngle,
              dom.gapData.arcEndAngle,
              waveAmplitude,
              cycles,
              animTime * speed
            );
            dStrandInner = generateArcPathString(
              coords.cx,
              coords.cy,
              currentRadius - 2.5,
              dom.gapData.arcStartAngle,
              dom.gapData.arcEndAngle,
              waveAmplitude * 0.7,
              cycles,
              animTime * speed + 0.6
            );
            dStrandOuter = generateArcPathString(
              coords.cx,
              coords.cy,
              currentRadius + 2.5,
              dom.gapData.arcStartAngle,
              dom.gapData.arcEndAngle,
              waveAmplitude * 0.7,
              cycles,
              animTime * speed - 0.6
            );

            if (dom.guidePath) {
              const dGuide = generateTextGuideArc(
                coords.cx,
                coords.cy,
                currentRadius,
                dom.gapData.centerAngle,
                c.labelText,
                dom.gapData.gapHalfAngle
              );
              dom.guidePath.setAttribute('d', dGuide);
            }
          } else {
            dVisible = generateArcPathString(
              coords.cx,
              coords.cy,
              currentRadius,
              0,
              Math.PI * 2,
              waveAmplitude,
              cycles,
              animTime * speed
            );
            dStrandInner = generateArcPathString(
              coords.cx,
              coords.cy,
              currentRadius - 2.5,
              0,
              Math.PI * 2,
              waveAmplitude * 0.7,
              cycles,
              animTime * speed + 0.6
            );
            dStrandOuter = generateArcPathString(
              coords.cx,
              coords.cy,
              currentRadius + 2.5,
              0,
              Math.PI * 2,
              waveAmplitude * 0.7,
              cycles,
              animTime * speed - 0.6
            );
          }

          dom.pathVis.setAttribute('d', dVisible);
          dom.strandA.setAttribute('d', dStrandInner);
          dom.strandB.setAttribute('d', dStrandOuter);

          if (!dom.hasRenderedHit) {
            const dHit = generateArcPathString(coords.cx, coords.cy, coords.radius, 0, Math.PI * 2, 0, 1, 0);
            dom.hitProxy.setAttribute('d', dHit);
            dom.hasRenderedHit = true;
          }

          if (st.isHovered) {
            dom.pathVis.style.strokeWidth = (1.6 + Math.sin(animTime * activeStyle.dynamics.hoverPulseSpeed) * 0.8).toFixed(2);
            dom.strandA.style.opacity = '0.55';
            dom.strandB.style.opacity = '0.55';
          } else {
            dom.pathVis.style.strokeWidth = '';
            dom.strandA.style.opacity = '';
            dom.strandB.style.opacity = '';
          }

          dom.hasRenderedRest = isAtRest;
        }

        // 4. Modulazione sonora armonica dei cerchi della Home
        if (audioCtx && audioNodes[c.id]) {
          const voice = audioNodes[c.id];
          const isHoverAudioSuppressed = performance.now() < state.suppressHoverAudioUntil;
          if (state.audioMuted || isHoverAudioSuppressed) {
            if ((voice.currentGain || VOICE_ENVELOPE.SILENT_GAIN) !== VOICE_ENVELOPE.SILENT_GAIN) {
              voice.currentGain = VOICE_ENVELOPE.SILENT_GAIN;
              voice.gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, audioCtx.currentTime, VOICE_ENVELOPE.SILENCE_FADE_SEC);
            }
          } else {
            const combinedIntensity = Math.min(1.0, st.motionEnergy * 1.2 + (st.isHovered ? 0.4 : 0));
            modulateHarmonicVoice(voice, combinedIntensity);
          }
        }
      });
    }

    // 5. Animazione del cerchio rotante "Torna alla Home" e dell'immagine
    if (state.portalOpen) {
      animateBackHomeCircle();
      if (state.activeSection === 'laboratorio') {
        animatePortalMediaCircle();
      } else if (audioCtx && audioNodes['portal-media'] && (audioNodes['portal-media'].currentGain || VOICE_ENVELOPE.SILENT_GAIN) !== VOICE_ENVELOPE.SILENT_GAIN) {
        audioNodes['portal-media'].currentGain = VOICE_ENVELOPE.SILENT_GAIN;
        audioNodes['portal-media'].gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, audioCtx.currentTime, VOICE_ENVELOPE.SILENCE_FADE_SEC);
      }
      if (state.activeSection === 'gallery') {
        animateGalleryCircles();
      }
    } else {
      // Quando siamo sulla Home: silenzia rigorosamente le voci della pagina interna
      if (audioCtx) {
        if (audioNodes['back-home'] && (audioNodes['back-home'].currentGain || VOICE_ENVELOPE.SILENT_GAIN) !== VOICE_ENVELOPE.SILENT_GAIN) {
          audioNodes['back-home'].currentGain = VOICE_ENVELOPE.SILENT_GAIN;
          audioNodes['back-home'].gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, audioCtx.currentTime, VOICE_ENVELOPE.SILENCE_FADE_SEC);
        }
        if (audioNodes['portal-media'] && (audioNodes['portal-media'].currentGain || VOICE_ENVELOPE.SILENT_GAIN) !== VOICE_ENVELOPE.SILENT_GAIN) {
          audioNodes['portal-media'].currentGain = VOICE_ENVELOPE.SILENT_GAIN;
          audioNodes['portal-media'].gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, audioCtx.currentTime, VOICE_ENVELOPE.SILENCE_FADE_SEC);
        }
      }
      backHomeState.isHovered = false;
      backHomeState.motionEnergy = 0;
      mediaWaveState.isHovered = false;
      mediaWaveState.motionEnergy = 0;
    }

    suspendAudioIfIdle();
    requestAnimationFrame(mainAnimationLoop);
  }

  // -------------------------------------------------------------------------
  // CERCHIO "TORNA ALLA HOME" (ROTANTE, AD ONDA, INTERATTIVO CON AUDIO)
  // -------------------------------------------------------------------------
  const backHomeState = {
    isHovered: false,
    motionEnergy: 0,
    rotAngle: 0
  };

  const backHomeDOM = {};

  function initBackHomeCircle() {
    const group = document.getElementById('backHomeWaveGroup');
    if (!group) return;
    group.innerHTML = '';

    const strandA = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    strandA.setAttribute('class', 'wave-harmonic-strand strand-inner');
    group.appendChild(strandA);

    const strandB = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    strandB.setAttribute('class', 'wave-harmonic-strand strand-outer');
    group.appendChild(strandB);

    const pathVis = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathVis.setAttribute('class', 'wave-single-circle');
    group.appendChild(pathVis);

    const guidePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    guidePath.setAttribute('id', 'guide-back-home');
    guidePath.setAttribute('fill', 'none');
    guidePath.setAttribute('stroke', 'none');
    group.appendChild(guidePath);

    const textElem = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textElem.setAttribute('class', 'wave-path-text');
    textElem.setAttribute('dominant-baseline', 'central');

    const textPathElem = document.createElementNS('http://www.w3.org/2000/svg', 'textPath');
    textPathElem.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#guide-back-home');
    textPathElem.setAttribute('href', '#guide-back-home');
    textPathElem.setAttribute('startOffset', '50%');
    textPathElem.setAttribute('text-anchor', 'middle');
    textPathElem.setAttribute('dominant-baseline', 'central');
    textPathElem.setAttribute('alignment-baseline', 'central');
    textPathElem.textContent = 'TORNA ALLA HOME';

    textElem.appendChild(textPathElem);
    group.appendChild(textElem);

    const hitProxy = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    hitProxy.setAttribute('class', 'circle-hit-proxy');
    group.appendChild(hitProxy);

    hitProxy.addEventListener('pointerenter', function () {
      ensureAudioUnlocked();
      backHomeState.isHovered = true;
      backHomeState.motionEnergy = 1.0;
    });

    hitProxy.addEventListener('pointermove', function () {
      backHomeState.motionEnergy = Math.min(1.0, backHomeState.motionEnergy + 0.15);
    });

    hitProxy.addEventListener('pointerleave', function () {
      backHomeState.isHovered = false;
    });

    hitProxy.addEventListener('click', function (e) {
      e.stopPropagation();
      ensureAudioUnlocked();
      closeCircularPortal();
    });

    const staticHitPath = generateArcPathString(80, 80, 54, 0, Math.PI * 2, 0, 1, 0);
    hitProxy.setAttribute('d', staticHitPath);

    backHomeDOM.group = group;
    backHomeDOM.strandA = strandA;
    backHomeDOM.strandB = strandB;
    backHomeDOM.pathVis = pathVis;
    backHomeDOM.guidePath = guidePath;
    backHomeDOM.textElem = textElem;
    backHomeDOM.hitProxy = hitProxy;
    backHomeDOM.cachedGapHalfAngle = null;
  }

  function animateBackHomeCircle() {
    const dom = backHomeDOM;
    if (!dom.pathVis) return;

    const cx = 80;
    const cy = 80;
    const baseRadius = 54;
    const labelText = 'TORNA ALLA HOME';

    // Rotazione continua del cerchio
    backHomeState.rotAngle += 0.007;
    const centerAngle = backHomeState.rotAngle % (Math.PI * 2);

    backHomeState.motionEnergy = Math.max(0, backHomeState.motionEnergy - activeStyle.dynamics.energyDecay);
    const waveAmp = backHomeState.motionEnergy * activeStyle.dynamics.maxWaveAmp;

    let radiusOffset = 0;
    if (backHomeState.isHovered) {
      radiusOffset = Math.sin(animTime * activeStyle.dynamics.hoverPulseSpeed) * activeStyle.dynamics.hoverPulseRadius;
    }
    const currentRadius = baseRadius + radiusOffset;

    const gapData = computeCircleGapArcDynamic(baseRadius, labelText, centerAngle, dom.textElem);

    const dVisible = generateArcPathString(cx, cy, currentRadius, gapData.arcStartAngle, gapData.arcEndAngle, waveAmp, 12, animTime * 2.0);
    const dStrandInner = generateArcPathString(cx, cy, currentRadius - 2.5, gapData.arcStartAngle, gapData.arcEndAngle, waveAmp * 0.7, 12, animTime * 2.0 + 0.6);
    const dStrandOuter = generateArcPathString(cx, cy, currentRadius + 2.5, gapData.arcStartAngle, gapData.arcEndAngle, waveAmp * 0.7, 12, animTime * 2.0 - 0.6);
    const dGuide = generateTextGuideArc(cx, cy, currentRadius, centerAngle, labelText, gapData.gapHalfAngle);

    dom.pathVis.setAttribute('d', dVisible);
    dom.strandA.setAttribute('d', dStrandInner);
    dom.strandB.setAttribute('d', dStrandOuter);
    dom.guidePath.setAttribute('d', dGuide);

    if (backHomeState.isHovered) {
      dom.pathVis.style.strokeWidth = (1.6 + Math.sin(animTime * activeStyle.dynamics.hoverPulseSpeed) * 0.8).toFixed(2);
      dom.strandA.style.opacity = '0.65';
      dom.strandB.style.opacity = '0.65';
    } else {
      dom.pathVis.style.strokeWidth = '';
      dom.strandA.style.opacity = '';
      dom.strandB.style.opacity = '';
    }

    // Modulazione sonora armonica
    if (audioCtx && !state.audioMuted && audioNodes['back-home']) {
      const combinedIntensity = Math.min(1.0, backHomeState.motionEnergy * 1.2 + (backHomeState.isHovered ? 0.45 : 0));
      modulateHarmonicVoice(audioNodes['back-home'], combinedIntensity);
    }
  }

  function computeCircleGapArcDynamic(radius, labelText, centerAngle, textElem) {
    let gapHalfAngle = backHomeDOM.cachedGapHalfAngle;

    if (typeof gapHalfAngle !== 'number' || gapHalfAngle <= 0) {
      const fallbackWidth = labelText.length * CIRCLE_GAP_CONFIG.BACK_HOME_FALLBACK_CHAR_PX;
      let measuredWidth = 0;

      if (textElem && typeof textElem.getComputedTextLength === 'function') {
        try {
          measuredWidth = textElem.getComputedTextLength();
        } catch (err) {
          measuredWidth = 0;
        }
      }

      const textPxWidth = measuredWidth > 0
        ? Math.max(measuredWidth * CIRCLE_GAP_CONFIG.HOVER_BOLD_FACTOR, fallbackWidth * 0.85)
        : fallbackWidth;
      const totalGapPx = textPxWidth + CIRCLE_GAP_CONFIG.BACK_HOME_PADDING_PX * 2;
      const rawHalfAngle = (totalGapPx / 2) / radius;
      gapHalfAngle = Math.min(CIRCLE_GAP_CONFIG.MAX_GAP_HALF_ANGLE, rawHalfAngle);

      if (measuredWidth > 0) {
        backHomeDOM.cachedGapHalfAngle = gapHalfAngle;
      }
    }

    return {
      hasGap: true,
      centerAngle: centerAngle,
      gapHalfAngle: gapHalfAngle,
      arcStartAngle: centerAngle + gapHalfAngle,
      arcEndAngle: centerAngle - gapHalfAngle
    };
  }

  // -------------------------------------------------------------------------
  // BORDO CIRCOLARE D'ONDA PER L'IMMAGINE A LATO (STESSE INTERAZIONI DELLA HOME)
  // -------------------------------------------------------------------------
  const mediaWaveState = {
    isHovered: false,
    motionEnergy: 0
  };

  const portalMediaDOM = {};

  function initPortalMediaCircle() {
    const group = document.getElementById('portalMediaWaveGroup');
    if (!group) return;
    group.innerHTML = '';

    const strandA = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    strandA.setAttribute('class', 'wave-harmonic-strand strand-inner');
    group.appendChild(strandA);

    const strandB = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    strandB.setAttribute('class', 'wave-harmonic-strand strand-outer');
    group.appendChild(strandB);

    const pathVis = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathVis.setAttribute('class', 'wave-single-circle');
    group.appendChild(pathVis);

    const hitProxy = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    hitProxy.setAttribute('class', 'circle-hit-proxy');
    group.appendChild(hitProxy);

    hitProxy.addEventListener('pointerenter', function () {
      ensureAudioUnlocked();
      mediaWaveState.isHovered = true;
      mediaWaveState.motionEnergy = 1.0;
    });

    hitProxy.addEventListener('pointermove', function () {
      mediaWaveState.motionEnergy = Math.min(1.0, mediaWaveState.motionEnergy + 0.15);
    });

    hitProxy.addEventListener('pointerleave', function () {
      mediaWaveState.isHovered = false;
    });

    portalMediaDOM.group = group;
    portalMediaDOM.strandA = strandA;
    portalMediaDOM.strandB = strandB;
    portalMediaDOM.pathVis = pathVis;
    portalMediaDOM.hitProxy = hitProxy;
    portalMediaDOM.hasRenderedRest = false;
  }

  function animatePortalMediaCircle() {
    const dom = portalMediaDOM;
    if (!dom.pathVis) return;

    mediaWaveState.motionEnergy = Math.max(0, mediaWaveState.motionEnergy - activeStyle.dynamics.energyDecay);
    const isAtRest = mediaWaveState.motionEnergy === 0 && !mediaWaveState.isHovered;

    if (!isAtRest || !dom.hasRenderedRest) {
      // Centro e raggio tarati sul viewBox 0 0 440 440 (Cornice più grande con padding di stacco)
      const cx = 220;
      const cy = 220;
      const baseRadius = 210;
      const waveAmp = mediaWaveState.motionEnergy * activeStyle.dynamics.maxWaveAmp;

      let radiusOffset = 0;
      if (mediaWaveState.isHovered) {
        radiusOffset = Math.sin(animTime * activeStyle.dynamics.hoverPulseSpeed) * activeStyle.dynamics.hoverPulseRadius;
      }
      const currentRadius = baseRadius + radiusOffset;

      const cycles = 18;
      const speed = 1.8;

      const dVisible = generateArcPathString(cx, cy, currentRadius, 0, Math.PI * 2, waveAmp, cycles, animTime * speed);
      const dStrandInner = generateArcPathString(cx, cy, currentRadius - 2.5, 0, Math.PI * 2, waveAmp * 0.7, cycles, animTime * speed + 0.6);
      const dStrandOuter = generateArcPathString(cx, cy, currentRadius + 2.5, 0, Math.PI * 2, waveAmp * 0.7, cycles, animTime * speed - 0.6);

      dom.pathVis.setAttribute('d', dVisible);
      dom.strandA.setAttribute('d', dStrandInner);
      dom.strandB.setAttribute('d', dStrandOuter);
      if (!dom.hasRenderedRest) {
        dom.hitProxy.setAttribute('d', generateArcPathString(cx, cy, baseRadius, 0, Math.PI * 2, 0, 1, 0));
      }

      if (mediaWaveState.isHovered) {
        dom.pathVis.style.strokeWidth = (1.6 + Math.sin(animTime * activeStyle.dynamics.hoverPulseSpeed) * 0.8).toFixed(2);
        dom.strandA.style.opacity = '0.65';
        dom.strandB.style.opacity = '0.65';
      } else {
        dom.pathVis.style.strokeWidth = '';
        dom.strandA.style.opacity = '';
        dom.strandB.style.opacity = '';
      }

      dom.hasRenderedRest = isAtRest;
    }

    // Modulazione sonora armonica
    if (audioCtx && !state.audioMuted && audioNodes['portal-media']) {
      const combinedIntensity = Math.min(1.0, mediaWaveState.motionEnergy * 1.2 + (mediaWaveState.isHovered ? 0.45 : 0));
      modulateHarmonicVoice(audioNodes['portal-media'], combinedIntensity);
    }
  }

  // -------------------------------------------------------------------------
  // GALLERY GENERALE: REGISTRO DEI CERCHI D'ONDA INTERATTIVI SULLE FOTO
  // -------------------------------------------------------------------------
  const galleryCirclesRegistry = [];

  function animateGalleryCircles() {
    galleryCirclesRegistry.forEach(function (gc, idx) {
      if (!gc.pathVis) return;

      gc.motionEnergy = Math.max(0, gc.motionEnergy - activeStyle.dynamics.energyDecay);
      const isAtRest = gc.motionEnergy === 0 && !gc.isHovered;
      if (isAtRest && gc.hasRenderedRest) return;

      const waveAmp = gc.motionEnergy * activeStyle.dynamics.maxWaveAmp;

      let radiusOffset = 0;
      if (gc.isHovered) {
        radiusOffset = Math.sin(animTime * activeStyle.dynamics.hoverPulseSpeed) * 3.5;
      }
      const currentRadius = gc.radius + radiusOffset;
      const cycles = 14;
      const speed = 1.9;

      const dVisible = generateArcPathString(gc.cx, gc.cy, currentRadius, 0, Math.PI * 2, waveAmp, cycles, animTime * speed + idx * 0.2);
      const dStrandInner = generateArcPathString(gc.cx, gc.cy, currentRadius - 2.5, 0, Math.PI * 2, waveAmp * 0.7, cycles, animTime * speed + idx * 0.2 + 0.6);
      const dStrandOuter = generateArcPathString(gc.cx, gc.cy, currentRadius + 2.5, 0, Math.PI * 2, waveAmp * 0.7, cycles, animTime * speed + idx * 0.2 - 0.6);

      gc.pathVis.setAttribute('d', dVisible);
      gc.strandA.setAttribute('d', dStrandInner);
      gc.strandB.setAttribute('d', dStrandOuter);
      if (!gc.hasRenderedRest) {
        gc.hitProxy.setAttribute('d', generateArcPathString(gc.cx, gc.cy, gc.radius, 0, Math.PI * 2, 0, 1, 0));
      }

      if (gc.isHovered) {
        gc.pathVis.style.strokeWidth = '2.2';
        gc.strandA.style.opacity = '0.65';
        gc.strandB.style.opacity = '0.65';
      } else {
        gc.pathVis.style.strokeWidth = '';
        gc.strandA.style.opacity = '';
        gc.strandB.style.opacity = '';
      }

      gc.hasRenderedRest = isAtRest;
    });
  }

  // Riporta in cima lo scroll dell'overlay quando si cambia sezione o fase
  function resetPortalScrollPosition() {
    const portal = document.getElementById('circularPortal');
    const layout = document.getElementById('portalStandardLayout');

    if (portal) portal.scrollTop = 0;
    if (layout) layout.scrollTop = 0;
  }

  // -------------------------------------------------------------------------
  // SINCRONIZZAZIONE URL HASH & CRONOLOGIA DEL BROWSER
  // -------------------------------------------------------------------------
  function buildHashForCurrentState() {
    if (state.room3dOpen && state.room3dSourceKind === ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR) {
      const simSlug = SIMULATOR_MODE_TO_SLUG[state.room3dSimMode] || ROUTE_SLUG.SIMULATOR;
      return '#' + simSlug;
    }

    if (!state.portalOpen) return '';

    if (state.activeSection === SECTION_KEY.LABORATORIO) {
      return '#' + ROUTE_SLUG.PHASE_PREFIX + (state.currentPhaseIndex + 1);
    }

    const slug = SECTION_TO_SLUG[state.activeSection];
    return slug ? '#' + slug : '';
  }

  function updateDocumentTitle() {
    if (state.room3dOpen) {
      document.title = SIMULATOR_CONFIG.DOCUMENT_TITLE;
      return;
    }

    if (!state.portalOpen) {
      document.title = BASE_DOCUMENT_TITLE;
      return;
    }

    if (state.activeSection === SECTION_KEY.LABORATORIO) {
      const phaseData = LAB_PHASES[state.currentPhaseIndex];
      document.title = phaseData ? `${phaseData.title} — AGORÀ` : BASE_DOCUMENT_TITLE;
      return;
    }

    const sectionData = DRAWER_DATA[state.activeSection];
    document.title = sectionData ? `${sectionData.title} — AGORÀ` : BASE_DOCUMENT_TITLE;
  }

  function syncUrlToCurrentState(syncMode) {
    updateDocumentTitle();
    if (syncMode === URL_SYNC_MODE.NONE) return;

    const targetHash = buildHashForCurrentState();
    const currentHash = window.location.hash === '#' ? '' : (window.location.hash || '');
    if (currentHash === targetHash) return;

    const targetUrl = targetHash || (window.location.pathname + window.location.search);

    try {
      if (syncMode === URL_SYNC_MODE.REPLACE) {
        window.history.replaceState(null, '', targetUrl);
        return;
      }

      window.history.pushState(null, '', targetUrl);
    } catch (err) {
      window.location.hash = targetHash;
    }
  }

  function parseRouteFromHash(rawHash) {
    const normalized = (rawHash || '')
      .trim()
      .toLowerCase()
      .replace(/^#/, '')
      .replace(/^\/+/, '')
      .replace(/\/+$/, '');

    if (!normalized) {
      return { type: ROUTE_TYPE.HOME };
    }

    const simMode = SLUG_TO_SIMULATOR_MODE[normalized];
    if (simMode) {
      return { type: ROUTE_TYPE.SIMULATOR, simMode: simMode };
    }

    const phaseMatch = normalized.match(/^(?:fase|phase|lab|laboratorio)(?:[-_]?(\d+))?$/);
    if (phaseMatch) {
      const parsedNum = phaseMatch[1] ? parseInt(phaseMatch[1], 10) : 1;
      const isValidPhase = !isNaN(parsedNum) && parsedNum >= 1 && parsedNum <= LAB_PHASES.length;
      const phaseIndex = isValidPhase ? parsedNum - 1 : 0;
      return { type: ROUTE_TYPE.PHASE, phaseIndex: phaseIndex };
    }

    const sectionKey = SLUG_TO_SECTION[normalized];
    if (sectionKey) {
      return { type: ROUTE_TYPE.SECTION, sectionKey: sectionKey };
    }

    return { type: ROUTE_TYPE.HOME };
  }

  function closeTransientOverlaysForRouteChange() {
    if (state.galleryLightboxOpen) {
      closeGalleryLightbox();
    }

    if (state.room3dOpen) {
      closeRoom3dModal(URL_SYNC_MODE.NONE);
    }

    const drawer = document.getElementById('mobileNavDrawer');
    if (drawer && drawer.classList.contains('open')) {
      closeMobileNavDrawer();
    }
  }

  function applyRouteFromLocation(syncMode) {
    const route = parseRouteFromHash(window.location.hash);

    if (route.type === ROUTE_TYPE.SIMULATOR) {
      if (state.room3dOpen && state.room3dSourceKind === ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR) {
        state.room3dSimMode = route.simMode;
        sendSimulatorCommand(SIM_COMMAND.SET_MODE, { mode: route.simMode });
        updateSimulatorExternalLink(route.simMode);
        syncUrlToCurrentState(syncMode);
        return;
      }

      const drawer = document.getElementById('mobileNavDrawer');
      if (drawer && drawer.classList.contains('open')) {
        closeMobileNavDrawer();
      }

      if (state.galleryLightboxOpen) {
        closeGalleryLightbox();
      }

      openRoomSimulatorModal(route.simMode, syncMode);
      return;
    }

    if (route.type === ROUTE_TYPE.HOME) {
      closeTransientOverlaysForRouteChange();
      if (state.portalOpen) {
        closeCircularPortal(URL_SYNC_MODE.NONE);
      }
      updateDocumentTitle();
      return;
    }

    if (route.type === ROUTE_TYPE.PHASE) {
      closeTransientOverlaysForRouteChange();

      const isSamePhase = state.portalOpen &&
        state.activeSection === SECTION_KEY.LABORATORIO &&
        state.currentPhaseIndex === route.phaseIndex;

      if (isSamePhase) {
        syncUrlToCurrentState(syncMode);
        return;
      }

      if (state.portalOpen && state.activeSection === SECTION_KEY.LABORATORIO) {
        renderPortalLabPhase(route.phaseIndex, PHASE_TRANSITION.FADE, syncMode);
        return;
      }

      openCircularPortal(SECTION_KEY.LABORATORIO, route.phaseIndex, null, syncMode);
      return;
    }

    if (route.type === ROUTE_TYPE.SECTION) {
      closeTransientOverlaysForRouteChange();

      const isSameSection = state.portalOpen && state.activeSection === route.sectionKey;
      if (isSameSection) {
        syncUrlToCurrentState(syncMode);
        return;
      }

      openCircularPortal(route.sectionKey, null, null, syncMode);
    }
  }

  const HOME_READER_ELEMENT_ID = 'homeReaderArticle';
  const HOME_READER_VISIBILITY = Object.freeze({
    VISIBLE: 'visible',
    HIDDEN: 'hidden'
  });

  // Nasconde l'articolo riepilogativo della Home quando è aperta una pagina interna,
  // così la Modalità Lettura e gli screen reader leggono solo la sezione attiva
  function setHomeReaderArticleVisibility(mode) {
    const article = document.getElementById(HOME_READER_ELEMENT_ID);
    if (!article) return;

    if (mode === HOME_READER_VISIBILITY.HIDDEN) {
      article.hidden = true;
      article.setAttribute('aria-hidden', 'true');
      return;
    }

    article.hidden = false;
    article.removeAttribute('aria-hidden');
  }

  // -------------------------------------------------------------------------
  // GESTIONE DELLA PAGINA (ZOOM IN/OUT & NAVIGAZIONE AD ONDE)
  // -------------------------------------------------------------------------
  function openCircularPortal(sectionKey, phaseIndex, clickOrigin, urlSyncMode) {
    const effectiveSyncMode = urlSyncMode || URL_SYNC_MODE.PUSH;
    const wasPortalOpen = state.portalOpen;
    const prevSection = state.activeSection;

    if (wasPortalOpen) {
      closeTransientOverlaysForRouteChange();
    }

    // Segna subito il portale aperto per evitare il ripple introduttivo sullo sblocco audio
    state.portalOpen = true;
    state.activeSection = sectionKey;
    state.introRippleAudioPlayed = true;

    revealAllCirclesImmediately();
    ensureAudioUnlocked();
    silenceAllVoices(0.02);
    resetPortalScrollPosition();

    const isMob = isMobileViewport();
    const refW = isMob ? 600 : 1600;
    const refH = isMob ? 1700 : 950;

    // 1. Calcolo del centro del cerchio per la transizione di zoom
    let originX = isMob ? '47.50%' : '33.75%';
    let originY = isMob ? '22.94%' : '50%';
    let baseFreq = 220;

    if (clickOrigin && typeof clickOrigin.x === 'number' && typeof clickOrigin.y === 'number') {
      originX = ((clickOrigin.x / refW) * 100).toFixed(2) + '%';
      originY = ((clickOrigin.y / refH) * 100).toFixed(2) + '%';
      if (clickOrigin.id && activeStyle.audio.frequencies[clickOrigin.id]) {
        baseFreq = activeStyle.audio.frequencies[clickOrigin.id];
      }
    } else if (sectionKey === 'laboratorio') {
      originX = isMob ? '47.50%' : '33.75%';
      originY = isMob ? '22.94%' : '50%';
      baseFreq = 220;
    } else if (sectionKey === 'partnership' || sectionKey === 'credits' || sectionKey === 'pubblicazioni') {
      originX = isMob ? '52.50%' : '77.5%';
      originY = isMob ? '52.35%' : '30%';
      baseFreq = 293.7;
    } else if (sectionKey === 'timeline' || sectionKey === 'gallery') {
      originX = isMob ? '47.50%' : '77.5%';
      originY = isMob ? '78.82%' : '72.63%';
      baseFreq = 349.2;
    }

    const soundscapeContainer = document.getElementById('soundscapeContainer');
    if (soundscapeContainer) {
      soundscapeContainer.style.transformOrigin = originX + ' ' + originY;
      soundscapeContainer.classList.add('zoomed-in');
    }

    playZoomInChime(baseFreq);

    // 2. Popolamento dei contenuti nella pagina
    if (sectionKey === SECTION_KEY.LABORATORIO) {
      if (typeof phaseIndex === 'number') {
        state.currentPhaseIndex = phaseIndex;
      }
      const transitionMode = (wasPortalOpen && prevSection === SECTION_KEY.LABORATORIO)
        ? PHASE_TRANSITION.FADE
        : PHASE_TRANSITION.IMMEDIATE;
      renderPortalLabPhase(state.currentPhaseIndex, transitionMode, URL_SYNC_MODE.NONE);
    } else {
      if (sectionKey === SECTION_KEY.GALLERY) {
        state.currentGalleryTrioIndex = 0;
        state.galleryCategory = GALLERY_CATEGORY.ALL;
      }
      renderPortalSection(sectionKey);
    }

    // 3. Mostra la schermata pagina
    const portal = document.getElementById('circularPortal');
    if (portal) {
      portal.classList.add('visible');
      portal.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add(BODY_PORTAL_OPEN_CLASS);
    setHomeReaderArticleVisibility(HOME_READER_VISIBILITY.HIDDEN);

    updateHeaderActiveStates();
    syncUrlToCurrentState(effectiveSyncMode);
  }

  function closeCircularPortal(urlSyncMode) {
    if (!state.portalOpen) return;
    const effectiveSyncMode = urlSyncMode || URL_SYNC_MODE.PUSH;
    if (state.galleryLightboxOpen) {
      closeGalleryLightbox();
    }
    if (state.room3dOpen) {
      closeRoom3dModal(URL_SYNC_MODE.NONE);
    }
    stopEssDemoPlayback();
    stopSoundscapeExcerpt();
    stopShExplorerAnimation();
    stopLightboxVideo();
    silenceAllVoices(0.02);
    playReturnChime();
    galleryCirclesRegistry.length = 0;

    const portal = document.getElementById('circularPortal');
    const soundscapeContainer = document.getElementById('soundscapeContainer');
    const layout = document.getElementById('portalStandardLayout');
    const fullView = document.getElementById('portalFullView');

    if (layout) layout.classList.remove(PORTAL_MODE_CLASS.GALLERY);
    if (fullView) fullView.classList.remove(PORTAL_MODE_CLASS.GALLERY);
    document.body.classList.remove(BODY_PORTAL_OPEN_CLASS);

    if (portal) {
      portal.classList.remove('visible');
      portal.setAttribute('aria-hidden', 'true');
    }
    setHomeReaderArticleVisibility(HOME_READER_VISIBILITY.VISIBLE);

    if (soundscapeContainer) {
      soundscapeContainer.classList.remove('zoomed-in');
    }

    CIRCLES_REGISTRY.forEach(function (c) {
      if (circleDOM[c.id]) {
        circleDOM[c.id].hasRenderedRest = false;
      }
    });

    state.portalOpen = false;
    updateHeaderActiveStates();
    syncUrlToCurrentState(effectiveSyncMode);

    // Silenzia e azzera lo stato hover di tutti i cerchi della home per evitare sovrapposizioni
    CIRCLES_REGISTRY.forEach(function (c) {
      if (state.circles[c.id]) {
        state.circles[c.id].isHovered = false;
        state.circles[c.id].motionEnergy = 0;
      }
    });
    // Soppressione del suono al passaggio del mouse durante la veloce propagazione sonora
    state.suppressHoverAudioUntil = performance.now() + 1100;

    // Effetto di ri-orientamento acustico ad onde centripete/centrifughe verso l'esterno
    setTimeout(triggerIntroExpansionRipple, 300);
  }

  // Aggiorna etichetta e attributi accessibili del pulsante Successiva (Fase 5 porta alla Timeline)
  function syncPhaseNextButton(phaseIndex) {
    const btnNext = document.getElementById('btnPhaseNext');
    if (!btnNext) return;

    const isLastPhase = phaseIndex === LAB_PHASES.length - 1;
    const label = isLastPhase ? PHASE_NAV_LABEL.NEXT_TIMELINE : PHASE_NAV_LABEL.NEXT_PHASE;
    const ariaLabel = isLastPhase ? PHASE_NAV_LABEL.NEXT_TIMELINE_ARIA : PHASE_NAV_LABEL.NEXT_PHASE;

    btnNext.setAttribute('title', ariaLabel);
    btnNext.setAttribute('aria-label', ariaLabel);

    const waveLabel = btnNext.querySelector('.btn-wave-label');
    if (waveLabel) {
      waveLabel.textContent = label;
    }
  }

  // Avanza alla fase successiva del Laboratorio oppure apre la Timeline dopo la Fase 5
  function navigateToNextLabStep() {
    const isLastPhase = state.currentPhaseIndex >= LAB_PHASES.length - 1;
    if (isLastPhase) {
      openCircularPortal(SECTION_KEY.TIMELINE);
      return;
    }

    playPhaseStepSound();
    renderPortalLabPhase(state.currentPhaseIndex + 1);
  }

  // Risolve foto, alt, didascalia e ritaglio nel cerchio laterale (in Fase 1 segue la città sulla mappa)
  function getPhaseDisplayMedia(phaseData) {
    if (!phaseData) {
      return {
        image: '',
        alt: '',
        caption: '',
        position: IMAGE_POSITION.DEFAULT
      };
    }

    if (phaseData.hasCampaignMap) {
      const city = CAMPAIGN_CITIES.find(function (c) {
        return c.id === state.activeMapCityId;
      }) || CAMPAIGN_CITIES[0];

      if (city && city.circleImage) {
        return {
          image: city.circleImage,
          alt: city.circleAlt || city.name,
          caption: city.circleCaption || '',
          position: city.circlePosition || IMAGE_POSITION.DEFAULT
        };
      }
    }

    return {
      image: phaseData.image,
      alt: phaseData.title,
      caption: phaseData.imageCaption || '',
      position: phaseData.imagePosition || IMAGE_POSITION.DEFAULT
    };
  }

  let phaseCircleMediaTimer = null;

  // Aggiorna l'immagine circolare della fase con dissolvenza controllata o immediata
  function applyPhaseCircleMedia(media, fadeMode) {
    if (!media) return;

    const imgElem = document.getElementById('portalCircleImg');
    const capElem = document.getElementById('portalMediaCaption');
    if (!imgElem && !capElem) return;

    if (phaseCircleMediaTimer) {
      clearTimeout(phaseCircleMediaTimer);
      phaseCircleMediaTimer = null;
    }

    function commitMedia() {
      if (imgElem) {
        imgElem.src = media.image;
        imgElem.alt = media.alt;
        imgElem.style.objectPosition = media.position || IMAGE_POSITION.DEFAULT;
        imgElem.style.opacity = '1';
      }

      if (capElem) {
        capElem.textContent = media.caption || '';
        capElem.style.opacity = '1';
      }
    }

    if (fadeMode !== PHASE_TRANSITION.FADE) {
      commitMedia();
      return;
    }

    if (imgElem && imgElem.getAttribute('src') === media.image) {
      commitMedia();
      return;
    }

    if (imgElem) imgElem.style.opacity = '0.25';
    if (capElem) capElem.style.opacity = '0.25';

    phaseCircleMediaTimer = setTimeout(function () {
      phaseCircleMediaTimer = null;
      commitMedia();
    }, PHASE_CIRCLE_FADE_MS);
  }

  function renderPortalLabPhase(index, transitionMode, urlSyncMode) {
    if (index < 0) index = LAB_PHASES.length - 1;
    if (index >= LAB_PHASES.length) index = 0;

    const effectiveTransition = transitionMode || PHASE_TRANSITION.FADE;
    const effectiveSyncMode = urlSyncMode || URL_SYNC_MODE.PUSH;

    resetPortalScrollPosition();
    stopEssDemoPlayback();
    stopSoundscapeExcerpt();
    stopShExplorerAnimation();

    if (audioCtx && audioNodes['portal-media']) {
      audioNodes['portal-media'].currentGain = VOICE_ENVELOPE.SILENT_GAIN;
      audioNodes['portal-media'].gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, audioCtx.currentTime, VOICE_ENVELOPE.SILENCE_FADE_SEC);
    }
    mediaWaveState.isHovered = false;
    mediaWaveState.motionEnergy = 0;

    state.currentPhaseIndex = index;
    const phaseData = LAB_PHASES[index];

    const splitView = document.getElementById('portalSplitView');
    const fullView = document.getElementById('portalFullView');
    const layout = document.getElementById('portalStandardLayout');

    if (layout) layout.classList.remove(PORTAL_MODE_CLASS.GALLERY);
    if (fullView) fullView.classList.remove(PORTAL_MODE_CLASS.GALLERY);
    if (splitView) splitView.style.display = 'flex';
    if (fullView) fullView.style.display = 'none';

    const catElem = document.getElementById('portalCategory');
    const titleElem = document.getElementById('portalTitle');
    const bodyElem = document.getElementById('portalBodyText');
    const imgElem = document.getElementById('portalCircleImg');
    const capElem = document.getElementById('portalMediaCaption');

    function applyPhaseContent() {
      if (catElem) catElem.textContent = `Fase ${phaseData.num} di ${LAB_PHASES.length}`;
      if (titleElem) {
        titleElem.textContent = phaseData.title;
        titleElem.style.opacity = '1';
      }

      // Costruisce un paragrafo di fase supportando collegamenti inline verso i media della lightbox
      function appendPhaseBodyParagraph(container, entry) {
        const p = document.createElement('p');

        if (typeof entry === 'string') {
          p.textContent = entry;
          container.appendChild(p);
          return;
        }

        if (!entry || !Array.isArray(entry.parts)) return;

        entry.parts.forEach(function (part) {
          if (typeof part === 'string') {
            p.appendChild(document.createTextNode(part));
            return;
          }

          if (part && part.italic) {
            const em = document.createElement('em');
            em.textContent = part.italic;
            p.appendChild(em);
            return;
          }

          if (!part || !part.label || typeof part.mediaIndex !== 'number') return;

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = INLINE_MEDIA_BTN_CLASS;
          btn.textContent = `${part.label} ↗`;
          btn.addEventListener('click', function () {
            ensureAudioUnlocked();
            openPhaseMediaLightbox(part.mediaIndex);
          });
          p.appendChild(btn);
        });

        container.appendChild(p);
      }

      if (bodyElem) {
        bodyElem.innerHTML = '';
        phaseData.body.forEach(function (entry) {
          appendPhaseBodyParagraph(bodyElem, entry);
        });
        bodyElem.style.opacity = '1';
      }

      applyPhaseCircleMedia(getPhaseDisplayMedia(phaseData), PHASE_TRANSITION.IMMEDIATE);

      syncEssWidgetVisibility(phaseData);
      syncPhaseSoundscapeCard(phaseData);
      syncShExplorerVisibility(phaseData);
      syncPhaseCampaignMap(phaseData);
      syncPhaseSpecsCard(phaseData);
      syncPhaseMediaStrip(phaseData);
      syncPhaseNextButton(index);

      const btnRoom3D = document.getElementById('btnPhaseRoom3D');
      if (btnRoom3D) {
        const hasRoom3d = Boolean(phaseData.simulatorMode || phaseData.model3dUrl);
        btnRoom3D.style.display = hasRoom3d ? 'inline-flex' : 'none';
      }

      const btnMakingOf = document.getElementById('btnPhaseMakingOf');
      const btnMakingOfLbl = document.getElementById('btnPhaseMakingOfLabel');
      const phaseMediaCount = Array.isArray(phaseData.mediaGallery) ? phaseData.mediaGallery.length : 0;
      const actionLabel = phaseData.mediaActionLabel || 'Foto & Video';
      if (btnMakingOf) {
        btnMakingOf.style.display = phaseMediaCount > 0 ? 'inline-flex' : 'none';
      }
      if (btnMakingOfLbl && phaseMediaCount > 0) {
        btnMakingOfLbl.textContent = `${actionLabel} (${phaseMediaCount})`;
      }
    }

    const shouldFade = effectiveTransition === PHASE_TRANSITION.FADE &&
      state.portalOpen &&
      titleElem &&
      titleElem.textContent;

    if (shouldFade) {
      if (titleElem) titleElem.style.opacity = '0.35';
      if (bodyElem) bodyElem.style.opacity = '0.35';
      if (imgElem) imgElem.style.opacity = '0.35';
      if (capElem) capElem.style.opacity = '0.35';

      setTimeout(applyPhaseContent, 60);
    } else {
      applyPhaseContent();
    }

    // Aggiorna i cerchi concentrici nell'SVG per la fase attiva
    CIRCLES_REGISTRY.forEach(function (c) {
      if (!c.isPhase) return;
      const dom = circleDOM[c.id];
      if (!dom) return;

      if (c.phaseIndex === index) {
        dom.pathVis.classList.add('active');
      } else {
        dom.pathVis.classList.remove('active');
      }
    });

    if (state.portalOpen && state.activeSection === SECTION_KEY.LABORATORIO) {
      syncUrlToCurrentState(effectiveSyncMode);
    }
  }

  // Costruisce la mappa vettoriale Emilia-Romagna con le 5 città rilevate
  function buildCampaignMapSvg() {
    const svg = document.getElementById('phaseCampaignSvg');
    if (!svg || svg.children.length > 0) return;

    const svgNs = EMILIA_ROMAGNA_MAP_GEOM.SVG_NS;

    const regionPath = document.createElementNS(svgNs, 'path');
    regionPath.setAttribute('class', 'map-region-shape');
    regionPath.setAttribute('d', EMILIA_ROMAGNA_MAP_GEOM.REGION_PATH);
    svg.appendChild(regionPath);

    const viaEmilia = document.createElementNS(svgNs, 'path');
    viaEmilia.setAttribute('class', 'map-via-emilia');
    viaEmilia.setAttribute('d', EMILIA_ROMAGNA_MAP_GEOM.VIA_EMILIA_PATH);
    svg.appendChild(viaEmilia);

    const refDot = document.createElementNS(svgNs, 'circle');
    refDot.setAttribute('class', 'map-ref-dot');
    refDot.setAttribute('cx', String(EMILIA_ROMAGNA_MAP_GEOM.REF_CITY_X));
    refDot.setAttribute('cy', String(EMILIA_ROMAGNA_MAP_GEOM.REF_CITY_Y));
    refDot.setAttribute('r', '2.4');
    svg.appendChild(refDot);

    const refLbl = document.createElementNS(svgNs, 'text');
    refLbl.setAttribute('class', 'map-ref-label');
    refLbl.setAttribute('x', String(EMILIA_ROMAGNA_MAP_GEOM.REF_CITY_X));
    refLbl.setAttribute('y', String(EMILIA_ROMAGNA_MAP_GEOM.REF_CITY_Y - 8));
    refLbl.setAttribute('text-anchor', 'middle');
    refLbl.textContent = EMILIA_ROMAGNA_MAP_GEOM.REF_CITY_LABEL;
    svg.appendChild(refLbl);

    CAMPAIGN_CITIES.forEach(function (city) {
      const group = document.createElementNS(svgNs, 'g');
      group.setAttribute('class', 'map-city-pin');
      group.setAttribute('data-city-id', city.id);
      group.setAttribute('role', 'button');
      group.setAttribute('tabindex', '0');
      group.setAttribute('aria-label', `${city.name}: ${city.scenesCount}`);

      const hitCircle = document.createElementNS(svgNs, 'circle');
      hitCircle.setAttribute('class', 'map-city-hit');
      hitCircle.setAttribute('cx', String(city.x));
      hitCircle.setAttribute('cy', String(city.y));
      hitCircle.setAttribute('r', '16');

      const ring = document.createElementNS(svgNs, 'circle');
      ring.setAttribute('class', 'map-city-ring');
      ring.setAttribute('cx', String(city.x));
      ring.setAttribute('cy', String(city.y));
      ring.setAttribute('r', '7.5');

      const dot = document.createElementNS(svgNs, 'circle');
      dot.setAttribute('class', 'map-city-dot');
      dot.setAttribute('cx', String(city.x));
      dot.setAttribute('cy', String(city.y));
      dot.setAttribute('r', '3.8');

      const label = document.createElementNS(svgNs, 'text');
      label.setAttribute('class', 'map-city-label');
      label.setAttribute('x', String(city.x + city.dx));
      label.setAttribute('y', String(city.y + city.dy));
      label.setAttribute('text-anchor', city.anchor);
      label.textContent = city.name;

      group.appendChild(hitCircle);
      group.appendChild(ring);
      group.appendChild(dot);
      group.appendChild(label);

      group.addEventListener('click', function () {
        ensureAudioUnlocked();
        playPhaseStepSound();
        selectCampaignCity(city.id);
      });

      bindButtonKeyActivation(group, function () {
        ensureAudioUnlocked();
        playPhaseStepSound();
        selectCampaignCity(city.id);
      });

      svg.appendChild(group);
    });
  }

  function selectCampaignCity(cityId) {
    const city = CAMPAIGN_CITIES.find(function (c) {
      return c.id === cityId;
    }) || CAMPAIGN_CITIES[0];
    if (!city) return;

    state.activeMapCityId = city.id;

    const pins = document.querySelectorAll('#phaseCampaignSvg .map-city-pin');
    pins.forEach(function (pin) {
      const isSelected = pin.getAttribute('data-city-id') === city.id;
      pin.classList.toggle('active', isSelected);
      pin.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    const titleEl = document.getElementById('phaseMapCityTitle');
    const badgeEl = document.getElementById('phaseMapCityBadge');
    const scenesEl = document.getElementById('phaseMapCityScenes');
    const openBtn = document.getElementById('btnPhaseMapOpenMedia');

    if (titleEl) titleEl.textContent = city.name;
    if (badgeEl) badgeEl.textContent = city.scenesCount;
    if (scenesEl) scenesEl.textContent = city.scenes;
    if (openBtn) openBtn.textContent = city.openLabel;

    if (state.activeSection === SECTION_KEY.LABORATORIO) {
      const activePhase = LAB_PHASES[state.currentPhaseIndex];
      if (activePhase && activePhase.hasCampaignMap) {
        applyPhaseCircleMedia(getPhaseDisplayMedia(activePhase), PHASE_TRANSITION.FADE);
      }
    }
  }

  // Mostra o nasconde la mappa interattiva della campagna nella Fase 1
  function syncPhaseCampaignMap(phaseData) {
    const mapCard = document.getElementById('phaseMapCard');
    const bodyElem = document.getElementById('portalBodyText');
    const showMap = Boolean(phaseData && phaseData.hasCampaignMap);

    if (bodyElem) {
      bodyElem.classList.toggle('has-phase-map', showMap);
    }

    if (!mapCard) return;
    mapCard.style.display = showMap ? 'flex' : 'none';
    if (!showMap) return;

    buildCampaignMapSvg();
    selectCampaignCity(state.activeMapCityId);
  }

  // Aggiorna la striscia multimediale (mappe, foto e video) nella fase attiva
  function syncPhaseMediaStrip(phaseData) {
    const strip = document.getElementById('phaseMediaStrip');
    const grid = document.getElementById('phaseMediaStripGrid');
    const tagEl = document.getElementById('phaseMediaStripTag');
    const countEl = document.getElementById('phaseMediaStripCount');
    const bodyElem = document.getElementById('portalBodyText');

    const allItems = phaseData && Array.isArray(phaseData.mediaGallery) ? phaseData.mediaGallery : [];
    const hasMedia = allItems.length > 0;

    if (bodyElem) {
      bodyElem.classList.toggle('has-phase-media', hasMedia);
    }

    if (!strip || !grid) return;

    grid.innerHTML = '';
    strip.style.display = hasMedia ? 'flex' : 'none';

    if (!hasMedia) return;

    if (tagEl) {
      tagEl.textContent = phaseData.mediaStripTag || 'Galleria della Fase';
    }

    const videoCount = allItems.filter(function (entry) {
      return entry.mediaType === MEDIA_TYPE.VIDEO;
    }).length;
    const mapCount = allItems.filter(function (entry) {
      return entry.badge === MEDIA_BADGE.MAP;
    }).length;
    const photoCount = Math.max(0, allItems.length - videoCount - mapCount);

    if (countEl) {
      const parts = [];
      if (photoCount > 0) parts.push(`${photoCount} foto`);
      if (mapCount > 0) parts.push(`${mapCount} mappe`);
      if (videoCount > 0) parts.push(`${videoCount} video`);
      countEl.textContent = parts.join(' · ');
    }

    const featuredItems = allItems.filter(function (entry) {
      return entry.featured;
    });
    const tiles = featuredItems.length > 0 ? featuredItems : allItems.slice(0, 6);

    tiles.forEach(function (entry) {
      const fullIndex = allItems.indexOf(entry);
      const tileBtn = document.createElement('button');
      tileBtn.type = 'button';
      tileBtn.className = 'phase-media-tile';
      tileBtn.setAttribute('aria-label', `${entry.title}`);
      tileBtn.setAttribute('title', entry.title);

      const thumb = document.createElement('img');
      thumb.className = 'phase-media-tile-img';
      thumb.src = entry.image;
      thumb.alt = entry.title;
      thumb.loading = 'lazy';
      tileBtn.appendChild(thumb);

      if (entry.mediaType === MEDIA_TYPE.VIDEO) {
        const playBadge = document.createElement('span');
        playBadge.className = 'media-play-badge';
        playBadge.textContent = '▶ Video';
        tileBtn.appendChild(playBadge);
      } else if (entry.badge === MEDIA_BADGE.MAP) {
        const mapBadge = document.createElement('span');
        mapBadge.className = 'media-map-badge';
        mapBadge.textContent = 'Mappa';
        tileBtn.appendChild(mapBadge);
      }

      const labelEl = document.createElement('span');
      labelEl.className = 'phase-media-tile-label';
      labelEl.textContent = entry.shortLabel || entry.title;
      tileBtn.appendChild(labelEl);

      tileBtn.addEventListener('click', function () {
        ensureAudioUnlocked();
        openPhaseMediaLightbox(fullIndex);
      });

      grid.appendChild(tileBtn);
    });
  }

  // Filtra gli elementi della Gallery per categoria o tipologia video
  function getFilteredGalleryItems(items, category) {
    if (!Array.isArray(items)) return [];
    if (category === GALLERY_CATEGORY.ALL) return items;

    if (category === GALLERY_CATEGORY.VIDEOS) {
      return items.filter(function (entry) {
        return entry.mediaType === MEDIA_TYPE.VIDEO;
      });
    }

    return items.filter(function (entry) {
      return entry.category === category;
    });
  }

  const PHASE_SPECS_LINK = Object.freeze({
    ID: 'phaseSpecsLinksWrap',
    WRAP_CLASS: 'phase-specs-links',
    CLASS_NAME: 'phase-specs-link',
    TARGET: '_blank',
    REL: 'noopener noreferrer'
  });

  // Aggiorna la scheda delle specifiche tecniche creando i link solo quando presenti
  function syncPhaseSpecsCard(phaseData) {
    const card = document.getElementById('phaseSpecsCard');
    const grid = document.getElementById('phaseSpecsGrid');
    const existingLinksWrap = document.getElementById(PHASE_SPECS_LINK.ID);
    const bodyElem = document.getElementById('portalBodyText');

    if (existingLinksWrap) {
      existingLinksWrap.remove();
    }

    const hasSpecs = Boolean(phaseData && Array.isArray(phaseData.specs) && phaseData.specs.length > 0);

    if (bodyElem) {
      bodyElem.classList.toggle('has-phase-specs', hasSpecs);
    }

    if (!card || !grid) return;

    grid.innerHTML = '';
    card.style.display = hasSpecs ? 'flex' : 'none';

    if (!hasSpecs) return;

    phaseData.specs.forEach(function (spec) {
      const item = document.createElement('div');
      item.className = 'phase-spec-item';

      const labelEl = document.createElement('span');
      labelEl.className = 'phase-spec-label';
      labelEl.textContent = spec.label;

      const valueEl = document.createElement('span');
      valueEl.className = 'phase-spec-value';
      valueEl.textContent = spec.value;

      item.appendChild(labelEl);
      item.appendChild(valueEl);
      grid.appendChild(item);
    });

    const resolvedLinks = Array.isArray(phaseData.specsLinks) && phaseData.specsLinks.length > 0
      ? phaseData.specsLinks
      : (phaseData.specsLinkUrl ? [{ url: phaseData.specsLinkUrl, label: phaseData.specsLinkLabel || phaseData.specsLinkUrl }] : []);

    if (resolvedLinks.length === 0) return;

    const linksWrap = document.createElement('div');
    linksWrap.id = PHASE_SPECS_LINK.ID;
    linksWrap.className = PHASE_SPECS_LINK.WRAP_CLASS;

    resolvedLinks.forEach(function (entry) {
      if (!entry || !entry.url) return;

      const link = document.createElement('a');
      link.className = PHASE_SPECS_LINK.CLASS_NAME;
      link.href = entry.url;
      link.target = PHASE_SPECS_LINK.TARGET;
      link.rel = PHASE_SPECS_LINK.REL;
      link.textContent = entry.label || entry.url;
      linksWrap.appendChild(link);
    });

    card.appendChild(linksWrap);
  }

  function renderPortalSection(sectionKey) {
    resetPortalScrollPosition();
    stopEssDemoPlayback();
    stopSoundscapeExcerpt();

    const soundscapeCard = document.getElementById('phaseSoundscapeCard');
    if (soundscapeCard) soundscapeCard.style.display = 'none';

    const essWidget = document.getElementById('essDemoWidget');
    if (essWidget) essWidget.style.display = 'none';

    const shWidget = document.getElementById('shExplorerWidget');
    if (shWidget) shWidget.style.display = 'none';
    stopShExplorerAnimation();

    const specsCard = document.getElementById('phaseSpecsCard');
    if (specsCard) specsCard.style.display = 'none';

    const mediaStrip = document.getElementById('phaseMediaStrip');
    if (mediaStrip) mediaStrip.style.display = 'none';

    const mapCard = document.getElementById('phaseMapCard');
    if (mapCard) mapCard.style.display = 'none';

    if (audioCtx && audioNodes['portal-media']) {
      audioNodes['portal-media'].currentGain = VOICE_ENVELOPE.SILENT_GAIN;
      audioNodes['portal-media'].gain.gain.setTargetAtTime(VOICE_ENVELOPE.SILENT_GAIN, audioCtx.currentTime, VOICE_ENVELOPE.SILENCE_FADE_SEC);
    }
    mediaWaveState.isHovered = false;
    mediaWaveState.motionEnergy = 0;

    const data = DRAWER_DATA[sectionKey];
    if (!data) return;

    const splitView = document.getElementById('portalSplitView');
    const fullView = document.getElementById('portalFullView');
    if (splitView) splitView.style.display = 'none';
    if (fullView) fullView.style.display = 'block';

    const titleElem = document.getElementById('portalFullTitle');
    const bodyElem = document.getElementById('portalFullBody');

    if (titleElem) titleElem.textContent = data.title;

    if (!bodyElem) return;
    bodyElem.innerHTML = '';

    galleryCirclesRegistry.length = 0; // reset
    const layout = document.getElementById('portalStandardLayout');
    if (layout) layout.classList.remove(PORTAL_MODE_CLASS.GALLERY);
    if (fullView) fullView.classList.remove(PORTAL_MODE_CLASS.GALLERY);

    // Partiziona gli elementi: 1 foto per pagina su mobile, 6 elementi (3x2) su desktop
    function getGalleryTrios(items) {
      if (isMobileViewport()) {
        return items.map(function (item) {
          return [item];
        });
      }

      const pages = [];
      for (let i = 0; i < items.length; i += GALLERY_DESKTOP_PAGE_SIZE) {
        pages.push(items.slice(i, i + GALLERY_DESKTOP_PAGE_SIZE));
      }

      return pages;
    }

    // Render del Trio attivo con barra filtri multimediale
    function renderGalleryTrioStage() {
      bodyElem.innerHTML = '';
      galleryCirclesRegistry.length = 0;

      const filterBar = document.createElement('div');
      filterBar.className = 'gallery-filter-bar';
      filterBar.setAttribute('role', 'group');
      filterBar.setAttribute('aria-label', 'Filtra contenuti gallery');

      GALLERY_CATEGORY_FILTERS.forEach(function (flt) {
        const count = getFilteredGalleryItems(data.items, flt.id).length;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gallery-filter-btn';
        btn.setAttribute('data-gallery-filter', flt.id);
        const isActive = state.galleryCategory === flt.id;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        btn.textContent = `${flt.label} (${count})`;

        btn.addEventListener('click', function () {
          ensureAudioUnlocked();
          if (state.galleryCategory === flt.id) return;
          state.galleryCategory = flt.id;
          state.currentGalleryTrioIndex = 0;
          playPhaseStepSound();
          renderGalleryTrioStage();
        });

        filterBar.appendChild(btn);
      });

      bodyElem.appendChild(filterBar);

      const filteredItems = getFilteredGalleryItems(data.items, state.galleryCategory);
      const trios = getGalleryTrios(filteredItems);
      if (trios.length === 0) return;

      if (state.currentGalleryTrioIndex < 0) state.currentGalleryTrioIndex = trios.length - 1;
      if (state.currentGalleryTrioIndex >= trios.length) state.currentGalleryTrioIndex = 0;

      const currentTrio = trios[state.currentGalleryTrioIndex];

      // Stage della Gallery (griglia 3 colonne su desktop, 1 card su mobile)
      const stage = document.createElement('div');
      stage.className = 'gallery-trio-stage';

      currentTrio.forEach(function (item) {
        const filteredIdx = filteredItems.indexOf(item);
        const card = document.createElement('div');
        card.className = 'gallery-trio-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        const actionLabel = item.mediaType === MEDIA_TYPE.VIDEO ? 'Riproduci video: ' : 'Ingrandisci foto: ';
        card.setAttribute('aria-label', actionLabel + item.title);
        card.setAttribute('title', actionLabel + item.title);

        card.addEventListener('click', function () {
          ensureAudioUnlocked();
          openGalleryLightbox(filteredIdx);
        });

        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            ensureAudioUnlocked();
            openGalleryLightbox(filteredIdx);
          }
        });

        const mediaWrap = document.createElement('div');
        mediaWrap.className = 'gallery-trio-media-wrap';

        const mask = document.createElement('div');
        mask.className = 'gallery-trio-img-mask';

        const img = document.createElement('img');
        img.className = 'gallery-trio-img';
        if (item.imageFit === IMAGE_FIT.CONTAIN) {
          img.classList.add('gallery-trio-img--contain');
        }
        const frame = item.imageFrame;
        img.style.objectPosition = (frame && frame.position) || item.imagePosition || IMAGE_POSITION.DEFAULT;
        // Proprietà individuali scale/translate: si compongono con lo zoom hover (transform)
        if (frame && frame.scale) {
          img.style.scale = frame.scale;
        }
        if (frame && frame.translate) {
          img.style.translate = frame.translate;
        }
        img.src = item.image;
        img.alt = item.title;
        img.loading = 'lazy';
        mask.appendChild(img);

        if (item.mediaType === MEDIA_TYPE.VIDEO) {
          const badge = document.createElement('span');
          badge.className = 'gallery-video-badge';
          badge.textContent = '▶ Video';
          mask.appendChild(badge);
        }

        mediaWrap.appendChild(mask);

        // SVG cerchio d'onda proporzionato 215x215 con filamenti armonici identico alla Home
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'gallery-circle-wave-svg');
        svg.setAttribute('viewBox', '0 0 215 215');

        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const strandA = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        strandA.setAttribute('class', 'wave-harmonic-strand strand-inner');
        const strandB = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        strandB.setAttribute('class', 'wave-harmonic-strand strand-outer');
        const pathVis = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        pathVis.setAttribute('class', 'wave-single-circle');
        const hitProxy = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        hitProxy.setAttribute('class', 'circle-hit-proxy');

        g.appendChild(strandA);
        g.appendChild(strandB);
        g.appendChild(pathVis);
        g.appendChild(hitProxy);
        svg.appendChild(g);
        mediaWrap.appendChild(svg);

        const circleEntry = {
          cx: 107.5,
          cy: 107.5,
          radius: 98,
          pathVis: pathVis,
          strandA: strandA,
          strandB: strandB,
          hitProxy: hitProxy,
          isHovered: false,
          motionEnergy: 0,
          hasRenderedRest: false
        };

        hitProxy.addEventListener('pointerenter', function () {
          ensureAudioUnlocked();
          circleEntry.isHovered = true;
          circleEntry.motionEnergy = 1.0;
        });
        hitProxy.addEventListener('pointermove', function () {
          circleEntry.motionEnergy = Math.min(1.0, circleEntry.motionEnergy + 0.15);
        });
        hitProxy.addEventListener('pointerleave', function () {
          circleEntry.isHovered = false;
        });

        hitProxy.addEventListener('click', function (e) {
          e.stopPropagation();
          ensureAudioUnlocked();
          openGalleryLightbox(filteredIdx);
        });

        galleryCirclesRegistry.push(circleEntry);

        const title = document.createElement('h3');
        title.className = 'gallery-trio-title';
        title.textContent = item.title;

        const cap = document.createElement('p');
        cap.className = 'gallery-trio-caption';
        cap.textContent = item.caption;

        card.appendChild(mediaWrap);
        card.appendChild(title);
        card.appendChild(cap);
        stage.appendChild(card);
      });

      bodyElem.appendChild(stage);

      // Navigazione: Indietro / Avanti (senza box, con ondina circolare animata)
      const navDiv = document.createElement('div');
      navDiv.className = 'gallery-trio-nav';

      const btnPrev = document.createElement('button');
      btnPrev.type = 'button';
      btnPrev.className = 'btn-phase-wave btn-nav-prev';
      btnPrev.title = 'Indietro';
      btnPrev.setAttribute('aria-label', 'Indietro');
      btnPrev.innerHTML = `
        <svg class="nav-arrow-chevron-svg arrow-left" viewBox="0 0 16 16" aria-hidden="true">
          <polyline points="10,3 5,8 10,13" />
        </svg>
        <span class="btn-wave-label">Indietro</span>
      `;
      btnPrev.addEventListener('click', function () {
        ensureAudioUnlocked();
        playPhaseStepSound();
        state.currentGalleryTrioIndex--;
        resetPortalScrollPosition();
        renderGalleryTrioStage();
      });

      const counter = document.createElement('span');
      counter.className = 'gallery-trio-counter';
      const counterPrefix = isMobileViewport() ? 'Foto' : 'Pagina';
      counter.textContent = `${counterPrefix} ${state.currentGalleryTrioIndex + 1} di ${trios.length}`;

      const btnNext = document.createElement('button');
      btnNext.type = 'button';
      btnNext.className = 'btn-phase-wave btn-nav-next';
      btnNext.title = 'Avanti';
      btnNext.setAttribute('aria-label', 'Avanti');
      btnNext.innerHTML = `
        <span class="btn-wave-label">Avanti</span>
        <svg class="nav-arrow-chevron-svg arrow-right" viewBox="0 0 16 16" aria-hidden="true">
          <polyline points="6,3 11,8 6,13" />
        </svg>
      `;
      btnNext.addEventListener('click', function () {
        ensureAudioUnlocked();
        playPhaseStepSound();
        state.currentGalleryTrioIndex++;
        resetPortalScrollPosition();
        renderGalleryTrioStage();
      });

      navDiv.appendChild(btnPrev);
      navDiv.appendChild(counter);
      navDiv.appendChild(btnNext);
      bodyElem.appendChild(navDiv);
    }

    // Gallery Generale: impaginazione a griglia con filtri e allineamento fisso in alto
    if (data.isGallery && Array.isArray(data.items)) {
      if (layout) layout.classList.add(PORTAL_MODE_CLASS.GALLERY);
      if (fullView) fullView.classList.add(PORTAL_MODE_CLASS.GALLERY);
      renderGalleryTrioStage();
    } else {
      if (layout) layout.classList.remove(PORTAL_MODE_CLASS.GALLERY);
      if (fullView) fullView.classList.remove(PORTAL_MODE_CLASS.GALLERY);
      // Loghi Partner: inseriti nei cerchi d'onda come tutte le immagini, con sfondo bianco protettivo e dimensioni generose
      if (data.logos && Array.isArray(data.logos)) {
        const partnerGrid = document.createElement('div');
        partnerGrid.className = 'partner-circular-grid';

        data.logos.forEach(function (logo) {
          const isExternalCard = Boolean(logo.url);
          const card = document.createElement(isExternalCard ? 'a' : 'div');
          card.className = 'partner-circular-card';

          if (isExternalCard) {
            card.href = logo.url;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            card.setAttribute('aria-label', `${logo.name} (sito esterno)`);
          }

          const mediaWrap = document.createElement('div');
          mediaWrap.className = 'partner-circle-media-wrap';

          const mask = document.createElement('div');
          mask.className = 'partner-circle-img-mask';

          const img = document.createElement('img');
          img.className = 'partner-logo-circle-img';
          img.src = logo.image;
          img.alt = logo.name;
          img.loading = 'lazy';
          mask.appendChild(img);
          mediaWrap.appendChild(mask);

          // SVG cerchio d'onda con filamenti armonici identico alla Home
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('class', 'gallery-circle-wave-svg');
          svg.setAttribute('viewBox', '0 0 220 220');

          const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          const strandA = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          strandA.setAttribute('class', 'wave-harmonic-strand strand-inner');
          const strandB = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          strandB.setAttribute('class', 'wave-harmonic-strand strand-outer');
          const pathVis = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          pathVis.setAttribute('class', 'wave-single-circle');
          const hitProxy = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          hitProxy.setAttribute('class', 'circle-hit-proxy');

          g.appendChild(strandA);
          g.appendChild(strandB);
          g.appendChild(pathVis);
          g.appendChild(hitProxy);
          svg.appendChild(g);
          mediaWrap.appendChild(svg);

          const circleEntry = {
            cx: 110,
            cy: 110,
            radius: 100,
            pathVis: pathVis,
            strandA: strandA,
            strandB: strandB,
            hitProxy: hitProxy,
            isHovered: false,
            motionEnergy: 0,
            hasRenderedRest: false
          };

          hitProxy.addEventListener('pointerenter', function () {
            ensureAudioUnlocked();
            circleEntry.isHovered = true;
            circleEntry.motionEnergy = 1.0;
          });
          hitProxy.addEventListener('pointermove', function () {
            circleEntry.motionEnergy = Math.min(1.0, circleEntry.motionEnergy + 0.15);
          });
          hitProxy.addEventListener('pointerleave', function () {
            circleEntry.isHovered = false;
          });

          galleryCirclesRegistry.push(circleEntry);

          const caption = document.createElement('span');
          caption.className = 'partner-circular-name';
          caption.appendChild(document.createTextNode(logo.name));

          if (isExternalCard) {
            const arrowSpan = document.createElement('span');
            arrowSpan.className = 'partner-link-arrow';
            arrowSpan.setAttribute('aria-hidden', 'true');
            arrowSpan.textContent = ' ↗';
            caption.appendChild(arrowSpan);
          }

          card.appendChild(mediaWrap);
          card.appendChild(caption);
          partnerGrid.appendChild(card);
        });

        bodyElem.appendChild(partnerGrid);
      }

      function createExternalAnchor(className, href, text) {
        const link = document.createElement('a');
        link.className = className;
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = text;
        return link;
      }

      function appendSectionParagraph(container, entry) {
        const p = document.createElement('p');

        if (typeof entry === 'string') {
          p.textContent = entry;
          container.appendChild(p);
          return;
        }

        if (entry && Array.isArray(entry.parts)) {
          entry.parts.forEach(function (part) {
            if (typeof part === 'string') {
              p.appendChild(document.createTextNode(part));
              return;
            }

            if (part && part.label && part.url) {
              p.appendChild(createExternalAnchor('portal-inline-link', part.url, `${part.label} ↗`));
            }
          });
          container.appendChild(p);
          return;
        }

        if (!entry || !entry.text) return;

        p.appendChild(document.createTextNode(entry.text));

        if (entry.doi) {
          p.appendChild(document.createTextNode(' '));
          p.appendChild(createExternalAnchor('portal-doi-link', entry.doi, 'DOI ↗'));
        }

        container.appendChild(p);
      }

      function createTimelineBadgeStrip(badges) {
        if (!Array.isArray(badges) || badges.length === 0) return null;

        const strip = document.createElement('div');
        strip.className = TIMELINE_CLASS.META_STRIP;

        badges.forEach(function (label) {
          const badge = document.createElement('span');
          badge.className = TIMELINE_CLASS.META_BADGE;
          badge.textContent = label;
          strip.appendChild(badge);
        });

        return strip;
      }

      function createTimelineItemElement(item) {
        const li = document.createElement('li');
        li.className = TIMELINE_CLASS.ITEM;
        if (item.tone) {
          li.dataset.tone = item.tone;
        }

        // Indicatore circolare ancorato all'asse verticale della timeline
        const node = document.createElement('span');
        node.className = TIMELINE_CLASS.NODE;
        node.setAttribute('aria-hidden', 'true');
        li.appendChild(node);

        const card = document.createElement('article');
        card.className = TIMELINE_CLASS.CARD;

        const headerRow = document.createElement('div');
        headerRow.className = TIMELINE_CLASS.HEADER;

        const periodSpan = document.createElement('span');
        periodSpan.className = TIMELINE_CLASS.PERIOD;
        periodSpan.textContent = item.period;
        headerRow.appendChild(periodSpan);

        if (item.tag) {
          const tagSpan = document.createElement('span');
          tagSpan.className = TIMELINE_CLASS.TAG;
          tagSpan.textContent = item.tag;
          headerRow.appendChild(tagSpan);
        }

        const heading = document.createElement('h3');
        heading.className = TIMELINE_CLASS.TITLE;
        heading.textContent = item.heading;

        const summary = document.createElement('p');
        summary.className = TIMELINE_CLASS.SUMMARY;
        summary.textContent = item.summary;

        card.appendChild(headerRow);
        card.appendChild(heading);
        card.appendChild(summary);

        if (Array.isArray(item.highlights) && item.highlights.length > 0) {
          const list = document.createElement('ul');
          list.className = TIMELINE_CLASS.HIGHLIGHTS;

          item.highlights.forEach(function (highlightText) {
            const bullet = document.createElement('li');
            bullet.textContent = highlightText;
            list.appendChild(bullet);
          });

          card.appendChild(list);
        }

        li.appendChild(card);
        return li;
      }

      // Renderizza i metadati ufficiali del bando e la sequenza cronologica verticale
      function renderTimelineView(container, timelineData) {
        const badgeStrip = createTimelineBadgeStrip(timelineData.metaBadges);
        if (badgeStrip) {
          container.appendChild(badgeStrip);
        }

        const track = document.createElement('ol');
        track.className = TIMELINE_CLASS.TRACK;

        timelineData.timelineItems.forEach(function (item) {
          track.appendChild(createTimelineItemElement(item));
        });

        container.appendChild(track);

        if (!timelineData.timelineNote) return;

        const note = document.createElement('p');
        note.className = TIMELINE_CLASS.NOTE;
        note.textContent = timelineData.timelineNote;
        container.appendChild(note);
      }

      if (Array.isArray(data.timelineItems)) {
        renderTimelineView(bodyElem, data);
      }

      if (Array.isArray(data.sections)) {
        data.sections.forEach(function (sec) {
          const block = document.createElement('div');
          block.className = 'portal-section-block';

          const h3 = document.createElement('h3');
          h3.className = 'portal-block-title';
          h3.textContent = sec.heading;

          const divText = document.createElement('div');
          divText.className = 'portal-block-text';
          if (Array.isArray(sec.text)) {
            sec.text.forEach(function (t) {
              appendSectionParagraph(divText, t);
            });
          } else {
            appendSectionParagraph(divText, sec.text);
          }

          block.appendChild(h3);
          block.appendChild(divText);
          bodyElem.appendChild(block);
        });
      }
    }
  }

  function updateHeaderActiveStates() {
    const simOpen = state.room3dOpen && state.room3dSourceKind === ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR;
    const simBtn = document.getElementById('navBtnSimulatore');
    if (simBtn) simBtn.classList.toggle('active', simOpen);

    const labBtn = document.getElementById('navBtnLab');
    const isLabActive = !simOpen && state.portalOpen && state.activeSection === 'laboratorio';
    if (labBtn) labBtn.classList.toggle('active', isLabActive);

    const navMap = {
      timeline: document.getElementById('navBtnTimeline'),
      pubblicazioni: document.getElementById('navBtnPubblicazioni'),
      partnership: document.getElementById('navBtnPartnership'),
      gallery: document.getElementById('navBtnGallery'),
      credits: document.getElementById('navBtnCredits')
    };

    Object.keys(navMap).forEach(function (key) {
      if (navMap[key]) {
        navMap[key].classList.toggle('active', !simOpen && state.portalOpen && state.activeSection === key);
      }
    });

    const drawerSimBtn = document.getElementById('mobileNavSimulatore');
    if (drawerSimBtn) drawerSimBtn.classList.toggle('active', simOpen);

    const drawerMap = {
      laboratorio: document.getElementById('mobileNavLab'),
      timeline: document.getElementById('mobileNavTimeline'),
      gallery: document.getElementById('mobileNavGallery'),
      partnership: document.getElementById('mobileNavPartnership'),
      pubblicazioni: document.getElementById('mobileNavPubblicazioni'),
      credits: document.getElementById('mobileNavCredits')
    };

    Object.keys(drawerMap).forEach(function (key) {
      if (drawerMap[key]) {
        drawerMap[key].classList.toggle('active', !simOpen && state.portalOpen && state.activeSection === key);
      }
    });
  }

  let lastDrawerTrigger = null;
  let lastLightboxTrigger = null;
  let lastRoom3dTrigger = null;

  // Mantiene la navigazione da tastiera confinata dentro modale o drawer aperti
  function trapDialogFocus(event, containerElem) {
    if (event.key !== 'Tab' || !containerElem) return;

    const focusables = Array.from(containerElem.querySelectorAll(DIALOG_FOCUS_SELECTOR));
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openMobileNavDrawer() {
    const drawer = document.getElementById('mobileNavDrawer');
    const toggle = document.getElementById('btnMobileMenuToggle');
    if (!drawer) return;

    lastDrawerTrigger = document.activeElement;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (toggle) {
      toggle.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('btnMobileDrawerClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeMobileNavDrawer() {
    const drawer = document.getElementById('mobileNavDrawer');
    const toggle = document.getElementById('btnMobileMenuToggle');
    if (!drawer) return;

    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (toggle) {
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';

    if (lastDrawerTrigger && typeof lastDrawerTrigger.focus === 'function') {
      lastDrawerTrigger.focus();
      lastDrawerTrigger = null;
    }
  }

  // -------------------------------------------------------------------------
  // GESTIONE LIGHTBOX (GALLERY & IMMAGINI FASI DEL LABORATORIO)
  // -------------------------------------------------------------------------
  function showLightboxModal() {
    stopSoundscapeExcerpt();
    const modal = document.getElementById('galleryLightboxModal');
    if (modal) {
      modal.style.display = 'flex';
      void modal.offsetWidth; // Trigger reflow per transizione CSS fluida
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    }

    renderGalleryLightbox();

    const videoElem = document.getElementById('galleryLightboxVideo');
    const isVideoVisible = Boolean(videoElem && videoElem.style.display !== 'none');
    if (isVideoVisible) {
      videoElem.focus();
    } else {
      const closeBtn = document.getElementById('btnLightboxClose');
      if (closeBtn) closeBtn.focus();
    }

    playPhaseStepSound();
  }

  // Svuota le sorgenti <source> e l'attributo src del player video
  function clearLightboxVideoSources(videoElem) {
    if (!videoElem) return;
    if (!videoElem.paused) {
      videoElem.pause();
    }
    const hadSource = Boolean(videoElem.getAttribute('src') || videoElem.children.length > 0);
    videoElem.removeAttribute('src');
    videoElem.innerHTML = '';
    return hadSource;
  }

  // Arresta e scarica l'eventuale video in riproduzione nel lightbox
  function stopLightboxVideo() {
    const videoElem = document.getElementById('galleryLightboxVideo');
    if (!videoElem) return;
    const hadSource = clearLightboxVideoSources(videoElem);
    if (hadSource) {
      videoElem.load();
    }
    videoElem.style.display = 'none';
  }

  function openGalleryLightbox(index) {
    const galleryData = DRAWER_DATA.gallery;
    const filteredItems = getFilteredGalleryItems(galleryData ? galleryData.items : [], state.galleryCategory);
    if (filteredItems.length === 0) return;

    const total = filteredItems.length;
    if (typeof index !== 'number' || index < 0) index = 0;
    if (index >= total) index = total - 1;

    lastLightboxTrigger = document.activeElement;
    state.lightboxSource = LIGHTBOX_SOURCE.GALLERY;
    state.currentLightboxIndex = index;
    state.galleryLightboxOpen = true;

    showLightboxModal();
  }

  // Apre il lightbox a schermo intero partendo dall'immagine circolare della fase attiva
  function openPhaseLightbox(phaseIndex) {
    if (!Array.isArray(LAB_PHASES) || LAB_PHASES.length === 0) return;

    const total = LAB_PHASES.length;
    if (typeof phaseIndex !== 'number' || phaseIndex < 0) phaseIndex = 0;
    if (phaseIndex >= total) phaseIndex = total - 1;

    lastLightboxTrigger = document.activeElement;
    state.lightboxSource = LIGHTBOX_SOURCE.PHASE;
    state.lightboxPhaseIndex = phaseIndex;
    state.galleryLightboxOpen = true;

    showLightboxModal();
  }

  // Apre il lightbox multimediale (foto e video assemblaggio) della Fase 5
  function openPhaseMediaLightbox(itemIndex) {
    const phase = LAB_PHASES[state.currentPhaseIndex];
    const items = phase && Array.isArray(phase.mediaGallery) ? phase.mediaGallery : [];
    if (items.length === 0) return;

    const total = items.length;
    if (typeof itemIndex !== 'number' || itemIndex < 0) itemIndex = 0;
    if (itemIndex >= total) itemIndex = total - 1;

    lastLightboxTrigger = document.activeElement;
    state.lightboxSource = LIGHTBOX_SOURCE.PHASE_MEDIA;
    state.lightboxPhaseMediaIndex = itemIndex;
    state.galleryLightboxOpen = true;

    showLightboxModal();
  }

  function closeGalleryLightbox() {
    if (!state.galleryLightboxOpen) return;
    state.galleryLightboxOpen = false;
    stopLightboxVideo();

    const modal = document.getElementById('galleryLightboxModal');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      setTimeout(function () {
        if (!state.galleryLightboxOpen) {
          modal.style.display = 'none';
        }
      }, 320);
    }

    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
      lastLightboxTrigger.focus();
      lastLightboxTrigger = null;
    }

    playPhaseStepSound();
  }

  function navigateGalleryLightbox(delta) {
    if (state.lightboxSource === LIGHTBOX_SOURCE.PHASE) {
      const totalPhases = LAB_PHASES.length;
      if (totalPhases === 0) return;
      let nextPhase = (state.lightboxPhaseIndex + delta) % totalPhases;
      if (nextPhase < 0) nextPhase += totalPhases;
      state.lightboxPhaseIndex = nextPhase;
      renderGalleryLightbox();
      playPhaseStepSound();
      return;
    }

    if (state.lightboxSource === LIGHTBOX_SOURCE.PHASE_MEDIA) {
      const activePhase = LAB_PHASES[state.currentPhaseIndex];
      const mediaItems = activePhase && Array.isArray(activePhase.mediaGallery) ? activePhase.mediaGallery : [];
      if (mediaItems.length === 0) return;
      let nextMediaIdx = (state.lightboxPhaseMediaIndex + delta) % mediaItems.length;
      if (nextMediaIdx < 0) nextMediaIdx += mediaItems.length;
      state.lightboxPhaseMediaIndex = nextMediaIdx;
      renderGalleryLightbox();
      playPhaseStepSound();
      return;
    }

    const galleryData = DRAWER_DATA.gallery;
    const filteredItems = getFilteredGalleryItems(galleryData ? galleryData.items : [], state.galleryCategory);
    if (filteredItems.length === 0) return;

    const total = filteredItems.length;
    let nextIdx = (state.currentLightboxIndex + delta) % total;
    if (nextIdx < 0) nextIdx += total;

    state.currentLightboxIndex = nextIdx;
    renderGalleryLightbox();
    playPhaseStepSound();
  }

  let lightboxFadeTimer = null;

  function renderGalleryLightbox() {
    let item = null;
    let counterText = '';
    let tagText = LIGHTBOX_TAG.GALLERY;

    if (state.lightboxSource === LIGHTBOX_SOURCE.PHASE) {
      const phase = LAB_PHASES[state.lightboxPhaseIndex];
      if (!phase) return;
      const displayMedia = getPhaseDisplayMedia(phase);
      item = {
        image: displayMedia.image,
        mediaType: MEDIA_TYPE.IMAGE,
        title: phase.title,
        caption: displayMedia.caption
      };
      counterText = `Fase ${state.lightboxPhaseIndex + 1} di ${LAB_PHASES.length}`;
      tagText = LIGHTBOX_TAG.PHASE;
    } else if (state.lightboxSource === LIGHTBOX_SOURCE.PHASE_MEDIA) {
      const activePhase = LAB_PHASES[state.currentPhaseIndex];
      const mediaItems = activePhase && Array.isArray(activePhase.mediaGallery) ? activePhase.mediaGallery : [];
      item = mediaItems[state.lightboxPhaseMediaIndex];
      if (!item) return;
      counterText = `Media ${state.lightboxPhaseMediaIndex + 1} di ${mediaItems.length}`;
      tagText = item.mediaType === MEDIA_TYPE.VIDEO
        ? LIGHTBOX_TAG.VIDEO
        : (activePhase.mediaLightboxTag || LIGHTBOX_TAG.PHASE_MEDIA);
    } else {
      const galleryData = DRAWER_DATA.gallery;
      const filteredItems = getFilteredGalleryItems(galleryData ? galleryData.items : [], state.galleryCategory);
      item = filteredItems[state.currentLightboxIndex];
      if (!item) return;
      const prefix = item.mediaType === MEDIA_TYPE.VIDEO ? 'Video' : 'Foto';
      counterText = `${prefix} ${state.currentLightboxIndex + 1} di ${filteredItems.length}`;
      tagText = item.mediaType === MEDIA_TYPE.VIDEO ? LIGHTBOX_TAG.VIDEO : LIGHTBOX_TAG.GALLERY;
    }

    const imgElem = document.getElementById('galleryLightboxImg');
    const videoElem = document.getElementById('galleryLightboxVideo');
    const counterElem = document.getElementById('lightboxCounter');
    const tagElem = document.getElementById('lightboxTag');
    const titleElem = document.getElementById('lightboxTitle');
    const captionElem = document.getElementById('lightboxCaption');

    if (lightboxFadeTimer) {
      clearTimeout(lightboxFadeTimer);
      lightboxFadeTimer = null;
    }

    if (item.mediaType === MEDIA_TYPE.VIDEO && (item.videoSrc || item.videoWebmSrc) && videoElem) {
      if (imgElem) {
        imgElem.style.display = 'none';
      }

      clearLightboxVideoSources(videoElem);

      if (item.videoWebmSrc) {
        const webmSource = document.createElement('source');
        webmSource.src = item.videoWebmSrc;
        webmSource.type = VIDEO_MIME.WEBM;
        videoElem.appendChild(webmSource);
      }

      if (item.videoSrc) {
        const mp4Source = document.createElement('source');
        mp4Source.src = item.videoSrc;
        mp4Source.type = VIDEO_MIME.MP4;
        videoElem.appendChild(mp4Source);
      }

      videoElem.poster = item.image || '';
      videoElem.style.display = 'block';
      videoElem.load();
      videoElem.currentTime = 0;
      videoElem.setAttribute('aria-label', item.title);
      silenceAllVoices(VOICE_ENVELOPE.SILENCE_FADE_SEC);

      const playPromise = videoElem.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(function () { });
      }
    } else if (imgElem) {
      stopLightboxVideo();
      imgElem.style.display = 'block';
      imgElem.style.opacity = '0.35';
      imgElem.style.transform = 'scale(0.97)';
      imgElem.src = item.image;
      imgElem.alt = item.title;

      lightboxFadeTimer = setTimeout(function () {
        imgElem.style.opacity = '1';
        imgElem.style.transform = 'scale(1)';
        lightboxFadeTimer = null;
      }, LIGHTBOX_FADE_DELAY_MS);
    }

    if (counterElem) counterElem.textContent = counterText;
    if (tagElem) tagElem.textContent = tagText;
    if (titleElem) titleElem.textContent = item.title;
    if (captionElem) captionElem.textContent = item.caption;
  }

  // -------------------------------------------------------------------------
  // MODALE SIMULATORE 3D SALA IMMERSIVA TRESIGALLO (FASE 5 & NAVIGAZIONE)
  // -------------------------------------------------------------------------
  const room3dLoadState = {
    rafId: null,
    hideTimerId: null,
    fallbackTimerId: null,
    startTimeMs: 0,
    currentPercent: 0
  };

  function stopRoom3dProgressTimers() {
    if (room3dLoadState.rafId !== null) {
      cancelAnimationFrame(room3dLoadState.rafId);
      room3dLoadState.rafId = null;
    }

    if (room3dLoadState.hideTimerId !== null) {
      clearTimeout(room3dLoadState.hideTimerId);
      room3dLoadState.hideTimerId = null;
    }

    if (room3dLoadState.fallbackTimerId !== null) {
      clearTimeout(room3dLoadState.fallbackTimerId);
      room3dLoadState.fallbackTimerId = null;
    }
  }

  function resolveSimulatorMode(rawMode) {
    if (rawMode === SIMULATOR_MODE.AMBISONICS || rawMode === SIMULATOR_MODE.WFS) {
      return rawMode;
    }
    return SIMULATOR_MODE.PROJECTION;
  }

  function buildSimulatorEmbedUrl(mode) {
    return `${SIMULATOR_CONFIG.EMBED_BASE_URL}#${resolveSimulatorMode(mode)}`;
  }

  function buildSimulatorStandaloneUrl(mode) {
    return `${SIMULATOR_CONFIG.STANDALONE_BASE_URL}#${resolveSimulatorMode(mode)}`;
  }

  function updateSimulatorExternalLink(mode) {
    const extLink = document.getElementById('room3dExternalLink');
    if (!extLink || state.room3dSourceKind !== ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR) return;
    extLink.href = buildSimulatorStandaloneUrl(mode);
  }

  function sendSimulatorCommand(command, extraPayload) {
    const iframe = document.getElementById('room3dIframe');
    if (!iframe || !iframe.contentWindow) return;

    const targetOrigin = window.location.origin;
    if (!targetOrigin || !targetOrigin.startsWith('http')) return;

    const payload = Object.assign({ type: SIM_MSG_TYPE.COMMAND, command: command }, extraPayload || {});
    try {
      iframe.contentWindow.postMessage(payload, targetOrigin);
    } catch (_) {}
  }

  function handleSimulatorMessage(event) {
    if (!state.room3dOpen || state.room3dSourceKind !== ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR) return;

    const iframe = document.getElementById('room3dIframe');
    if (!iframe || event.source !== iframe.contentWindow) return;
    if (window.location.origin.startsWith('http') && event.origin !== window.location.origin) return;

    const msg = event.data;
    if (!msg || typeof msg.type !== 'string') return;

    if (msg.type === SIM_MSG_TYPE.STATUS) {
      if (msg.status === SIM_STATUS.LOADING && msg.stage === SIM_STAGE.BUILDING) {
        setRoom3dProgressUi(
          Math.max(room3dLoadState.currentPercent, ROOM_3D_PROGRESS_CONFIG.STAGE_INIT_THRESHOLD),
          ROOM_3D_LOAD_STAGE.BUILDING_MODEL,
          ROOM_3D_LOAD_STAGE.DEFAULT_HINT
        );
        return;
      }

      if (msg.status === SIM_STATUS.READY || msg.status === SIM_STATUS.DEGRADED) {
        completeRoom3dProgress();
      }
      return;
    }

    if (msg.type === SIM_MSG_TYPE.MODE) {
      const nextMode = resolveSimulatorMode(msg.mode);
      if (nextMode === state.room3dSimMode) return;

      state.room3dSimMode = nextMode;
      updateSimulatorExternalLink(nextMode);
      syncUrlToCurrentState(URL_SYNC_MODE.REPLACE);
      return;
    }

    if (msg.type === SIM_MSG_TYPE.AUDIO && msg.playing) {
      stopEssDemoPlayback();
      stopSoundscapeExcerpt();
      stopShExplorerAnimation();
      silenceAllVoices(VOICE_ENVELOPE.SILENCE_FADE_SEC);
    }
  }

  function setRoom3dProgressUi(percent, labelText, hintText) {
    const clamped = Math.max(0, Math.min(ROOM_3D_PROGRESS_CONFIG.COMPLETE_PERCENT, Math.round(percent)));
    room3dLoadState.currentPercent = clamped;

    const fillEl = document.getElementById('room3dProgressFill');
    const barEl = document.getElementById('room3dProgressBar');
    const percentEl = document.getElementById('room3dProgressPercent');
    const labelEl = document.getElementById('room3dProgressLabel');
    const hintEl = document.getElementById('room3dProgressHint');

    if (fillEl) fillEl.style.width = `${clamped}%`;
    if (barEl) barEl.setAttribute('aria-valuenow', String(clamped));
    if (percentEl) percentEl.textContent = `${clamped}%`;
    if (labelEl && labelText) labelEl.textContent = labelText;
    if (hintEl && hintText) hintEl.textContent = hintText;
  }

  function resolveRoom3dStageLabel(percent) {
    if (percent < ROOM_3D_PROGRESS_CONFIG.STAGE_SCENE_THRESHOLD) {
      return ROOM_3D_LOAD_STAGE.CONNECTING;
    }

    if (percent < ROOM_3D_PROGRESS_CONFIG.STAGE_INIT_THRESHOLD) {
      return ROOM_3D_LOAD_STAGE.LOADING_SCENE;
    }

    return ROOM_3D_LOAD_STAGE.INITIALIZING;
  }

  function startRoom3dProgress() {
    stopRoom3dProgressTimers();

    const loadingEl = document.getElementById('room3dLoading');
    const iframeEl = document.getElementById('room3dIframe');

    if (loadingEl) {
      loadingEl.classList.remove('loaded', 'is-complete', 'is-error');
    }

    if (iframeEl) {
      iframeEl.classList.remove('loaded');
    }

    room3dLoadState.startTimeMs = performance.now();
    setRoom3dProgressUi(
      ROOM_3D_PROGRESS_CONFIG.START_PERCENT,
      ROOM_3D_LOAD_STAGE.CONNECTING,
      ROOM_3D_LOAD_STAGE.DEFAULT_HINT
    );

    // Avanzamento asintotico fluido finché il simulatore completa il caricamento
    function stepProgress(nowMs) {
      if (!state.room3dOpen) {
        room3dLoadState.rafId = null;
        return;
      }

      const elapsed = Math.max(0, nowMs - room3dLoadState.startTimeMs);
      const span = ROOM_3D_PROGRESS_CONFIG.MAX_PENDING_PERCENT - ROOM_3D_PROGRESS_CONFIG.START_PERCENT;
      const eased = 1 - Math.exp(-elapsed / ROOM_3D_PROGRESS_CONFIG.ASYMPTOTE_TAU_MS);
      const nextPercent = ROOM_3D_PROGRESS_CONFIG.START_PERCENT + span * eased;
      const hint = elapsed >= ROOM_3D_PROGRESS_CONFIG.SLOW_HINT_DELAY_MS
        ? ROOM_3D_LOAD_STAGE.SLOW_HINT
        : ROOM_3D_LOAD_STAGE.DEFAULT_HINT;

      setRoom3dProgressUi(nextPercent, resolveRoom3dStageLabel(nextPercent), hint);
      room3dLoadState.rafId = requestAnimationFrame(stepProgress);
    }

    room3dLoadState.rafId = requestAnimationFrame(stepProgress);
  }

  function completeRoom3dProgress() {
    stopRoom3dProgressTimers();

    const loadingEl = document.getElementById('room3dLoading');
    const iframeEl = document.getElementById('room3dIframe');

    if (loadingEl) {
      loadingEl.classList.remove('is-error');
      loadingEl.classList.add('is-complete');
    }

    setRoom3dProgressUi(
      ROOM_3D_PROGRESS_CONFIG.COMPLETE_PERCENT,
      ROOM_3D_LOAD_STAGE.READY,
      ROOM_3D_LOAD_STAGE.DEFAULT_HINT
    );

    // Breve pausa al 100% per rendere leggibile il completamento prima della dissolvenza
    room3dLoadState.hideTimerId = setTimeout(function () {
      room3dLoadState.hideTimerId = null;
      if (!state.room3dOpen) return;

      if (loadingEl) loadingEl.classList.add('loaded');
      if (iframeEl) iframeEl.classList.add('loaded');
    }, ROOM_3D_PROGRESS_CONFIG.COMPLETE_HOLD_MS);
  }

  function failRoom3dProgress() {
    stopRoom3dProgressTimers();

    const loadingEl = document.getElementById('room3dLoading');
    if (loadingEl) {
      loadingEl.classList.remove('loaded', 'is-complete');
      loadingEl.classList.add('is-error');
    }

    setRoom3dProgressUi(
      room3dLoadState.currentPercent,
      ROOM_3D_LOAD_STAGE.ERROR,
      ROOM_3D_LOAD_STAGE.SLOW_HINT
    );
  }

  function openRoomSimulatorModal(simMode, urlSyncMode) {
    const mode = resolveSimulatorMode(simMode);
    openRoom3dModal({
      url: buildSimulatorEmbedUrl(mode),
      externalUrl: buildSimulatorStandaloneUrl(mode),
      externalLabel: SIMULATOR_CONFIG.EXTERNAL_LABEL,
      title: SIMULATOR_CONFIG.TITLE,
      sourceKind: ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR,
      simMode: mode,
      urlSyncMode: urlSyncMode || URL_SYNC_MODE.PUSH
    });
  }

  function unmountRoom3dIframe() {
    const existing = document.getElementById(ROOM_3D_IFRAME_CONFIG.ID);
    if (existing) {
      existing.remove();
    }
  }

  function mountRoom3dIframe(url, title) {
    unmountRoom3dIframe();

    const stage = document.getElementById(ROOM_3D_IFRAME_CONFIG.STAGE_ID);
    if (!stage || !url) return;

    const iframe = document.createElement('iframe');
    iframe.id = ROOM_3D_IFRAME_CONFIG.ID;
    iframe.className = ROOM_3D_IFRAME_CONFIG.CLASS_NAME;
    iframe.title = title || ROOM_3D_IFRAME_CONFIG.DEFAULT_TITLE;
    iframe.allow = ROOM_3D_IFRAME_CONFIG.ALLOW;
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = ROOM_3D_IFRAME_CONFIG.REFERRER_POLICY;

    iframe.addEventListener('load', function () {
      if (!state.room3dOpen) return;

      if (state.room3dSourceKind === ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR) {
        // Attende il messaggio agora-sim-status con paracadute di sicurezza
        if (room3dLoadState.fallbackTimerId !== null) {
          clearTimeout(room3dLoadState.fallbackTimerId);
        }
        room3dLoadState.fallbackTimerId = setTimeout(function () {
          room3dLoadState.fallbackTimerId = null;
          if (state.room3dOpen) completeRoom3dProgress();
        }, SIMULATOR_CONFIG.FALLBACK_READY_MS);
        return;
      }

      completeRoom3dProgress();
    });

    iframe.addEventListener('error', function () {
      if (!state.room3dOpen) return;
      failRoom3dProgress();
    });

    // Imposta src prima dell'inserimento nel DOM per non generare voci aggiuntive nella cronologia
    iframe.src = url;
    stage.appendChild(iframe);
  }

  function openRoom3dModal(optionsOrUrl, legacyTitle) {
    const config = typeof optionsOrUrl === 'string'
      ? {
          url: optionsOrUrl,
          externalUrl: optionsOrUrl,
          externalLabel: SIMULATOR_CONFIG.EXTERNAL_LABEL,
          title: legacyTitle,
          sourceKind: ROOM_3D_SOURCE_KIND.EXTERNAL,
          simMode: SIMULATOR_MODE.PROJECTION,
          urlSyncMode: URL_SYNC_MODE.NONE
        }
      : (optionsOrUrl || {});

    if (!config.url) return;

    stopEssDemoPlayback();
    stopSoundscapeExcerpt();
    stopShExplorerAnimation();
    silenceAllVoices(VOICE_ENVELOPE.SILENCE_FADE_SEC);

    lastRoom3dTrigger = document.activeElement;
    state.room3dOpen = true;
    state.room3dSourceKind = config.sourceKind || ROOM_3D_SOURCE_KIND.EXTERNAL;
    state.room3dSimMode = resolveSimulatorMode(config.simMode);
    state.introRippleAudioPlayed = true;

    const modal = document.getElementById('room3dModal');
    const titleEl = document.getElementById('room3dTitle');
    const extLink = document.getElementById('room3dExternalLink');

    if (titleEl && config.title) titleEl.textContent = config.title;
    if (extLink) {
      extLink.href = config.externalUrl || config.url;
      if (config.externalLabel) {
        extLink.textContent = config.externalLabel;
      }
    }

    startRoom3dProgress();
    mountRoom3dIframe(config.url, config.title);

    if (modal) {
      modal.style.display = 'flex';
      void modal.offsetWidth;
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    }

    updateHeaderActiveStates();
    syncUrlToCurrentState(config.urlSyncMode || URL_SYNC_MODE.NONE);

    const closeBtn = document.getElementById('btnRoom3dClose');
    if (closeBtn) closeBtn.focus();

    playPhaseStepSound();
  }

  function closeRoom3dModal(urlSyncMode) {
    if (!state.room3dOpen) return;
    const effectiveSyncMode = urlSyncMode || URL_SYNC_MODE.PUSH;
    const wasLocalSimulator = state.room3dSourceKind === ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR;

    if (wasLocalSimulator) {
      sendSimulatorCommand(SIM_COMMAND.PAUSE_AUDIO);
    }

    state.room3dOpen = false;
    stopRoom3dProgressTimers();

    const modal = document.getElementById('room3dModal');

    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      setTimeout(function () {
        if (!state.room3dOpen) {
          modal.style.display = 'none';
        }
      }, 320);
    }

    // Rimuove l'iframe dal DOM alla chiusura per liberare WebGL senza sporcare la cronologia
    unmountRoom3dIframe();

    updateHeaderActiveStates();
    if (wasLocalSimulator) {
      syncUrlToCurrentState(effectiveSyncMode);
    }

    if (lastRoom3dTrigger && typeof lastRoom3dTrigger.focus === 'function') {
      lastRoom3dTrigger.focus();
      lastRoom3dTrigger = null;
    }

    playPhaseStepSound();
  }

  // -------------------------------------------------------------------------
  // GESTIONE EVENTI (HIT PROXY 34PX & CONTROLLI)
  // -------------------------------------------------------------------------
  function activateCircleNavigation(c) {
    ensureAudioUnlocked();
    const coords = getCircleCoords(c);

    if (c.system === 'laboratorio') {
      openCircularPortal('laboratorio', c.phaseIndex, { x: coords.cx, y: coords.cy, id: c.id });
      return;
    }

    if (DRAWER_DATA[c.system]) {
      openCircularPortal(c.system, null, { x: coords.cx, y: coords.cy, id: c.id });
    }
  }

  // Attiva elementi non-button (role="button") anche con Invio e Spazio
  function bindButtonKeyActivation(element, handler) {
    if (!element) return;
    element.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      e.stopPropagation();
      handler();
    });
  }

  function initEventHandlers() {
    // Stato dello scrub tattile sui cerchi su mobile
    const mobileScrubState = {
      mode: SCRUB_MODE.IDLE,
      pointerId: null,
      activeCircle: null,
      suppressClickUntil: 0
    };

    // Raggruppa i cerchi per centro mobile per calcolare l'anello più vicino al dito
    const mobileGroups = (function buildMobileCircleGroups() {
      const byCenter = new Map();

      CIRCLES_REGISTRY.forEach(function (c) {
        const cx = c.mobileCx || c.cx;
        const cy = c.mobileCy || c.cy;
        const radius = c.mobileRadius || c.radius;
        const key = cx + ',' + cy;

        if (!byCenter.has(key)) {
          byCenter.set(key, { cx: cx, cy: cy, outerRadius: radius, circles: [] });
        }

        const group = byCenter.get(key);
        group.circles.push(c);
        if (radius > group.outerRadius) {
          group.outerRadius = radius;
        }
      });

      return Array.from(byCenter.values());
    })();

    // Converte coordinate schermo del puntatore nel sistema di coordinate SVG
    function clientToSvgPoint(svg, clientX, clientY) {
      if (!svg || typeof svg.getScreenCTM !== 'function') return null;

      const ctm = svg.getScreenCTM();
      if (!ctm) return null;

      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      return pt.matrixTransform(ctm.inverse());
    }

    // Trova il cerchio mobile agganciato alla posizione corrente del dito
    function findMobileCircleAtPoint(clientX, clientY) {
      const svg = document.getElementById('soundWavesSvg');
      const svgPt = clientToSvgPoint(svg, clientX, clientY);
      if (!svgPt) return null;

      let matchedGroup = null;
      let minGroupDist = Infinity;

      for (let i = 0; i < mobileGroups.length; i++) {
        const group = mobileGroups[i];
        const dist = Math.hypot(svgPt.x - group.cx, svgPt.y - group.cy);
        if (dist <= group.outerRadius + SCRUB_CONFIG.OUTER_MARGIN_SVG && dist < minGroupDist) {
          minGroupDist = dist;
          matchedGroup = group;
        }
      }

      if (!matchedGroup) return null;

      let bestCircle = null;
      let minRingDist = Infinity;

      matchedGroup.circles.forEach(function (c) {
        const radius = c.mobileRadius || c.radius;
        const distFromCenter = Math.hypot(svgPt.x - matchedGroup.cx, svgPt.y - matchedGroup.cy);
        const ringDist = (INNERMOST_CIRCLE_IDS.has(c.id) && distFromCenter <= radius)
          ? 0
          : Math.abs(distFromCenter - radius);

        if (ringDist < minRingDist) {
          minRingDist = ringDist;
          bestCircle = c;
        }
      });

      return bestCircle;
    }

    function updateMobileScrubIndicator(circle) {
      const indicator = document.getElementById('mobileScrubIndicator');
      const labelEl = document.getElementById('mobileScrubLabel');
      const hintEl = document.getElementById('mobileScrubHint');
      if (!indicator || !labelEl || !hintEl) return;

      if (mobileScrubState.mode !== SCRUB_MODE.ACTIVE) {
        indicator.classList.remove('visible', 'is-canceling');
        indicator.setAttribute('aria-hidden', 'true');
        return;
      }

      indicator.classList.add('visible');
      indicator.setAttribute('aria-hidden', 'false');

      if (!circle) {
        indicator.classList.add('is-canceling');
        labelEl.textContent = SCRUB_HINT.CANCEL_LABEL;
        hintEl.textContent = SCRUB_HINT.RELEASE_TO_CANCEL;
        return;
      }

      indicator.classList.remove('is-canceling');
      labelEl.textContent = circle.labelText;
      hintEl.textContent = SCRUB_HINT.RELEASE_TO_OPEN;
    }

    // Aggiorna anello evidenziato, energia d'onda, suono e aptica al cambio anello
    function setScrubActiveCircle(nextCircle) {
      const prevCircle = mobileScrubState.activeCircle;
      const prevId = prevCircle ? prevCircle.id : null;
      const nextId = nextCircle ? nextCircle.id : null;

      if (prevId === nextId) return;

      if (prevId) {
        const prevDom = circleDOM[prevId];
        if (prevDom && prevDom.group) {
          prevDom.group.classList.remove('circle-scrub-active');
        }
        if (state.circles[prevId]) {
          state.circles[prevId].isHovered = false;
        }
      }

      mobileScrubState.activeCircle = nextCircle || null;

      if (nextCircle) {
        const nextDom = circleDOM[nextCircle.id];
        if (nextDom && nextDom.group) {
          nextDom.group.classList.add('circle-scrub-active');
        }
        if (state.circles[nextCircle.id]) {
          state.circles[nextCircle.id].isHovered = true;
          state.circles[nextCircle.id].motionEnergy = 1.0;
        }

        const freq = (activeStyle.audio && activeStyle.audio.frequencies[nextCircle.id]) || AUDIO_BUS_CONFIG.DEFAULT_VOICE_FREQ;
        playRipplePulseSound(freq);

        try {
          if (typeof navigator.vibrate === 'function') {
            navigator.vibrate(SCRUB_CONFIG.HAPTIC_MS);
          }
        } catch (e) { }
      }

      updateMobileScrubIndicator(nextCircle);
    }

    function clearMobileScrub() {
      const prevCircle = mobileScrubState.activeCircle;
      if (prevCircle) {
        const prevDom = circleDOM[prevCircle.id];
        if (prevDom && prevDom.group) {
          prevDom.group.classList.remove('circle-scrub-active');
        }
        if (state.circles[prevCircle.id]) {
          state.circles[prevCircle.id].isHovered = false;
        }
      }

      mobileScrubState.mode = SCRUB_MODE.IDLE;
      mobileScrubState.pointerId = null;
      mobileScrubState.activeCircle = null;

      const soundscapeContainer = document.getElementById('soundscapeContainer');
      if (soundscapeContainer) {
        soundscapeContainer.classList.remove('is-scrubbing');
      }

      updateMobileScrubIndicator(null);
    }

    // Gestione scrub tattile sull'SVG: trascina tra gli anelli e rilascia per aprire
    const soundWavesSvg = document.getElementById('soundWavesSvg');
    if (soundWavesSvg) {
      soundWavesSvg.addEventListener('pointerdown', function (e) {
        if (!isMobileViewport() || state.portalOpen) return;

        const hit = findMobileCircleAtPoint(e.clientX, e.clientY);
        if (!hit) return;

        mobileScrubState.mode = SCRUB_MODE.ACTIVE;
        mobileScrubState.pointerId = e.pointerId;

        try {
          soundWavesSvg.setPointerCapture(e.pointerId);
        } catch (err) { }

        const soundscapeContainer = document.getElementById('soundscapeContainer');
        if (soundscapeContainer) {
          soundscapeContainer.classList.add('is-scrubbing');
        }

        ensureAudioUnlocked();
        setScrubActiveCircle(hit);
      });

      soundWavesSvg.addEventListener('touchmove', function (e) {
        if (mobileScrubState.mode === SCRUB_MODE.ACTIVE) {
          e.preventDefault();
        }
      }, { passive: false });

      window.addEventListener('pointermove', function (e) {
        if (mobileScrubState.mode !== SCRUB_MODE.ACTIVE || e.pointerId !== mobileScrubState.pointerId) {
          return;
        }
        const nextCircle = findMobileCircleAtPoint(e.clientX, e.clientY);
        setScrubActiveCircle(nextCircle);
      });

      window.addEventListener('pointerup', function (e) {
        if (mobileScrubState.mode !== SCRUB_MODE.ACTIVE || e.pointerId !== mobileScrubState.pointerId) {
          return;
        }

        try {
          soundWavesSvg.releasePointerCapture(e.pointerId);
        } catch (err) { }

        const selected = mobileScrubState.activeCircle;
        clearMobileScrub();
        mobileScrubState.suppressClickUntil = performance.now() + SCRUB_CONFIG.CLICK_SUPPRESS_MS;

        if (selected) {
          activateCircleNavigation(selected);
        }
      });

      window.addEventListener('pointercancel', function (e) {
        if (mobileScrubState.mode !== SCRUB_MODE.ACTIVE || e.pointerId !== mobileScrubState.pointerId) {
          return;
        }
        clearMobileScrub();
      });
    }

    // Clic ed hover sull'intero gruppo cerchio (inclusa l'etichetta curva)
    CIRCLES_REGISTRY.forEach(function (c) {
      const dom = circleDOM[c.id];
      if (!dom || !dom.group) return;

      const circleGroup = dom.group;

      circleGroup.addEventListener('pointerenter', function (e) {
        if (mobileScrubState.mode === SCRUB_MODE.ACTIVE || (isMobileViewport() && e.pointerType === 'touch')) {
          return;
        }
        ensureAudioUnlocked();
        if (performance.now() < state.suppressHoverAudioUntil) {
          return;
        }
        state.circles[c.id].isHovered = true;
        state.circles[c.id].motionEnergy = 1.0;
      });

      circleGroup.addEventListener('pointermove', function (e) {
        if (mobileScrubState.mode === SCRUB_MODE.ACTIVE || (isMobileViewport() && e.pointerType === 'touch')) {
          return;
        }
        if (performance.now() < state.suppressHoverAudioUntil) {
          return;
        }
        state.circles[c.id].motionEnergy = Math.min(1.0, state.circles[c.id].motionEnergy + 0.15);
      });

      circleGroup.addEventListener('pointerleave', function (e) {
        if (mobileScrubState.mode === SCRUB_MODE.ACTIVE || (isMobileViewport() && e.pointerType === 'touch')) {
          return;
        }
        state.circles[c.id].isHovered = false;
      });

      circleGroup.addEventListener('click', function (e) {
        e.stopPropagation();
        if (performance.now() < mobileScrubState.suppressClickUntil) {
          return;
        }
        activateCircleNavigation(c);
      });

      bindButtonKeyActivation(circleGroup, function () {
        activateCircleNavigation(c);
      });
    });

    // Navigazione Header Centrale
    document.getElementById('navBtnLab').addEventListener('click', function () {
      ensureAudioUnlocked();
      if (state.room3dOpen) {
        closeRoom3dModal(URL_SYNC_MODE.NONE);
      }
      if (state.portalOpen && state.activeSection === 'laboratorio') {
        closeCircularPortal();
      } else {
        openCircularPortal('laboratorio', state.currentPhaseIndex, { x: 540, y: 475 });
      }
    });

    const navBtnSimulatore = document.getElementById('navBtnSimulatore');
    if (navBtnSimulatore) {
      navBtnSimulatore.addEventListener('click', function () {
        ensureAudioUnlocked();
        if (state.room3dOpen && state.room3dSourceKind === ROOM_3D_SOURCE_KIND.LOCAL_SIMULATOR) {
          closeRoom3dModal();
          return;
        }
        openRoomSimulatorModal(state.room3dSimMode, URL_SYNC_MODE.PUSH);
      });
    }

    const navButtons = [
      { id: 'navBtnTimeline', section: 'timeline', x: 1240, y: 690 },
      { id: 'navBtnPubblicazioni', section: 'pubblicazioni', x: 1240, y: 285 },
      { id: 'navBtnPartnership', section: 'partnership', x: 1240, y: 285 },
      { id: 'navBtnGallery', section: 'gallery', x: 1240, y: 690 },
      { id: 'navBtnCredits', section: 'credits', x: 1240, y: 285 }
    ];

    navButtons.forEach(function (item) {
      const btn = document.getElementById(item.id);
      if (btn) {
        btn.addEventListener('click', function () {
          ensureAudioUnlocked();
          if (state.room3dOpen) {
            closeRoom3dModal(URL_SYNC_MODE.NONE);
          }
          if (state.portalOpen && state.activeSection === item.section) {
            closeCircularPortal();
          } else {
            openCircularPortal(item.section, null, { x: item.x, y: item.y });
          }
        });
      }
    });

    // Click sul Logo AGORA: deve sempre riportare alla home
    const logoBtn = document.getElementById('navBtnLogo');
    if (logoBtn) {
      logoBtn.addEventListener('click', function () {
        ensureAudioUnlocked();
        if (state.portalOpen) {
          closeCircularPortal();
        }
      });
      bindButtonKeyActivation(logoBtn, function () {
        ensureAudioUnlocked();
        if (state.portalOpen) {
          closeCircularPortal();
        }
      });
    }

    // Widget Cerchio "Torna alla Home"
    const backWidget = document.getElementById('btnBackHomeWidget');
    if (backWidget) {
      backWidget.addEventListener('click', function () {
        ensureAudioUnlocked();
        closeCircularPortal();
      });
      bindButtonKeyActivation(backWidget, function () {
        ensureAudioUnlocked();
        closeCircularPortal();
      });
    }

    // Fasi Precedente / Successiva con icone ad onda sonora circolare (Zero frecce)
    const btnPrev = document.getElementById('btnPhasePrev');
    if (btnPrev) {
      btnPrev.addEventListener('click', function () {
        ensureAudioUnlocked();
        playPhaseStepSound();
        renderPortalLabPhase(state.currentPhaseIndex - 1);
      });
    }

    const btnNext = document.getElementById('btnPhaseNext');
    if (btnNext) {
      btnNext.addEventListener('click', function () {
        ensureAudioUnlocked();
        navigateToNextLabStep();
      });
    }

    // Controlli interattivi ESS in Fase 2
    const btnEssSweep = document.getElementById('btnEssPlaySweep');
    if (btnEssSweep) {
      btnEssSweep.addEventListener('click', function () {
        triggerEssAction(ESS_SIGNAL_TYPE.SWEEP);
      });
    }

    const btnEssInverse = document.getElementById('btnEssPlayInverse');
    if (btnEssInverse) {
      btnEssInverse.addEventListener('click', function () {
        triggerEssAction(ESS_SIGNAL_TYPE.INVERSE);
      });
    }

    const btnEssConvolve = document.getElementById('btnEssConvolve');
    if (btnEssConvolve) {
      btnEssConvolve.addEventListener('click', function () {
        triggerEssAction(ESS_SIGNAL_TYPE.DELTA);
      });
    }

    // Controlli esploratore interattivo delle armoniche sferiche in Fase 3
    bindShExplorerEvents();

    // Azioni media delle fasi: espansione immagine a schermo intero e modello 3D Fase 5
    const phaseMediaWrapper = document.getElementById('portalCircleMediaWrapper');
    if (phaseMediaWrapper) {
      phaseMediaWrapper.addEventListener('click', function () {
        ensureAudioUnlocked();
        openPhaseLightbox(state.currentPhaseIndex);
      });
      bindButtonKeyActivation(phaseMediaWrapper, function () {
        ensureAudioUnlocked();
        openPhaseLightbox(state.currentPhaseIndex);
      });
    }

    const btnPhaseFullscreen = document.getElementById('btnPhaseMediaFullscreen');
    if (btnPhaseFullscreen) {
      btnPhaseFullscreen.addEventListener('click', function () {
        ensureAudioUnlocked();
        openPhaseLightbox(state.currentPhaseIndex);
      });
    }

    const btnPhaseRoom3D = document.getElementById('btnPhaseRoom3D');
    if (btnPhaseRoom3D) {
      btnPhaseRoom3D.addEventListener('click', function () {
        ensureAudioUnlocked();
        const activePhase = LAB_PHASES[state.currentPhaseIndex];
        if (!activePhase) return;

        if (activePhase.simulatorMode) {
          openRoomSimulatorModal(activePhase.simulatorMode, URL_SYNC_MODE.PUSH);
          return;
        }

        if (activePhase.model3dUrl) {
          openRoom3dModal(activePhase.model3dUrl, activePhase.model3dTitle);
        }
      });
    }

    const btnPhaseMakingOf = document.getElementById('btnPhaseMakingOf');
    if (btnPhaseMakingOf) {
      btnPhaseMakingOf.addEventListener('click', function () {
        ensureAudioUnlocked();
        openPhaseMediaLightbox(0);
      });
    }

    const btnPhaseMapOpenMedia = document.getElementById('btnPhaseMapOpenMedia');
    if (btnPhaseMapOpenMedia) {
      btnPhaseMapOpenMedia.addEventListener('click', function () {
        ensureAudioUnlocked();
        const city = CAMPAIGN_CITIES.find(function (c) {
          return c.id === state.activeMapCityId;
        }) || CAMPAIGN_CITIES[0];
        if (!city) return;
        openPhaseMediaLightbox(city.lightboxIndex);
      });
    }

    const galleryLightboxVideo = document.getElementById('galleryLightboxVideo');
    if (galleryLightboxVideo) {
      galleryLightboxVideo.addEventListener('play', function () {
        stopEssDemoPlayback();
        silenceAllVoices(VOICE_ENVELOPE.SILENCE_FADE_SEC);
      });
    }

    const btnRoom3dClose = document.getElementById('btnRoom3dClose');
    const room3dBackdrop = document.getElementById('room3dBackdrop');

    if (btnRoom3dClose) {
      btnRoom3dClose.addEventListener('click', function (e) {
        e.stopPropagation();
        closeRoom3dModal();
      });
    }

    if (room3dBackdrop) {
      room3dBackdrop.addEventListener('click', function (e) {
        e.stopPropagation();
        closeRoom3dModal();
      });
    }

    window.addEventListener('message', handleSimulatorMessage);

    // Eventi del Lightbox Banner Gallery (Apertura a pieno schermo)
    const btnLbClose = document.getElementById('btnLightboxClose');
    const lbBackdrop = document.getElementById('galleryLightboxBackdrop');
    const btnLbPrev = document.getElementById('btnLightboxPrev');
    const btnLbNext = document.getElementById('btnLightboxNext');

    if (btnLbClose) {
      btnLbClose.addEventListener('click', function (e) {
        e.stopPropagation();
        closeGalleryLightbox();
      });
    }

    if (lbBackdrop) {
      lbBackdrop.addEventListener('click', function (e) {
        e.stopPropagation();
        closeGalleryLightbox();
      });
    }

    if (btnLbPrev) {
      btnLbPrev.addEventListener('click', function (e) {
        e.stopPropagation();
        ensureAudioUnlocked();
        navigateGalleryLightbox(-1);
      });
    }

    if (btnLbNext) {
      btnLbNext.addEventListener('click', function (e) {
        e.stopPropagation();
        ensureAudioUnlocked();
        navigateGalleryLightbox(1);
      });
    }

    // Tasto Escape, Tab trap e frecce per navigazione e chiusura modali/pagine
    window.addEventListener('keydown', function (e) {
      if (state.room3dOpen) {
        const roomModal = document.getElementById('room3dModal');
        trapDialogFocus(e, roomModal);

        if (e.key === 'Escape') {
          e.preventDefault();
          closeRoom3dModal();
        }
        return;
      }

      if (state.galleryLightboxOpen) {
        const lightboxModal = document.getElementById('galleryLightboxModal');
        trapDialogFocus(e, lightboxModal);

        if (e.key === 'Escape') {
          e.preventDefault();
          closeGalleryLightbox();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          navigateGalleryLightbox(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          navigateGalleryLightbox(1);
        }
        return;
      }

      const drawer = document.getElementById('mobileNavDrawer');
      if (drawer && drawer.classList.contains('open')) {
        trapDialogFocus(e, drawer);
        if (e.key === 'Escape') {
          e.preventDefault();
          closeMobileNavDrawer();
        }
        return;
      }

      if (e.key === 'Escape') {
        if (state.portalOpen) closeCircularPortal();
      } else if (state.portalOpen && e.key === 'ArrowLeft') {
        if (state.activeSection === 'laboratorio') {
          playPhaseStepSound();
          renderPortalLabPhase(state.currentPhaseIndex - 1);
        } else if (state.activeSection === 'gallery') {
          playPhaseStepSound();
          state.currentGalleryTrioIndex--;
          renderPortalSection('gallery');
        }
      } else if (state.portalOpen && e.key === 'ArrowRight') {
        if (state.activeSection === SECTION_KEY.LABORATORIO) {
          navigateToNextLabStep();
        } else if (state.activeSection === 'gallery') {
          playPhaseStepSound();
          state.currentGalleryTrioIndex++;
          renderPortalSection('gallery');
        }
      }
    });

    // Controllo Audio Spento / Attivo centralizzato (Desktop e Mobile Drawer)
    function toggleAudioMute() {
      const nextMode = state.audioMuted ? AUDIO_MUTE_MODE.ACTIVE : AUDIO_MUTE_MODE.MUTED;
      setAudioMuteMode(nextMode);
      if (nextMode === AUDIO_MUTE_MODE.ACTIVE) {
        ensureAudioUnlocked();
      }
    }

    const muteToggle = document.getElementById('btnAudioMute');
    if (muteToggle) {
      muteToggle.addEventListener('click', toggleAudioMute);
    }
    const drawerToggle = document.getElementById('btnDrawerAudioToggle');
    if (drawerToggle) {
      drawerToggle.addEventListener('click', toggleAudioMute);
    }

    // Mobile Hamburger Drawer Eventi
    const btnMobileToggle = document.getElementById('btnMobileMenuToggle');
    if (btnMobileToggle) {
      btnMobileToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        const drawer = document.getElementById('mobileNavDrawer');
        if (drawer && drawer.classList.contains('open')) {
          closeMobileNavDrawer();
        } else {
          openMobileNavDrawer();
        }
      });
    }

    const btnDrawerClose = document.getElementById('btnMobileDrawerClose');
    if (btnDrawerClose) {
      btnDrawerClose.addEventListener('click', function (e) {
        e.stopPropagation();
        closeMobileNavDrawer();
      });
    }

    const drawerBackdrop = document.getElementById('mobileNavBackdrop');
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', function (e) {
        e.stopPropagation();
        closeMobileNavDrawer();
      });
    }

    // Link all'interno del drawer mobile
    const mobileNavSimulatore = document.getElementById('mobileNavSimulatore');
    if (mobileNavSimulatore) {
      mobileNavSimulatore.addEventListener('click', function () {
        closeMobileNavDrawer();
        ensureAudioUnlocked();
        openRoomSimulatorModal(state.room3dSimMode, URL_SYNC_MODE.PUSH);
      });
    }

    const mobileNavLinks = [
      { id: 'mobileNavLab', section: 'laboratorio', isLab: true },
      { id: 'mobileNavTimeline', section: 'timeline' },
      { id: 'mobileNavGallery', section: 'gallery' },
      { id: 'mobileNavPartnership', section: 'partnership' },
      { id: 'mobileNavPubblicazioni', section: 'pubblicazioni' },
      { id: 'mobileNavCredits', section: 'credits' }
    ];

    mobileNavLinks.forEach(function (item) {
      const el = document.getElementById(item.id);
      if (el) {
        el.addEventListener('click', function () {
          closeMobileNavDrawer();
          ensureAudioUnlocked();
          if (state.room3dOpen) {
            closeRoom3dModal(URL_SYNC_MODE.NONE);
          }
          if (item.isLab) {
            openCircularPortal('laboratorio', state.currentPhaseIndex || 0);
          } else {
            openCircularPortal(item.section, null);
          }
        });
      }
    });

    // -------------------------------------------------------------------------
    // SCROLL SONORO SU MOBILE: Sintonizzatore Acustico Armonico
    // -------------------------------------------------------------------------
    const interactiveStage = document.querySelector('.interactive-stage');
    let lastActiveCircleId = null;
    let lastChimeTime = 0;
    let scrollRafId = null;

    function handleMobileAcousticScroll() {
      if (!isMobileViewport() || state.portalOpen || state.audioMuted || !state.initialIntroCompleted || mobileScrubState.mode === SCRUB_MODE.ACTIVE) {
        return;
      }
      ensureAudioUnlocked();

      if (!interactiveStage) return;
      const stageRect = interactiveStage.getBoundingClientRect();
      const focalY = stageRect.top + stageRect.height * 0.46;

      let bestCircle = null;
      let minDistanceToArc = Infinity;

      CIRCLES_REGISTRY.forEach(function (c) {
        const dom = circleDOM[c.id];
        if (!dom || !dom.hitProxy) return;

        const rect = dom.hitProxy.getBoundingClientRect();
        const circleCenterY = rect.top + rect.height / 2;
        const circleRadiusOnScreen = rect.height / 2;

        if (circleRadiusOnScreen <= 0) return;

        const distFromCenter = Math.abs(focalY - circleCenterY);
        const distToArc = Math.abs(distFromCenter - circleRadiusOnScreen);

        if (distToArc < minDistanceToArc) {
          minDistanceToArc = distToArc;
          bestCircle = c;
        }
      });

      if (bestCircle && minDistanceToArc <= 34) {
        const now = performance.now();
        if (bestCircle.id !== lastActiveCircleId && (now - lastChimeTime > 95)) {
          lastActiveCircleId = bestCircle.id;
          lastChimeTime = now;

          const st = state.circles[bestCircle.id];
          if (st) {
            st.motionEnergy = 1.0;
          }

          const dom = circleDOM[bestCircle.id];
          if (dom && dom.group) {
            dom.group.classList.add('circle-sounding');
            setTimeout(function () {
              dom.group.classList.remove('circle-sounding');
            }, 380);
          }

          const freq = (activeStyle.audio && activeStyle.audio.frequencies[bestCircle.id]) || 220;
          playRipplePulseSound(freq);
        }
      }
    }

    if (interactiveStage) {
      interactiveStage.addEventListener('scroll', function () {
        if (scrollRafId) cancelAnimationFrame(scrollRafId);
        scrollRafId = requestAnimationFrame(handleMobileAcousticScroll);
      }, { passive: true });

      interactiveStage.addEventListener('touchmove', function () {
        ensureAudioUnlocked();
      }, { passive: true });

      interactiveStage.addEventListener('touchstart', function () {
        ensureAudioUnlocked();
      }, { passive: true });
    }

    // Resize listener per aggiornare layout SVG e paginazione gallery al cambio breakpoint
    let lastIsMobile = isMobileViewport();
    window.addEventListener('resize', function () {
      const currentIsMobile = isMobileViewport();
      if (currentIsMobile === lastIsMobile) return;

      lastIsMobile = currentIsMobile;
      updateSvgLayout();

      if (state.portalOpen && state.activeSection === 'gallery') {
        state.currentGalleryTrioIndex = 0;
        renderPortalSection('gallery');
      }
    });

    function handleHistoryNavigation() {
      applyRouteFromLocation(URL_SYNC_MODE.NONE);
    }

    window.addEventListener('popstate', handleHistoryNavigation);
    window.addEventListener('hashchange', handleHistoryNavigation);

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        clearMobileScrub();
        handlePageBackgrounded(PAGE_BG_REASON.HIDDEN);
        return;
      }

      handlePageForegrounded();
    });

    window.addEventListener('blur', function () {
      clearMobileScrub();
      handlePageBackgrounded(PAGE_BG_REASON.BLUR);
    });

    window.addEventListener('pagehide', function () {
      clearMobileScrub();
      handlePageBackgrounded(PAGE_BG_REASON.PAGEHIDE);
    });
  }

  // -------------------------------------------------------------------------
  // EFFETTO COMPARSA INIZIALE DAL NULLA (SOLO AL PRIMO CARICAMENTO)
  // Dal cerchio più piccolo al più grande con movimento ondoso rapido e fluido
  // -------------------------------------------------------------------------
  function triggerInitialEmergenceIntro() {
    if (state.initialIntroStarted || state.initialIntroCompleted) return;
    state.initialIntroStarted = true;

    if (audioCtx && audioCtx.state === 'running') {
      state.introRippleAudioPlayed = true;
    }

    // Sequenza di comparsa rapida e ritmica dal cerchio più piccolo al più grande:
    // 1. Centro del Laboratorio (Fase 1 r=80) verso l'esterno (Fase 5 r=320)
    // 2. Menu circolari di destra dai più piccoli ai più grandi
    const emergenceSequence = [
      // Laboratorio Virtuale (dal nucleo più piccolo al più grande)
      { id: 'lab-c1', delay: 100 },  // Fase 1: r=80
      { id: 'lab-c2', delay: 220 },  // Fase 2: r=140
      { id: 'lab-c3', delay: 340 },  // Fase 3: r=200
      { id: 'lab-c4', delay: 460 },  // Fase 4: r=260
      { id: 'lab-c5', delay: 580 },  // Fase 5: r=320
      // Menu di destra (dai più piccoli ai più grandi)
      { id: 'part-c1', delay: 720 }, // Partner (r=65)
      { id: 'cred-c1', delay: 840 }, // Timeline (r=65)
      { id: 'part-c2', delay: 960 }, // Crediti (r=115)
      { id: 'cred-c2', delay: 1080 }, // Gallery (r=110)
      { id: 'part-c3', delay: 1200 }  // Pubblicazioni (r=165)
    ];

    emergenceSequence.forEach(function (step, idx) {
      setTimeout(function () {
        if (state.portalOpen) {
          revealAllCirclesImmediately();
          return;
        }

        const id = step.id;
        const dom = circleDOM[id];
        if (dom && dom.group) {
          dom.group.classList.remove('initial-hidden');
          dom.group.classList.add('circle-revealing', 'intro-pulse');
          setTimeout(function () {
            dom.group.classList.remove('intro-pulse', 'circle-revealing');
            dom.group.classList.add('circle-revealed');
          }, 420);
        }

        if (state.circles[id]) {
          state.circles[id].motionEnergy = 1.0;
        }

        const freq = activeStyle.audio.frequencies[id] || 220;
        playRipplePulseSound(freq);

        if (idx === emergenceSequence.length - 1) {
          state.initialIntroCompleted = true;
        }
      }, step.delay);
    });
  }

  // -------------------------------------------------------------------------
  // EFFETTO ESPANSIONE ACUSTICA CENTRIFUGA (PROPAGAZIONE SU TUTTI I MENU CIRCOLARI)
  // -------------------------------------------------------------------------
  function triggerIntroExpansionRipple() {
    if (audioCtx && audioCtx.state === 'running') {
      state.introRippleAudioPlayed = true;
    }
    // Sequenza rapida di propagazione a onde dal centro del Laboratorio verso l'esterno
    const propagationSequence = [
      { id: 'lab-c1', delay: 90 },
      { id: 'lab-c2', delay: 180 },
      { id: 'lab-c3', delay: 270 },
      { id: 'lab-c4', delay: 360 },
      { id: 'lab-c5', delay: 450 },
      { id: 'part-c1', delay: 550 },
      { id: 'cred-c1', delay: 630 },
      { id: 'part-c2', delay: 710 },
      { id: 'cred-c2', delay: 790 },
      { id: 'part-c3', delay: 870 }
    ];

    propagationSequence.forEach(function (step) {
      setTimeout(function () {
        if (state.portalOpen) return;
        const id = step.id;
        if (state.circles[id]) {
          state.circles[id].motionEnergy = 1.0;
        }
        const dom = circleDOM[id];
        if (dom && dom.group) {
          dom.group.classList.add('intro-pulse');
          setTimeout(function () {
            dom.group.classList.remove('intro-pulse');
          }, 400);
        }
        const freq = activeStyle.audio.frequencies[id] || 220;
        playRipplePulseSound(freq);
      }, step.delay);
    });
  }

  // -------------------------------------------------------------------------
  // AVVIO ALL'ONLOAD (PANORAMICA ONDE CONCENTRICHE INTERATTIVA)
  // -------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    attachUnlockListeners();
    initAudioPromptControls();
    initSoundscapePlayerControls();
    renderSvgScene();
    initBackHomeCircle();
    initPortalMediaCircle();
    initEventHandlers();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshAllCircleGaps);
    }

    requestAnimationFrame(mainAnimationLoop);

    // Gestione deep-link hash per apertura diretta e canonicalizzazione URL (es. #fase-1..#fase-5, #simulatore, #gallery)
    const initialRoute = parseRouteFromHash(window.location.hash);

    if (initialRoute.type === ROUTE_TYPE.SIMULATOR) {
      dismissAudioPrompt();
      revealAllCirclesImmediately();
      renderPortalLabPhase(0, PHASE_TRANSITION.IMMEDIATE, URL_SYNC_MODE.NONE);
      applyRouteFromLocation(URL_SYNC_MODE.REPLACE);
      return;
    }

    showAudioPromptOnLoad();

    if (initialRoute.type === ROUTE_TYPE.HOME) {
      renderPortalLabPhase(0, PHASE_TRANSITION.IMMEDIATE, URL_SYNC_MODE.NONE);
      updateDocumentTitle();
      return;
    }

    applyRouteFromLocation(URL_SYNC_MODE.REPLACE);
  });

  // Esposizione per navigazione e test
  window.openCircularPortal = openCircularPortal;
  window.closeCircularPortal = closeCircularPortal;
  window.openRoomSimulatorModal = openRoomSimulatorModal;
  window.openGalleryLightbox = openGalleryLightbox;
  window.closeGalleryLightbox = closeGalleryLightbox;

})();
