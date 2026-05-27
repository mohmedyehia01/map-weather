import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Header & Search
      'Weather ME': '🌤 Weather ME',
      'Search any city...': 'Search any city...',
      'Loading...': 'Loading...',

      // Main Weather Info
      Min: 'Min',
      Max: 'Max',
      MORE_DETAILS: 'MORE DETAILS',

      // Forecast Tabs & Charts
      today: 'TODAY',
      week: 'WEEK',
      month: 'MONTH',
      'Temperature Trend': '7-Day Temperature Trend',
      '7-Day Forecast': '7-Day Forecast',

      // Overview Cards
      Wind: 'WIND',
      Humidity: 'HUMIDITY',
      Visibility: 'VISIBILITY',
      Pressure: 'PRESSURE',
      'UV INDEX': 'UV INDEX',
      km_h: 'km/h',
      humidity_status: 'Relative Humidity',
      visibility_status: 'Clear Horizon',
      pressure_status: 'Atmospheric Pressure',

      // Weather Status Labels
      'Clear Sky': 'Clear Sky',
      'Partly Cloudy': 'Partly Cloudy',
      'Mainly Clear': 'Mainly Clear',
      Overcast: 'Overcast',
      Fog: 'Fog',
      Moderate: 'Moderate',
    },
  },
  ar: {
    translation: {
      // الهيدر والبحث
      'Weather ME': '🌤 طقس الشرق الأوسط',
      'Search any city...': 'ابحث عن مدينة...',
      'Loading...': 'جاري التحميل...',

      // معلومات الطقس الأساسية
      Min: 'الصغرى',
      Max: 'العظمى',
      MORE_DETAILS: 'مزيد من التفاصيل',

      // التوقعات والرسوم البيانية
      today: 'اليوم',
      week: 'الأسبوع',
      month: 'الشهر',
      'Temperature Trend': 'حركة الحرارة خلال 7 أيام',
      '7-Day Forecast': 'توقعات 7 أيام',

      // كروت البيانات الإضافية
      Wind: 'الرياح',
      Humidity: 'الرطوبة',
      Visibility: 'الرؤية',
      Pressure: 'الضغط الجوي',
      'UV INDEX': 'مؤشر UV',
      km_h: 'كم/س',
      humidity_status: 'الرطوبة النسبية',
      visibility_status: 'وضوح الأفق',
      pressure_status: 'الضغط الجوي السطحي',

      // حالات الطقس
      'Clear Sky': 'سماء صافية',
      'Partly Cloudy': 'غائم جزئياً',
      'Mainly Clear': 'صافٍ غالباً',
      Overcast: 'غائم كلياً',
      Fog: 'ضباب',
      Moderate: 'معتدل',
    },
  },
  it: {
    translation: {
      'Today is sunny with a light breeze...':
        'Oggi è soleggiato con una leggera brezza...',
      'Weather ME': '🌤 Meteo ME',
      'Search any city...': 'Cerca una città...',
      Min: 'Min',
      Max: 'Max',
      MORE_DETAILS: 'PIÙ DETTAGLI',
      today: 'OGGI',
      week: 'SETTIMANA',
      month: 'MESE',
      Wind: 'VENTO',
      Humidity: 'UMIDITÀ',
      'UV INDEX': 'INDICE UV',
      km_h: 'km/h',
      'Clear Sky': 'Cielo Sereno',
      'Partly Cloudy': 'Parzialmente Nuvoloso',
      Moderate: 'Moderato',
      cairo: 'Il Cairo',
      Alex: 'Alessandria',
      Aswan: 'Assuan',
      'Saudi Arabia': 'Arabia Saudita',
      dubai: 'Dubai',
      Lebanon: 'Libano',
      Moscow: 'Mosca',
      Seoul: 'Seul',
      Bangkok: 'Bangkok',
      Muscat: 'Mascate',
      'Kuwait City': 'Al Kuwait',
      Tehran: 'Teheran',
      Amman: 'Amman',
      'Amsterdam, Netherlands': 'Amsterdam, Paesi Bassi',
      'Baghdad, Iraq': 'Baghdad, Iraq',
      'Damascus, Syria': 'Damasco, Siria',
      'Rome, Italy': 'Roma, Italia',
      'Delhi, India': 'Delhi, India',
      'London, UK': 'Londra, Regno Unito',
      canada: 'Canada',
    },
  },
  tu: {
    translation: {
      'Weather ME': '🌤 Hava Durumu ME',
      'Search any city...': 'Bir şehir ara...',
      Min: 'Min',
      Max: 'Maks',
      MORE_DETAILS: 'DAHA FAZLA DETAY',
      today: 'BUGÜN',
      week: 'HAFTA',
      month: 'AY',
      Wind: 'RÜZGAR',
      Humidity: 'NEM',
      'UV INDEX': 'UV İNDEKSİ',
      km_h: 'km/sa',
      'Clear Sky': 'Açık Gökyüzü',
      'Partly Cloudy': 'Parçalı Bulutlu',
      Moderate: 'Orta',
    },
  },
  fr: {
    translation: {
      'Today is sunny with a light breeze':
        "Aujourd'hui est ensoleillé avec une légère brise...",
      'Weather ME': '🌤 Météo ME',
      'Search any city...': 'Rechercher une ville...',
      Min: 'Min',
      Max: 'Max',
      MORE_DETAILS: 'PLUS DE DÉTAILS',
      today: "AUJOURD'HUI",
      week: 'SEMAINE',
      month: 'MOIS',
      Wind: 'VENT',
      Humidity: 'HUMIDITÉ',
      'UV INDEX': 'INDICE UV',
      km_h: 'km/h',
      'Clear Sky': 'Ciel Dégagé',
      'Partly Cloudy': 'Partiellement Nuageux',
      Moderate: 'Modéré',
    },
  },
  es: {
    translation: {
      'Today is sunny with a light breeze...':
        'Hoy está soleado con una ligera brisa...',
      'Weather ME': '🌤 Clima ME',
      'Search any city...': 'Buscar ciudad...',
      Min: 'Mín',
      Max: 'Máx',
      MORE_DETAILS: 'MÁS DETALLES',
      today: 'HOY',
      week: 'SEMANA',
      month: 'MES',
      Wind: 'VIENTO',
      Humidity: 'HUMEDAD',
      UV_INDEX: 'ÍNDICE UV',
      km_h: 'km/h',
      'Clear Sky': 'Cielo Despejado',
      'Partly Cloudy': 'Parcialmente Nublado',
      Moderate: 'Moderado',
    },
  },
  de: {
    translation: {
      'Today is sunny with a light breeze':
        'Heute ist es sonnig mit einer leichten Brise...',
      'Weather ME': '🌤 Wetter ME',
      'Search any city...': 'Stadt suchen...',
      Min: 'Min',
      Max: 'Max',
      MORE_DETAILS: 'MEHR DETAILS',
      today: 'HEUTE',
      week: 'WOCHE',
      month: 'MONAT',
      Wind: 'WIND',
      Humidity: 'FEUCHTIGKEIT',
      'UV INDEX': 'UV-INDEX',
      km_h: 'km/h',
      'Clear Sky': 'Klarer Himmel',
      'Partly Cloudy': 'Teilweise Bewölkt',
      Moderate: 'Mäßig',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
