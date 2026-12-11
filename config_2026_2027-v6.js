/**
 * ============================================================================
 * FITXER DE CONFIGURACIÓ DE PARÀMETRES - CONVOCATÒRIA 2026/2027
 * Direcció General d'Esports - Govern de les Illes Balears
 * ============================================================================
 * Fitxer extern d'ajusts administratius. Permet actualitzar imports, tarifes,
 * límits de PAX, esports, categories i la ruta del logotip institucional sense
 * necessitat de modificar el codi font dels fitxers HTML (públic ni admin).
 * ============================================================================
 */

const CONFIG_CONVOCATORIA = {
  // --------------------------------------------------------------------------
  // 1. IDENTIFICACIÓ GENERAL I LOGOTIP INSTITUCIONAL
  // --------------------------------------------------------------------------
  temporada: "2026/2027",
  bdns: "935640",
  titol: "Ajuts als clubs esportius de les Illes Balears per als trasllats a competicions de categoria nacional i campionats d'Europa",
  periodeInici: "2026-08-01",
  periodeFi: "2027-07-31",

  // Períodes de justificació i marges de dates admesos (Apartats 7.1.1 i 13)
  periodes: {
    P1: {
      etiqueta: "Despeses 01/08/2026 – 31/12/2026 (Presentació: 11/01/2027 – 29/01/2027)",
      inici: "2026-08-01",
      fi: "2026-12-31"
    },
    P2: {
      etiqueta: "Despeses 01/01/2027 – 31/07/2027 (Presentació: 1 mes des del darrer partit)",
      inici: "2027-01-01",
      fi: "2027-07-31"
    }
  },
  margeDiesCompeticioInici: 3,  // Dies de marge abans de l'inici del període per a dates de competició
  margeDiesCompeticioFinal: 3,  // Dies de marge després del final del període per a dates de competició
  margeDiesFacturaInici: 30,    // Dies de marge abans de l'inici del període per a dates de factura
  margeDiesFacturaFinal: 30,    // Dies de marge després del final del període per a dates de factura

  // Ruta del fitxer d'imatge del logotip al mateix directori (ex: "logo_dge.png").
  // Si es deixa buit ("") o el fitxer no es troba al servidor, l'aplicació
  // mostrarà automàticament l'escut vectorial institucional per defecte.
  logoArchivo: "logo_dge.png",

  // --------------------------------------------------------------------------
  // 2. MÒDULS ECONÒMICS NACIONALS (EN EUROS) - Apartats 11.3, 11.4 i 11.5
  // --------------------------------------------------------------------------
  moduls: {
    manutencioSensePernocta: 26.67, // Anada i tornada el mateix dia
    manutencioAmbPernocta: 53.34,   // Per cada nit al destí
    transportTerrestre: 20.00,      // Per esportista/tècnic fora de l'illa d'origen
    entrenaments: 26.67             // Per jornada de lliga regular (només categoria absoluta)
  },

  // --------------------------------------------------------------------------
  // 3. LÍMITS PER A CAMPIONATS D'EUROPA FORA D'ESPANYA - Apartat 11.7.A.5
  // --------------------------------------------------------------------------
  europa: {
    maxViatgePerPax: 400.00,            // 100% del cost del bitllet fins a 400 €/PAX
    maxAllotjamentManutencioNit: 95.00, // 100% del cost fins a 95 €/nit/PAX
    maxNitsPartitUnic: 2,              // Enfrontament amb un sol equip
    maxNitsConcentracio: 5             // Sistema de competició en concentració
  },

  // --------------------------------------------------------------------------
  // 4. TAULA 1: PAX MÀXIM BASE PER ESPORT (ESPORTISTES + TÈCNICS) - Apartat 11.1
  // --------------------------------------------------------------------------
  paxBaseEsport: {
    "ATLETISME": 22, // Nota: Divisió d'Honor passa a 44 automàticament mitjançant paxOverride
    "BÀDMINTON": 8,
    "BILLAR": 8,
    "BITLLES": 8,
    "CICLISME": 8,
    "ESCACS": 5,
    "GIMNÀSTICA ARTÍSTICA FEMENINA": 10,
    "GIMNÀSTICA ARTÍSTICA MASCULINA": 6,
    "GIMNÀSTICA RÍTMICA": 8,
    "HALTEROFÍLIA": 6,
    "JUDO": 11,
    "NATACIÓ": 13,
    "PÀDEL": 16,
    "PENTATLÓ MODERN MASCULÍ O FEMENÍ": 5,
    "PENTATLÓ MODERN MIXT": 7,
    "PETANCA": 8,
    "TENNIS TAULA": 6,
    "TIR AMB ARC": 5,
    "BÀSQUET": 13,
    "FUTBOL": 19,
    "FUTBOL PLATJA": 13,
    "FUTBOL SALA": 15,
    "FUTBOL AMERICÀ": 31,
    "HANDBOL": 15,
    "HOQUEI LÍNIA": 15,
    "RUGBI": 23,
    "VOLEIBOL": 15,
    "VOLEIBOL PLATJA": 9,
    "WATERPOLO": 14
  },

  // --------------------------------------------------------------------------
  // 5. TAULA 2: TARIFES D'ANADA I TORNADA PER ORIGEN I DESTÍ (€) - Apartat 11.2.2
  // Nota: Formentera utilitza les mateixes tarifes d'avió que Eivissa.
  // --------------------------------------------------------------------------
  tarifesTransport: {
    "EIVISSA": {
      "ALACANT (vaixell)": 23, "BARCELONA (vaixell)": 23, "DÉNIA (vaixell)": 23, "VALÈNCIA (vaixell)": 23,
      "VALÈNCIA (avió)": 55, "MADRID": 55, "BARCELONA (avió)": 55, "ALACANT (avió)": 55, "SEVILLA": 55,
      "BILBAO": 75, "SARAGOSSA": 75, "SANTIAGO": 75,
      "MÀLAGA": 95, "GRANADA": 95, "GRAN CANÀRIA": 95,
      "LA CORUNYA": 120, "OVIEDO": 120, "TENERIFE": 120, "MELILLA": 120
    },
    "MALLORCA": {
      "ALACANT (vaixell)": 23, "BARCELONA (vaixell)": 23, "DÉNIA (vaixell)": 23, "VALÈNCIA (vaixell)": 23,
      "VALÈNCIA (avió)": 55, "BARCELONA (avió)": 55, "MÀLAGA": 55, "ALACANT (avió)": 55,
      "SARAGOSSA": 55, "MADRID": 55, "GRANADA": 55, "BILBAO": 55,
      "SANTIAGO": 75, "SEVILLA": 75, "OVIEDO": 75, "LA CORUNYA": 75,
      "GRAN CANÀRIA": 120, "TENERIFE": 120, "MELILLA": 120
    },
    "MENORCA": {
      "ALACANT (vaixell)": 23, "BARCELONA (vaixell)": 23, "DÉNIA (vaixell)": 23, "VALÈNCIA (vaixell)": 23,
      "VALÈNCIA (avió)": 75, "BARCELONA (avió)": 75, "ALACANT (avió)": 75, "MADRID": 75, "SARAGOSSA": 75,
      "LA CORUNYA": 95, "SANTIAGO": 95, "GRANADA": 95, "BILBAO": 95, "SEVILLA": 95, "MÀLAGA": 95,
      "OVIEDO": 120, "MELILLA": 120, "GRAN CANÀRIA": 120, "TENERIFE": 120
    }
  },

  // --------------------------------------------------------------------------
  // 6. EQUIVALÈNCIES D'ALTRES DESTINACIONS EN AVIÓ - Apartat 11.2.2.C
  // --------------------------------------------------------------------------
  equivalenciesDestins: {
    "ALBACETE / MÚRCIA -> ALACANT": "ALACANT (avió)",
    "CÒRDOVA / BADAJOZ / XERÈS -> SEVILLA": "SEVILLA",
    "ALMERIA -> GRANADA": "GRANADA",
    "VIGO -> SANTIAGO": "SANTIAGO",
    "LLEÓ -> OVIEDO": "OVIEDO",
    "BURGOS / LOGRONYO / VITÒRIA / PAMPLONA / SANT SEBASTIÀ / SANTANDER -> BILBAO": "BILBAO",
    "GIRONA / REUS -> BARCELONA": "BARCELONA (avió)",
    "VALLADOLID / SALAMANCA -> MADRID": "MADRID",
    "OSCA -> SARAGOSSA": "SARAGOSSA",
    "CEUTA -> MELILLA": "MELILLA",
    "EL HIERRO / LA GOMERA / LA PALMA -> TENERIFE": "TENERIFE",
    "FUERTEVENTURA / LANZAROTE -> GRAN CANÀRIA": "GRAN CANÀRIA"
  },

  // --------------------------------------------------------------------------
  // 7. CATÀLEG D'ESPORTS, SEXES I CATEGORIES SUBVENCIONABLES - Apartat 1.5
  // nivell: 1 = 1a cat (+2 PAX tècnics), 2 = 2a cat (+1 PAX tècnic), 3 = 3a cat (0 PAX)
  // --------------------------------------------------------------------------
  categories: [
    // INDIVIDUALS
    { grup: "INDIVIDUALS", esport: "ATLETISME", nom: "Atletisme femení i masculí", categoria: "Divisió d'honor", nivell: 1, juvenil: false, paxOverride: 44 },
    { grup: "INDIVIDUALS", esport: "ATLETISME", nom: "Atletisme femení i masculí", categoria: "Primera divisió", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "ATLETISME", nom: "Atletisme femení i masculí", categoria: "Segona divisió", nivell: 3, juvenil: false },

    { grup: "INDIVIDUALS", esport: "BÀDMINTON", nom: "Bàdminton", categoria: "Divisió d'Honor - Top 10 Iberdrola", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "BÀDMINTON", nom: "Bàdminton", categoria: "Primera or", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "BÀDMINTON", nom: "Bàdminton", categoria: "Primera plata", nivell: 3, juvenil: false },

    { grup: "INDIVIDUALS", esport: "BILLAR", nom: "Billar", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "BILLAR", nom: "Billar", categoria: "Primera divisió", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "BILLAR", nom: "Billar", categoria: "Segona divisió", nivell: 3, juvenil: false },

    { grup: "INDIVIDUALS", esport: "BITLLES", nom: "Bitlles", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "BITLLES", nom: "Bitlles", categoria: "Primera divisió", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "BITLLES", nom: "Bitlles", categoria: "Segona divisió", nivell: 3, juvenil: false },

    { grup: "INDIVIDUALS", esport: "CICLISME", nom: "Ciclisme", categoria: "Copa d'Espanya de ciclisme en ruta sènior sub-23", nivell: 1, juvenil: false },

    { grup: "INDIVIDUALS", esport: "ESCACS", nom: "Escacs", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "ESCACS", nom: "Escacs", categoria: "Primera divisió", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "ESCACS", nom: "Escacs", categoria: "Segona divisió", nivell: 3, juvenil: false },

    { grup: "INDIVIDUALS", esport: "GIMNÀSTICA ARTÍSTICA FEMENINA", nom: "Gimnàstica artística femenina", categoria: "Primera divisió (Lliga Iberdrola)", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "GIMNÀSTICA ARTÍSTICA FEMENINA", nom: "Gimnàstica artística femenina", categoria: "Segona divisió", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "GIMNÀSTICA ARTÍSTICA FEMENINA", nom: "Gimnàstica artística femenina", categoria: "Tercera divisió", nivell: 3, juvenil: false },
    { grup: "INDIVIDUALS", esport: "GIMNÀSTICA RÍTMICA", nom: "Gimnàstica rítmica", categoria: "Primera divisió (Lliga Iberdrola) / 1a Cat.", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "GIMNÀSTICA RÍTMICA", nom: "Gimnàstica rítmica", categoria: "Segona divisió", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "GIMNÀSTICA RÍTMICA", nom: "Gimnàstica rítmica", categoria: "Tercera divisió", nivell: 3, juvenil: false },
    { grup: "INDIVIDUALS", esport: "GIMNÀSTICA ARTÍSTICA MASCULINA", nom: "Gimnàstica artística masculina", categoria: "Categoria absoluta", nivell: 1, juvenil: false },

    { grup: "INDIVIDUALS", esport: "HALTEROFÍLIA", nom: "Halterofília femenina i masculina", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "HALTEROFÍLIA", nom: "Halterofília femenina i masculina", categoria: "Primera divisió", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "HALTEROFÍLIA", nom: "Halterofília femenina i masculina", categoria: "Segona divisió", nivell: 3, juvenil: false },

    { grup: "INDIVIDUALS", esport: "JUDO", nom: "Judo femení", categoria: "Primera divisió", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "JUDO", nom: "Judo masculí", categoria: "Primera divisió", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "JUDO", nom: "Judo masculí", categoria: "Segona divisió", nivell: 2, juvenil: false },

    { grup: "INDIVIDUALS", esport: "NATACIÓ", nom: "Natació femení i masculí", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "NATACIÓ", nom: "Natació femení i masculí", categoria: "Primera divisió", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "NATACIÓ", nom: "Natació femení i masculí", categoria: "Segona divisió", nivell: 3, juvenil: false },

    { grup: "INDIVIDUALS", esport: "PÀDEL", nom: "Pàdel femení i masculí", categoria: "Primera categoria", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "PÀDEL", nom: "Pàdel femení i masculí", categoria: "Segona categoria", nivell: 2, juvenil: false },

    { grup: "INDIVIDUALS", esport: "PETANCA", nom: "Petanca femení", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "PETANCA", nom: "Petanca masculí", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "PETANCA", nom: "Petanca masculí", categoria: "Primera divisió", nivell: 2, juvenil: false },

    { grup: "INDIVIDUALS", esport: "TENNIS TAULA", nom: "Tennis taula femení i masculí", categoria: "Superdivisió", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "TENNIS TAULA", nom: "Tennis taula femení i masculí", categoria: "Divisió d'honor", nivell: 2, juvenil: false },
    { grup: "INDIVIDUALS", esport: "TENNIS TAULA", nom: "Tennis taula femení i masculí", categoria: "Primera divisió", nivell: 3, juvenil: false },

    { grup: "INDIVIDUALS", esport: "TIR AMB ARC", nom: "Tir amb arc", categoria: "Categoria absoluta", nivell: 1, juvenil: false },

    { grup: "INDIVIDUALS", esport: "PENTATLÓ MODERN MASCULÍ O FEMENÍ", nom: "Pentatló modern masculí o femení", categoria: "Primera divisió", nivell: 1, juvenil: false },
    { grup: "INDIVIDUALS", esport: "PENTATLÓ MODERN MIXT", nom: "Pentatló modern mixt", categoria: "Primera divisió", nivell: 1, juvenil: false },

    // COL·LECTIUS
    { grup: "COL·LECTIUS", esport: "BÀSQUET", nom: "Bàsquet femení", categoria: "Lliga femenina ENDESA", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "BÀSQUET", nom: "Bàsquet femení", categoria: "Lliga Challenge", nivell: 2, juvenil: false },
    { grup: "COL·LECTIUS", esport: "BÀSQUET", nom: "Bàsquet femení", categoria: "Lliga femenina 2", nivell: 3, juvenil: false },

    { grup: "COL·LECTIUS", esport: "BÀSQUET", nom: "Bàsquet masculí", categoria: "Primera FEB", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "BÀSQUET", nom: "Bàsquet masculí", categoria: "Segona FEB", nivell: 2, juvenil: false },
    { grup: "COL·LECTIUS", esport: "BÀSQUET", nom: "Bàsquet masculí", categoria: "Tercera FEB", nivell: 3, juvenil: false },

    { grup: "COL·LECTIUS", esport: "FUTBOL AMERICÀ", nom: "Futbol americà masculí", categoria: "Sèrie A", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "FUTBOL AMERICÀ", nom: "Futbol americà masculí", categoria: "Sèrie B", nivell: 2, juvenil: false },

    { grup: "COL·LECTIUS", esport: "FUTBOL", nom: "Futbol masculí", categoria: "Primera RFEF", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "FUTBOL", nom: "Futbol masculí", categoria: "Segona RFEF", nivell: 2, juvenil: false },

    { grup: "COL·LECTIUS", esport: "FUTBOL", nom: "Futbol femení", categoria: "Primera RFEF FUTFEM", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "FUTBOL", nom: "Futbol femení", categoria: "Segona RFEF FUTFEM", nivell: 2, juvenil: false },

    { grup: "COL·LECTIUS", esport: "FUTBOL PLATJA", nom: "Futbol platja femení i masculí", categoria: "Primera divisió", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "FUTBOL PLATJA", nom: "Futbol platja femení i masculí", categoria: "Segona divisió", nivell: 2, juvenil: false },

    { grup: "COL·LECTIUS", esport: "FUTBOL SALA", nom: "Futbol sala femení", categoria: "RFEF Futsal Femení", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "FUTBOL SALA", nom: "Futbol sala femení", categoria: "Segona RFEF Futsal femení", nivell: 2, juvenil: false },

    { grup: "COL·LECTIUS", esport: "FUTBOL SALA", nom: "Futbol sala masculí", categoria: "Liga Prime Futsal", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "FUTBOL SALA", nom: "Futbol sala masculí", categoria: "Segona RFEF Futsal", nivell: 2, juvenil: false },
    { grup: "COL·LECTIUS", esport: "FUTBOL SALA", nom: "Futbol sala masculí", categoria: "Segona divisió B Futsal", nivell: 3, juvenil: false },

    { grup: "COL·LECTIUS", esport: "HANDBOL", nom: "Handbol femení", categoria: "Divisió d'honor (Liga Guerreras Iberdrola)", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "HANDBOL", nom: "Handbol femení", categoria: "Divisió d'honor or", nivell: 2, juvenil: false },
    { grup: "COL·LECTIUS", esport: "HANDBOL", nom: "Handbol femení", categoria: "Divisió d'honor plata", nivell: 3, juvenil: false },

    { grup: "COL·LECTIUS", esport: "HANDBOL", nom: "Handbol masculí", categoria: "Divisió d'honor plata", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "HANDBOL", nom: "Handbol masculí", categoria: "Primera Divisió", nivell: 2, juvenil: false },

    { grup: "COL·LECTIUS", esport: "HOQUEI LÍNIA", nom: "Hoquei línia femení", categoria: "Elit femenina", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "HOQUEI LÍNIA", nom: "Hoquei línia femení", categoria: "Or femení", nivell: 2, juvenil: false },

    { grup: "COL·LECTIUS", esport: "HOQUEI LÍNIA", nom: "Hoquei línia masculí", categoria: "Elit masculí", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "HOQUEI LÍNIA", nom: "Hoquei línia masculí", categoria: "Or masculí", nivell: 2, juvenil: false },
    { grup: "COL·LECTIUS", esport: "HOQUEI LÍNIA", nom: "Hoquei línia masculí", categoria: "Plata masculí", nivell: 3, juvenil: false },

    { grup: "COL·LECTIUS", esport: "RUGBI", nom: "Rugbi femení", categoria: "Divisió d'honor - Lliga Iberdrola", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "RUGBI", nom: "Rugbi femení", categoria: "Divisió d'honor B", nivell: 2, juvenil: false },

    { grup: "COL·LECTIUS", esport: "RUGBI", nom: "Rugbi masculí", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "RUGBI", nom: "Rugbi masculí", categoria: "Divisió d'honor elit masculina", nivell: 2, juvenil: false },
    { grup: "COL·LECTIUS", esport: "RUGBI", nom: "Rugbi masculí", categoria: "Divisió d'honor B", nivell: 3, juvenil: false },

    { grup: "COL·LECTIUS", esport: "VOLEIBOL", nom: "Voleibol femení i masculí", categoria: "Superlliga", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "VOLEIBOL", nom: "Voleibol femení i masculí", categoria: "Superlliga 2", nivell: 2, juvenil: false },
    { grup: "COL·LECTIUS", esport: "VOLEIBOL", nom: "Voleibol femení i masculí", categoria: "Primera divisió", nivell: 3, juvenil: false },

    { grup: "COL·LECTIUS", esport: "VOLEIBOL PLATJA", nom: "Voleibol platja femení i masculí", categoria: "Primera divisió", nivell: 1, juvenil: false },

    { grup: "COL·LECTIUS", esport: "WATERPOLO", nom: "Waterpolo femení", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "WATERPOLO", nom: "Waterpolo femení", categoria: "Primera divisió", nivell: 2, juvenil: false },

    { grup: "COL·LECTIUS", esport: "WATERPOLO", nom: "Waterpolo masculí", categoria: "Divisió d'honor", nivell: 1, juvenil: false },
    { grup: "COL·LECTIUS", esport: "WATERPOLO", nom: "Waterpolo masculí", categoria: "Primera divisió", nivell: 2, juvenil: false },
    { grup: "COL·LECTIUS", esport: "WATERPOLO", nom: "Waterpolo masculí", categoria: "Segona divisió", nivell: 3, juvenil: false },

    // JUVENILS
    { grup: "JUVENILS", esport: "FUTBOL", nom: "Futbol masculí (Juvenil)", categoria: "Divisió d'honor juvenil", nivell: 1, juvenil: true },
    { grup: "JUVENILS", esport: "FUTBOL SALA", nom: "Futbol sala masculí (Juvenil)", categoria: "Divisió d'honor juvenil", nivell: 1, juvenil: true }
  ]
};
