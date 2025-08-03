
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { trpc } from '@/utils/trpc';
import type { HeroSection, CompanyInfo, ProductCategory, Feature, CreateContactSubmissionInput } from '../../server/src/schema';

function App() {
  const [heroSection, setHeroSection] = useState<HeroSection | null>(null);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [productCategories, setProductCategories] = useState<ProductCategory[]>([]);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [contactFormData, setContactFormData] = useState<CreateContactSubmissionInput>({
    name: '',
    email: '',
    company: null,
    phone: null,
    message: ''
  });

  const loadLandingPageData = useCallback(async () => {
    try {
      const [heroData, companyData, categoriesData, featuresData] = await Promise.all([
        trpc.getHeroSection.query(),
        trpc.getCompanyInfo.query(),
        trpc.getProductCategories.query(),
        trpc.getFeatures.query()
      ]);
      
      setHeroSection(heroData);
      setCompanyInfo(companyData);
      setProductCategories(categoriesData);
      setFeatures(featuresData);
    } catch (error) {
      console.error('Failed to load landing page data:', error);
    }
  }, []);

  useEffect(() => {
    loadLandingPageData();
  }, [loadLandingPageData]);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await trpc.createContactSubmission.mutate(contactFormData);
      setContactFormData({
        name: '',
        email: '',
        company: null,
        phone: null,
        message: ''
      });
      alert('Pesan Anda telah berhasil dikirim! Tim kami akan segera menghubungi Anda.');
    } catch (error) {
      console.error('Failed to submit contact form:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const getIconForFeature = (iconName: string | null) => {
    switch (iconName) {
      case 'quality-badge':
        return '🏆';
      case 'factory':
        return '🏭';
      case 'certificate':
        return '📜';
      default:
        return '✨';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-900 via-amber-800 to-yellow-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8 animate-fade-in">
            {/* Company Logo */}
            {companyInfo?.logo_url && (
              <div className="flex justify-center mb-8">
                <img 
                  src={companyInfo.logo_url} 
                  alt={companyInfo.company_name}
                  className="h-16 sm:h-20 lg:h-24 w-auto opacity-90"
                />
              </div>
            )}

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-serif font-bold leading-tight text-amber-50">
              {heroSection?.headline || 'PT Wiratma Clan Cocoa.Tbk : Fondasi Rasa Cokelat Terbaik.'}
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl max-w-4xl mx-auto leading-relaxed text-amber-100 font-light">
              {heroSection?.subheadline || 'Mengubah Biji Kakao Pilihan Menjadi Kualitas Tak Tertandingi untuk Industri Makanan Anda.'}
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-amber-900 font-semibold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                {heroSection?.cta_text || 'Jelajahi Solusi Cokelat Kami'} 🍫
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-amber-300 text-amber-100 hover:bg-amber-300 hover:text-amber-900 px-8 py-4 text-lg rounded-full transition-all duration-300"
              >
                Hubungi Tim Penjualan 📞
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative chocolate elements */}
        <div className="absolute bottom-10 left-10 text-6xl opacity-20 animate-bounce">🍫</div>
        <div className="absolute top-20 right-10 text-4xl opacity-15 animate-pulse">🌰</div>
        <div className="absolute bottom-20 right-20 text-5xl opacity-10">☕</div>
      </section>

      {/* Company Info Section */}
      {companyInfo && (
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-amber-900 mb-6">
              {companyInfo.company_name}
            </h2>
            <p className="text-xl text-amber-800 font-medium mb-8">
              {companyInfo.tagline}
            </p>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              {companyInfo.description}
            </p>
          </div>
        </section>
      )}

      {/* Features Section */}
      {features.length > 0 && (
        <section className="py-16 lg:py-24 bg-gradient-to-b from-amber-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-amber-900 mb-6">
                Mengapa Memilih Kami? 🌟
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Komitmen kami terhadap kualitas dan inovasi membuat produk cokelat Anda lebih istimewa.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature: Feature) => (
                <Card key={feature.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-amber-200 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="text-center pb-4">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {getIconForFeature(feature.icon_name)}
                    </div>
                    <CardTitle className="text-xl font-semibold text-amber-900">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 text-center leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Product Categories Section */}
      {productCategories.length > 0 && (
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-amber-900 mb-6">
                Produk Unggulan Kami 🍫
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Rangkaian produk berkualitas tinggi untuk memenuhi kebutuhan industri makanan Anda.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {productCategories.map((category: ProductCategory) => (
                <Card key={category.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border-amber-200">
                  <div className="aspect-video bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-500">
                    {category.image_url ? (
                      <img 
                        src={category.image_url} 
                        alt={category.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="opacity-60">🍫</span>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-amber-900 group-hover:text-amber-700 transition-colors">
                      {category.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {category.description}
                    </CardDescription>
                    <Badge variant="secondary" className="mt-4 bg-amber-100 text-amber-800">
                      Premium Quality
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-amber-900 to-amber-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-6">
              Hubungi Kami 📞
            </h2>
            <p className="text-lg text-amber-100 max-w-2xl mx-auto">
              Siap bermitra dengan Anda dalam menghadirkan cita rasa cokelat terbaik. Konsultasikan kebutuhan Anda dengan tim ahli kami.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-6 text-amber-200">Informasi Kontak</h3>
                <div className="space-y-4">
                  {companyInfo?.contact_email && (
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">📧</span>
                      <span className="text-amber-100">{companyInfo.contact_email}</span>
                    </div>
                  )}
                  {companyInfo?.contact_phone && (
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">📱</span>
                      <span className="text-amber-100">{companyInfo.contact_phone}</span>
                    </div>
                  )}
                  {companyInfo?.address && (
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">📍</span>
                      <span className="text-amber-100">{companyInfo.address}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-4 text-amber-200">Jam Operasional</h3>
                <div className="space-y-2 text-amber-100">
                  <p>Senin - Jumat: 08:00 - 17:00 WIB</p>
                  <p>Sabtu: 08:00 - 12:00 WIB</p>
                  <p>Minggu: Tutup</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-semibold mb-6 text-amber-900">Kirim Pesan</h3>
              
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <Input
                      value={contactFormData.name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setContactFormData((prev: CreateContactSubmissionInput) => ({ 
                          ...prev, 
                          name: e.target.value 
                        }))
                      }
                      className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      value={contactFormData.email}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setContactFormData((prev: CreateContactSubmissionInput) => ({ 
                          ...prev, 
                          email: e.target.value 
                        }))
                      }
                      className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Perusahaan
                    </label>
                    <Input
                      value={contactFormData.company || ''}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setContactFormData((prev: CreateContactSubmissionInput) => ({ 
                          ...prev, 
                          company: e.target.value || null 
                        }))
                      }
                      className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nomor Telepon
                    </label>
                    <Input
                      type="tel"
                      value={contactFormData.phone || ''}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setContactFormData((prev: CreateContactSubmissionInput) => ({ 
                          ...prev, 
                          phone: e.target.value || null 
                        }))
                      }
                      className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pesan *
                  </label>
                  <Textarea
                    value={contactFormData.message}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                      setContactFormData((prev: CreateContactSubmissionInput) => ({ 
                        ...prev, 
                        message: e.target.value 
                      }))
                    }
                    rows={4}
                    className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                    placeholder="Ceritakan kebutuhan produk cokelat Anda..."
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {isLoading ? 'Mengirim...' : 'Kirim Pesan 📤'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-100 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <div className="text-4xl mb-4">🍫</div>
            <h3 className="text-2xl font-serif font-bold">
              {companyInfo?.company_name || 'PT Wiratma Clan Cocoa.Tbk'}
            </h3>
            <p className="text-amber-300">
              {companyInfo?.tagline || 'Fondasi Rasa Cokelat Terbaik'}
            </p>
            <div className="pt-8 border-t border-amber-800">
              <p className="text-sm text-amber-400">
                © 2024 PT Wiratma Clan Cocoa.Tbk. Semua hak cipta dilindungi.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
