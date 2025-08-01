import { useState } from 'react'
import { X, MapPin, Wifi, Network, Satellite, Radio } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'

function ReportModal({ open, onClose, language }) {
  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    type: 'wifi',
    coverage: 'medium',
    provider: 'private',
    description: '',
    descriptionEn: '',
    hours: '',
    contact: '',
    lat: '',
    lng: ''
  })

  const translations = {
    ar: {
      title: 'أبلغ عن نقطة إنترنت جديدة',
      name: 'اسم النقطة (بالعربية)',
      nameEn: 'اسم النقطة (بالإنجليزية)',
      type: 'نوع الاتصال',
      coverage: 'مستوى التغطية',
      provider: 'مزود الخدمة',
      description: 'الوصف (بالعربية)',
      descriptionEn: 'الوصف (بالإنجليزية)',
      hours: 'ساعات العمل',
      contact: 'رقم الاتصال',
      location: 'الموقع الجغرافي',
      latitude: 'خط العرض',
      longitude: 'خط الطول',
      submit: 'إرسال البلاغ',
      cancel: 'إلغاء',
      wifi: 'واي فاي',
      mesh: 'شبكة ميش',
      starlink: 'ستارلينك',
      terrestrial: 'بث أرضي',
      weak: 'ضعيف',
      medium: 'متوسط',
      excellent: 'ممتاز',
      youth: 'حملة شبابية',
      private: 'جهة خاصة',
      organization: 'منظمة',
      success: 'تم إرسال البلاغ بنجاح! شكراً لمساهمتك.',
      required: 'هذا الحقل مطلوب'
    },
    en: {
      title: 'Report New Internet Point',
      name: 'Point Name (Arabic)',
      nameEn: 'Point Name (English)',
      type: 'Connection Type',
      coverage: 'Coverage Level',
      provider: 'Service Provider',
      description: 'Description (Arabic)',
      descriptionEn: 'Description (English)',
      hours: 'Operating Hours',
      contact: 'Contact Number',
      location: 'Geographic Location',
      latitude: 'Latitude',
      longitude: 'Longitude',
      submit: 'Submit Report',
      cancel: 'Cancel',
      wifi: 'Wi-Fi',
      mesh: 'Mesh Network',
      starlink: 'Starlink',
      terrestrial: 'Terrestrial',
      weak: 'Weak',
      medium: 'Medium',
      excellent: 'Excellent',
      youth: 'Youth Campaign',
      private: 'Private Entity',
      organization: 'Organization',
      success: 'Report submitted successfully! Thank you for your contribution.',
      required: 'This field is required'
    }
  }

  const t = translations[language]

  const handleSubmit = (e) => {
    e.preventDefault()
    // هنا يمكن إضافة منطق إرسال البيانات إلى الخادم
    console.log('Report submitted:', formData)
    alert(t.success)
    onClose()
    setFormData({
      name: '',
      nameEn: '',
      type: 'wifi',
      coverage: 'medium',
      provider: 'private',
      description: '',
      descriptionEn: '',
      hours: '',
      contact: '',
      lat: '',
      lng: ''
    })
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const getLocationFromMap = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            lat: position.coords.latitude.toString(),
            lng: position.coords.longitude.toString()
          }))
        },
        (error) => {
          console.error('Error getting location:', error)
        }
      )
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-lg font-semibold">{t.title}</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* اسم النقطة */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">{t.name}</label>
                <Input
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="مثال: مقهى الإنترنت - غزة"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">{t.nameEn}</label>
                <Input
                  value={formData.nameEn}
                  onChange={(e) => handleChange('nameEn', e.target.value)}
                  placeholder="Example: Internet Cafe - Gaza"
                  required
                />
              </div>
            </div>

            {/* نوع الاتصال ومستوى التغطية */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">{t.type}</label>
                <select
                  value={formData.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                  className="w-full p-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="wifi">{t.wifi}</option>
                  <option value="mesh">{t.mesh}</option>
                  <option value="starlink">{t.starlink}</option>
                  <option value="terrestrial">{t.terrestrial}</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">{t.coverage}</label>
                <select
                  value={formData.coverage}
                  onChange={(e) => handleChange('coverage', e.target.value)}
                  className="w-full p-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="weak">{t.weak}</option>
                  <option value="medium">{t.medium}</option>
                  <option value="excellent">{t.excellent}</option>
                </select>
              </div>
            </div>

            {/* مزود الخدمة */}
            <div>
              <label className="text-sm font-medium mb-2 block">{t.provider}</label>
              <select
                value={formData.provider}
                onChange={(e) => handleChange('provider', e.target.value)}
                className="w-full p-2 border border-border rounded-md bg-background text-foreground"
              >
                <option value="youth">{t.youth}</option>
                <option value="private">{t.private}</option>
                <option value="organization">{t.organization}</option>
              </select>
            </div>

            {/* الوصف */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">{t.description}</label>
                <Input
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="وصف مختصر للنقطة..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">{t.descriptionEn}</label>
                <Input
                  value={formData.descriptionEn}
                  onChange={(e) => handleChange('descriptionEn', e.target.value)}
                  placeholder="Brief description of the point..."
                />
              </div>
            </div>

            {/* ساعات العمل ورقم الاتصال */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">{t.hours}</label>
                <Input
                  value={formData.hours}
                  onChange={(e) => handleChange('hours', e.target.value)}
                  placeholder="مثال: 9:00 - 22:00"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">{t.contact}</label>
                <Input
                  value={formData.contact}
                  onChange={(e) => handleChange('contact', e.target.value)}
                  placeholder="+970 8 123 4567"
                />
              </div>
            </div>

            {/* الموقع الجغرافي */}
            <div>
              <label className="text-sm font-medium mb-2 block">{t.location}</label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Input
                    value={formData.lat}
                    onChange={(e) => handleChange('lat', e.target.value)}
                    placeholder={t.latitude}
                    type="number"
                    step="any"
                    required
                  />
                </div>
                <div>
                  <Input
                    value={formData.lng}
                    onChange={(e) => handleChange('lng', e.target.value)}
                    placeholder={t.longitude}
                    type="number"
                    step="any"
                    required
                  />
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={getLocationFromMap}
              >
                <MapPin className="h-4 w-4 mr-2" />
                {language === 'ar' ? 'استخدم موقعي الحالي' : 'Use My Current Location'}
              </Button>
            </div>

            {/* أزرار الإجراءات */}
            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                {t.submit}
              </Button>
              <Button type="button" variant="outline" onClick={onClose}>
                {t.cancel}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default ReportModal

