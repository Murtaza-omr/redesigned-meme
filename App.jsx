import { useState, useEffect } from 'react'
import { MapPin, Search, Navigation, Globe, Menu, X, Plus, Phone, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import InteractiveMap from './components/InteractiveMap'
import ReportModal from './components/ReportModal'
import { internetPoints, searchArea, findNearestPoint } from './data/internetPoints'
import './App.css'

function App() {
  const [language, setLanguage] = useState('ar')
  const [searchQuery, setSearchQuery] = useState('')
  const [userLocation, setUserLocation] = useState(null)
  const [selectedPoint, setSelectedPoint] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [reportModalOpen, setReportModalOpen] = useState(false)
  const [searchResults, setSearchResults] = useState([])
  const [nearestPoint, setNearestPoint] = useState(null)

  // نصوص الترجمة
  const translations = {
    ar: {
      title: 'خريطة الإنترنت في غزة',
      subtitle: 'اعثر على أقرب نقطة إنترنت في منطقتك',
      search: 'ابحث عن منطقتك...',
      myLocation: 'حدد موقعي',
      internetPoints: 'نقاط الإنترنت',
      connectionType: 'نوع الاتصال',
      coverage: 'مستوى التغطية',
      provider: 'مزود الخدمة',
      reportNew: 'أبلغ عن نقطة جديدة',
      developer: 'تطوير: مرتضى',
      contact: 'إنستغرام: @hd34',
      language: 'English',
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
      title: 'Gaza Internet Map',
      subtitle: 'Find the nearest internet point in your area',
      search: 'Search for your area...',
      myLocation: 'My Location',
      internetPoints: 'Internet Points',
      connectionType: 'Connection Type',
      coverage: 'Coverage Level',
      provider: 'Service Provider',
      reportNew: 'Report New Point',
      developer: 'Developed by: Murtaza',
      contact: 'Instagram: @hd34',
      language: 'العربية',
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

  // تحديد الموقع الجغرافي
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
          setUserLocation(location)
          
          // البحث عن أقرب نقطة إنترنت
          const nearest = findNearestPoint(location.lat, location.lng)
          setNearestPoint(nearest)
        },
        (error) => {
          console.error('Error getting location:', error)
        }
      )
    }
  }

  // البحث عن المناطق
  const handleSearch = (query) => {
    setSearchQuery(query)
    if (query.trim()) {
      const results = searchArea(query, language)
      setSearchResults(results)
    } else {
      setSearchResults([])
    }
  }

  // اختيار منطقة من نتائج البحث
  const selectArea = (area) => {
    setSelectedPoint(null)
    setUserLocation({ lat: area.lat, lng: area.lng })
    setSearchQuery('')
    setSearchResults([])
    
    // البحث عن أقرب نقطة إنترنت للمنطقة المحددة
    const nearest = findNearestPoint(area.lat, area.lng)
    setNearestPoint(nearest)
  }

  // تصفية النقاط حسب البحث
  const filteredPoints = internetPoints.filter(point => {
    if (!searchQuery.trim()) return true
    const name = language === 'ar' ? point.name : point.nameEn
    return name.toLowerCase().includes(searchQuery.toLowerCase())
  })

  return (
    <div className={`min-h-screen ${language === 'ar' ? 'rtl' : 'ltr'} dark`}>
      {/* Header */}
      <header className="bg-card border-b border-border p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MapPin className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-foreground">{t.title}</h1>
              <p className="text-sm text-muted-foreground">{t.subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
            >
              <Globe className="h-4 w-4 mr-2" />
              {t.language}
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              className="md:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'block' : 'hidden'} md:block w-full md:w-80 bg-card border-r border-border p-4 overflow-y-auto`}>
          {/* Search */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Location Button */}
          <Button
            onClick={getCurrentLocation}
            className="w-full mb-4"
            variant="outline"
          >
            <Navigation className="h-4 w-4 mr-2" />
            {t.myLocation}
          </Button>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="mb-4">
              <h4 className="font-semibold text-sm mb-2 text-foreground">{language === 'ar' ? 'نتائج البحث' : 'Search Results'}</h4>
              <div className="space-y-1">
                {searchResults.map((area, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs"
                    onClick={() => selectArea(area)}
                  >
                    <MapPin className="h-3 w-3 mr-2" />
                    {language === 'ar' ? area.name : area.nameEn}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Nearest Point */}
          {nearestPoint && (
            <div className="mb-4">
              <h4 className="font-semibold text-sm mb-2 text-foreground flex items-center gap-2">
                <Navigation className="h-4 w-4" />
                {language === 'ar' ? 'أقرب نقطة' : 'Nearest Point'}
              </h4>
              <Card className="bg-accent/50 border-primary/20">
                <CardContent className="p-3">
                  <h5 className="font-medium text-foreground text-sm">
                    {language === 'ar' ? nearestPoint.name : nearestPoint.nameEn}
                  </h5>
                  <div className="text-xs text-muted-foreground space-y-1 mt-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {t[nearestPoint.type]}
                      </Badge>
                      <Badge variant={nearestPoint.coverage === 'excellent' ? 'default' : nearestPoint.coverage === 'medium' ? 'secondary' : 'destructive'} className="text-xs">
                        {t[nearestPoint.coverage]}
                      </Badge>
                    </div>
                    {nearestPoint.distance && (
                      <div className="text-primary font-medium">
                        {nearestPoint.distance.toFixed(1)} {language === 'ar' ? 'كم' : 'km'}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Internet Points List */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">{t.internetPoints}</h3>
            {filteredPoints.map((point) => (
              <Card
                key={point.id}
                className={`cursor-pointer transition-colors ${
                  selectedPoint?.id === point.id ? 'bg-accent border-primary' : 'hover:bg-accent/50'
                }`}
                onClick={() => setSelectedPoint(point)}
              >
                <CardContent className="p-3">
                  <h4 className="font-medium text-foreground text-sm">
                    {language === 'ar' ? point.name : point.nameEn}
                  </h4>
                  <div className="text-xs text-muted-foreground space-y-1 mt-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {t[point.type]}
                      </Badge>
                      <Badge variant={point.coverage === 'excellent' ? 'default' : point.coverage === 'medium' ? 'secondary' : 'destructive'} className="text-xs">
                        {t[point.coverage]}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{point.hours}</span>
                    </div>
                    {point.contact && (
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        <span>{point.contact}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Report New Point */}
          <Button 
            className="w-full mt-4" 
            variant="secondary"
            onClick={() => setReportModalOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            {t.reportNew}
          </Button>
        </div>

        {/* Map */}
        <div className="flex-1 relative">
          <InteractiveMap
            internetPoints={internetPoints}
            userLocation={userLocation}
            selectedPoint={selectedPoint}
            onPointSelect={setSelectedPoint}
            language={language}
          />
        </div>
      </div>

      {/* Report Modal */}
      <ReportModal
        open={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        language={language}
      />

      {/* Footer */}
      <footer className="bg-card border-t border-border p-4 text-center text-sm text-muted-foreground">
        <div className="space-y-1">
          <div>{t.developer}</div>
          <div>{t.contact}</div>
        </div>
      </footer>
    </div>
  )
}

export default App

