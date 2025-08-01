import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// إصلاح أيقونات Leaflet الافتراضية
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// أيقونات مخصصة لأنواع الاتصال المختلفة
const createCustomIcon = (type, color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        color: white;
        font-weight: bold;
      ">
        ${type === 'wifi' ? 'W' : type === 'mesh' ? 'M' : type === 'starlink' ? 'S' : 'T'}
      </div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -13]
  })
}

// ألوان أنواع الاتصال
const connectionColors = {
  wifi: '#22c55e',      // أخضر
  mesh: '#3b82f6',      // أزرق
  starlink: '#8b5cf6',  // بنفسجي
  terrestrial: '#f59e0b' // برتقالي
}

// مكون لتحديث موضع الخريطة
function MapUpdater({ center, zoom }) {
  const map = useMap()
  
  useEffect(() => {
    if (center) {
      map.setView(center, zoom)
    }
  }, [center, zoom, map])
  
  return null
}

// مكون لإضافة أيقونة الموقع الحالي
function UserLocationMarker({ position }) {
  const userIcon = L.divIcon({
    className: 'user-location-marker',
    html: `
      <div style="
        background-color: #ef4444;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        animation: pulse 2s infinite;
      "></div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  })

  if (!position) return null

  return (
    <Marker position={[position.lat, position.lng]} icon={userIcon}>
      <Popup>
        <div className="text-center">
          <strong>موقعك الحالي</strong>
        </div>
      </Popup>
    </Marker>
  )
}

function InteractiveMap({ internetPoints, userLocation, selectedPoint, onPointSelect, language }) {
  const mapRef = useRef()
  
  // إحداثيات قطاع غزة (المركز)
  const gazaCenter = [31.4167, 34.3333]
  const defaultZoom = 11

  // تحديد المركز والتكبير بناءً على النقطة المحددة أو موقع المستخدم
  const getMapCenter = () => {
    if (selectedPoint) {
      return [selectedPoint.lat, selectedPoint.lng]
    }
    if (userLocation) {
      return [userLocation.lat, userLocation.lng]
    }
    return gazaCenter
  }

  const getMapZoom = () => {
    if (selectedPoint || userLocation) {
      return 15
    }
    return defaultZoom
  }

  // ترجمات للنصوص
  const translations = {
    ar: {
      connectionType: 'نوع الاتصال',
      coverage: 'مستوى التغطية',
      provider: 'مزود الخدمة',
      wifi: 'واي فاي',
      mesh: 'شبكة ميش',
      starlink: 'ستارلينك',
      terrestrial: 'بث أرضي',
      weak: 'ضعيف',
      medium: 'متوسط',
      excellent: 'ممتاز',
      youth: 'حملة شبابية',
      private: 'جهة خاصة',
      organization: 'منظمة'
    },
    en: {
      connectionType: 'Connection Type',
      coverage: 'Coverage Level',
      provider: 'Service Provider',
      wifi: 'Wi-Fi',
      mesh: 'Mesh Network',
      starlink: 'Starlink',
      terrestrial: 'Terrestrial',
      weak: 'Weak',
      medium: 'Medium',
      excellent: 'Excellent',
      youth: 'Youth Campaign',
      private: 'Private Entity',
      organization: 'Organization'
    }
  }

  const t = translations[language]

  return (
    <div className="h-full w-full relative">
      <style jsx>{`
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.7;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
      
      <MapContainer
        center={gazaCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        {/* طبقة الخريطة المظلمة */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          subdomains="abcd"
          maxZoom={19}
        />
        
        {/* تحديث موضع الخريطة */}
        <MapUpdater center={getMapCenter()} zoom={getMapZoom()} />
        
        {/* موقع المستخدم */}
        <UserLocationMarker position={userLocation} />
        
        {/* نقاط الإنترنت */}
        {internetPoints.map((point) => (
          <Marker
            key={point.id}
            position={[point.lat, point.lng]}
            icon={createCustomIcon(point.type, connectionColors[point.type])}
            eventHandlers={{
              click: () => onPointSelect(point)
            }}
          >
            <Popup>
              <div className="min-w-[250px] p-2">
                <h3 className="font-bold text-lg mb-2">
                  {language === 'ar' ? point.name : point.nameEn}
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <strong>{t.connectionType}:</strong> 
                    <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                      {t[point.type]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <strong>{t.coverage}:</strong> 
                    <span className={`px-2 py-1 rounded text-xs ${
                      point.coverage === 'excellent' ? 'bg-green-100 text-green-800' :
                      point.coverage === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {t[point.coverage]}
                    </span>
                  </div>
                  <div>
                    <strong>{t.provider}:</strong> {t[point.provider]}
                  </div>
                  {point.hours && (
                    <div className="flex items-center gap-1">
                      <strong>⏰</strong> {point.hours}
                    </div>
                  )}
                  {point.contact && (
                    <div className="flex items-center gap-1">
                      <strong>📞</strong> {point.contact}
                    </div>
                  )}
                  {point.description && (
                    <div className="mt-2 p-2 bg-gray-50 rounded text-gray-700 text-xs">
                      {language === 'ar' ? point.description : point.descriptionEn}
                    </div>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {/* مفتاح الألوان المحسن */}
      <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-4 shadow-lg max-w-xs">
        <h4 className="font-semibold text-sm mb-3 text-foreground flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded-full"></div>
          {language === 'ar' ? 'أنواع الاتصال' : 'Connection Types'}
        </h4>
        <div className="space-y-2 text-xs">
          {Object.entries(connectionColors).map(([type, color]) => (
            <div key={type} className="flex items-center gap-3 p-1 rounded hover:bg-accent/50 transition-colors">
              <div
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-white font-bold text-[8px]"
                style={{ backgroundColor: color }}
              >
                {type === 'wifi' ? 'W' : type === 'mesh' ? 'M' : type === 'starlink' ? 'S' : 'T'}
              </div>
              <span className="text-muted-foreground font-medium">{t[type]}</span>
            </div>
          ))}
        </div>
        
        {/* إحصائيات سريعة */}
        <div className="mt-4 pt-3 border-t border-border">
          <div className="text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>{language === 'ar' ? 'إجمالي النقاط:' : 'Total Points:'}</span>
              <span className="font-semibold text-foreground">{internetPoints.length}</span>
            </div>
            <div className="flex justify-between mt-1">
              <span>{language === 'ar' ? 'متاح الآن:' : 'Available Now:'}</span>
              <span className="font-semibold text-green-500">{internetPoints.filter(p => p.coverage !== 'weak').length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InteractiveMap

