// بيانات نقاط الإنترنت في قطاع غزة
export const internetPoints = [
  // غزة
  {
    id: 1,
    name: 'مركز الشباب - خان يونس',
    nameEn: 'Youth Center - Khan Younis',
    lat: 31.3469,
    lng: 34.3063,
    type: 'wifi',
    coverage: 'excellent',
    provider: 'youth',
    description: 'نقطة واي فاي مجانية في مركز الشباب',
    descriptionEn: 'Free Wi-Fi point at the Youth Center',
    hours: '8:00 - 22:00',
    contact: '+970 8 123 4567'
  },
  {
    id: 2,
    name: 'مقهى النت - غزة',
    nameEn: 'Internet Cafe - Gaza',
    lat: 31.5017,
    lng: 34.4668,
    type: 'wifi',
    coverage: 'medium',
    provider: 'private',
    description: 'مقهى إنترنت مع خدمة واي فاي',
    descriptionEn: 'Internet cafe with Wi-Fi service',
    hours: '9:00 - 24:00',
    contact: '+970 8 234 5678'
  },
  {
    id: 3,
    name: 'شبكة ميش - جباليا',
    nameEn: 'Mesh Network - Jabalia',
    lat: 31.5314,
    lng: 34.4896,
    type: 'mesh',
    coverage: 'excellent',
    provider: 'organization',
    description: 'شبكة ميش تغطي منطقة جباليا',
    descriptionEn: 'Mesh network covering Jabalia area',
    hours: '24/7',
    contact: '+970 8 345 6789'
  },
  {
    id: 4,
    name: 'ستارلينك - رفح',
    nameEn: 'Starlink - Rafah',
    lat: 31.2889,
    lng: 34.2533,
    type: 'starlink',
    coverage: 'excellent',
    provider: 'organization',
    description: 'نقطة ستارلينك في رفح',
    descriptionEn: 'Starlink point in Rafah',
    hours: '24/7',
    contact: '+970 8 456 7890'
  },
  // نقاط إضافية
  {
    id: 5,
    name: 'مكتبة البلدية - غزة',
    nameEn: 'Municipal Library - Gaza',
    lat: 31.5000,
    lng: 34.4500,
    type: 'wifi',
    coverage: 'excellent',
    provider: 'organization',
    description: 'واي فاي مجاني في مكتبة البلدية',
    descriptionEn: 'Free Wi-Fi at Municipal Library',
    hours: '8:00 - 16:00',
    contact: '+970 8 567 8901'
  },
  {
    id: 6,
    name: 'مركز التدريب - دير البلح',
    nameEn: 'Training Center - Deir al-Balah',
    lat: 31.4167,
    lng: 34.3500,
    type: 'wifi',
    coverage: 'medium',
    provider: 'youth',
    description: 'مركز تدريب مع خدمة إنترنت',
    descriptionEn: 'Training center with internet service',
    hours: '9:00 - 17:00',
    contact: '+970 8 678 9012'
  },
  {
    id: 7,
    name: 'شبكة المجتمع - بيت حانون',
    nameEn: 'Community Network - Beit Hanoun',
    lat: 31.5400,
    lng: 34.5200,
    type: 'mesh',
    coverage: 'medium',
    provider: 'youth',
    description: 'شبكة مجتمعية في بيت حانون',
    descriptionEn: 'Community network in Beit Hanoun',
    hours: '24/7',
    contact: '+970 8 789 0123'
  },
  {
    id: 8,
    name: 'نقطة الطوارئ - الشجاعية',
    nameEn: 'Emergency Point - Shuja\'iyya',
    lat: 31.5100,
    lng: 34.4800,
    type: 'terrestrial',
    coverage: 'weak',
    provider: 'organization',
    description: 'نقطة اتصال للطوارئ',
    descriptionEn: 'Emergency communication point',
    hours: '24/7',
    contact: '+970 8 890 1234'
  },
  {
    id: 9,
    name: 'مقهى الطلاب - الجامعة الإسلامية',
    nameEn: 'Students Cafe - Islamic University',
    lat: 31.4500,
    lng: 34.4000,
    type: 'wifi',
    coverage: 'excellent',
    provider: 'private',
    description: 'مقهى للطلاب مع واي فاي سريع',
    descriptionEn: 'Students cafe with fast Wi-Fi',
    hours: '7:00 - 23:00',
    contact: '+970 8 901 2345'
  },
  {
    id: 10,
    name: 'مركز الإعلام - غزة',
    nameEn: 'Media Center - Gaza',
    lat: 31.5050,
    lng: 34.4600,
    type: 'starlink',
    coverage: 'excellent',
    provider: 'organization',
    description: 'مركز إعلامي مع اتصال ستارلينك',
    descriptionEn: 'Media center with Starlink connection',
    hours: '24/7',
    contact: '+970 8 012 3456'
  }
]

// مناطق البحث المتاحة
export const searchAreas = [
  { name: 'غزة', nameEn: 'Gaza', lat: 31.5017, lng: 34.4668 },
  { name: 'خان يونس', nameEn: 'Khan Younis', lat: 31.3469, lng: 34.3063 },
  { name: 'رفح', nameEn: 'Rafah', lat: 31.2889, lng: 34.2533 },
  { name: 'دير البلح', nameEn: 'Deir al-Balah', lat: 31.4167, lng: 34.3500 },
  { name: 'جباليا', nameEn: 'Jabalia', lat: 31.5314, lng: 34.4896 },
  { name: 'بيت حانون', nameEn: 'Beit Hanoun', lat: 31.5400, lng: 34.5200 },
  { name: 'الشجاعية', nameEn: 'Shuja\'iyya', lat: 31.5100, lng: 34.4800 },
  { name: 'النصيرات', nameEn: 'Nuseirat', lat: 31.4333, lng: 34.3833 },
  { name: 'المغازي', nameEn: 'Maghazi', lat: 31.4167, lng: 34.3667 },
  { name: 'البريج', nameEn: 'Bureij', lat: 31.4000, lng: 34.3500 }
]

// دالة للبحث عن أقرب نقطة إنترنت
export const findNearestPoint = (userLat, userLng) => {
  let nearestPoint = null
  let minDistance = Infinity

  internetPoints.forEach(point => {
    const distance = calculateDistance(userLat, userLng, point.lat, point.lng)
    if (distance < minDistance) {
      minDistance = distance
      nearestPoint = { ...point, distance }
    }
  })

  return nearestPoint
}

// دالة حساب المسافة بين نقطتين
export const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371 // نصف قطر الأرض بالكيلومتر
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLng/2) * Math.sin(dLng/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

// دالة البحث في المناطق
export const searchArea = (query, language = 'ar') => {
  const searchTerm = query.toLowerCase().trim()
  return searchAreas.filter(area => {
    const name = language === 'ar' ? area.name : area.nameEn
    return name.toLowerCase().includes(searchTerm)
  })
}

