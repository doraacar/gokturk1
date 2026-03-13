interface Listing {
  id: string;
  title: string;
  category: string;
  price: string;
  m2: string;
  description: string;
  image_url: string;
  location: string;
  graphic_type: string;
  created_at: string;
  updated_at: string;
}

interface Settings {
  [key: string]: string;
}

const LISTINGS_KEY = 'gokturk_listings';
const SETTINGS_KEY = 'gokturk_settings';
const ADMIN_CREDENTIALS_KEY = 'gokturk_admin_credentials';

const DEFAULT_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'Şile Kabakoz\'da Fırsat Arsa',
    category: 'Arsa',
    price: '2.850.000 TL',
    m2: '5.000 m²',
    description: 'Şile\'nin en nezih bölgesinde yer alan bu arsa, asfalta cephe ve yatırıma uygun konumuyla özel bir fırsattır. Bölgenin hızlı gelişimi ve turizm potansiyeli göz önüne alındığında, bu gayrimenkul uzun vadeli yatırımlar için ideal bir seçenektir. Su ve elektrik altyapısı hazır durumda olup, imar durumu son derece uygun konumdadır.',
    image_url: '',
    location: 'Şile, Kabakoz',
    graphic_type: 'plot',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Deniz Manzaralı Lüks Villa',
    category: 'Villa',
    price: '12.500.000 TL',
    m2: '450 m²',
    description: 'Ağva\'nın en prestijli bölgesinde konumlanan bu lüks villa, deniz manzarası ve modern mimarisi ile dikkat çekmektedir. 450 metrekarelik yaşam alanında 5 yatak odası, gourmet mutfak ve özel spa bölümü yer almaktadır. Özel bahçesi ve havuzu bulunan bu villa, tatil ve yatırım amaçlı kullanıma uygun bir seçenektir.',
    image_url: '',
    location: 'Şile, Ağva',
    graphic_type: 'villa',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'İmarlı Tarla - Yatırımlık',
    category: 'Tarla',
    price: '4.200.000 TL',
    m2: '8.500 m²',
    description: 'Çayırbaşı\'nda yer alan bu tarla, imar hakları ile birlikte gelecek projeler için ideal bir potansiyele sahiptir. Bölgenin tarım ve turizm sektöründe hızla gelişmesi, bu alanı yatırımcılar için cazip hale getirmiştir. Elektrik ve su altyapısı bulunmaktadır.',
    image_url: '',
    location: 'Şile, Çayırbaşı',
    graphic_type: 'topographic',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Modern Villa Projesi',
    category: 'Villa',
    price: '9.750.000 TL',
    m2: '380 m²',
    description: 'Kurfallı\'da inşaası tamamlanan bu modern villa, minimalist tasarım ve en son teknolojilerle donatılmıştır. Akıllı ev sistemi, güneş enerjisi panelleri ve enerji tasarrufu sağlayan yapısıyla çevre dostu bir yaşam sunmaktadır. 3 yatak odası, açık mutfak-salon ve özel teras alanı ile konforlu bir yaşam sunar.',
    image_url: '',
    location: 'Şile, Kurfallı',
    graphic_type: 'villa',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Yatırımlık Arsa Özel Fırsat',
    category: 'Arsa',
    price: '3.650.000 TL',
    m2: '6.200 m²',
    description: 'Balibey\'de bulunun bu arsa, konut ve ticari projeler için uygun bir lokasyondadır. Bölgeye planlanan ulaştırma projeleri nedeniyle değer artış potansiyeli oldukça yüksektir. İmar müsaadesi alınmaya hazır durumdadır.',
    image_url: '',
    location: 'Şile, Balibey',
    graphic_type: 'plot',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Prestijli Konut Kompleksi',
    category: 'Konut',
    price: '7.500.000 TL',
    m2: '320 m²',
    description: 'Beykoz\'un en prestijli konumunda inşa edilen bu konut, 24 saat güvenlik, kapalı otopark ve ortak alanlarından oluşan bir kompleksin parçasıdır. Modern tasarımı, geniş pencereler ve açık bahçesi ile yaşam standartını yükseltmektedir. Okul ve alışveriş merkezlerine yakınlığı ile aile yaşamı için ideal bir tercih sunar.',
    image_url: '',
    location: 'İstanbul, Beykoz',
    graphic_type: 'villa',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const DEFAULT_SETTINGS: Settings = {
  hero_title_1: 'Geleceğinize',
  hero_title_2: 'Değer Katan Yatırımlar',
  hero_description: '2018\'den beri İstanbul ve Şile bölgesinde güven ve tecrübeyle hayallerinizi gerçeğe dönüştürüyoruz.',
  contact_phone: '+90 212 123 45 67',
  contact_email: 'info@gokturkgyo.com',
  contact_address: 'Şile, İstanbul',
};

const DEFAULT_ADMIN_CREDENTIALS = {
  username: 'admin',
  password_hash: 'admin123',
};

export const storageService = {
  initializeData() {
    if (!localStorage.getItem(LISTINGS_KEY)) {
      localStorage.setItem(LISTINGS_KEY, JSON.stringify(DEFAULT_LISTINGS));
    }
    if (!localStorage.getItem(SETTINGS_KEY)) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
    }
    if (!localStorage.getItem(ADMIN_CREDENTIALS_KEY)) {
      localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(DEFAULT_ADMIN_CREDENTIALS));
    }
  },

  listings: {
    getAll(): Listing[] {
      const data = localStorage.getItem(LISTINGS_KEY);
      return data ? JSON.parse(data) : DEFAULT_LISTINGS;
    },
    add(listing: Omit<Listing, 'id' | 'created_at' | 'updated_at'>): Listing {
      const listings = this.getAll();
      const newListing: Listing = {
        ...listing,
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      listings.push(newListing);
      localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings));
      return newListing;
    },
    update(id: string, updates: Partial<Listing>): Listing | null {
      const listings = this.getAll();
      const index = listings.findIndex((l) => l.id === id);
      if (index === -1) return null;

      listings[index] = {
        ...listings[index],
        ...updates,
        updated_at: new Date().toISOString(),
      };
      localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings));
      return listings[index];
    },
    delete(id: string): boolean {
      const listings = this.getAll();
      const filtered = listings.filter((l) => l.id !== id);
      if (filtered.length === listings.length) return false;

      localStorage.setItem(LISTINGS_KEY, JSON.stringify(filtered));
      return true;
    },
  },

  settings: {
    getAll(): Settings {
      const data = localStorage.getItem(SETTINGS_KEY);
      return data ? JSON.parse(data) : DEFAULT_SETTINGS;
    },
    update(key: string, value: string): void {
      const settings = this.getAll();
      settings[key] = value;
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    },
    updateMultiple(updates: Record<string, string>): void {
      const settings = this.getAll();
      Object.assign(settings, updates);
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    },
  },

  admin: {
    getCredentials() {
      const data = localStorage.getItem(ADMIN_CREDENTIALS_KEY);
      return data ? JSON.parse(data) : DEFAULT_ADMIN_CREDENTIALS;
    },
    verifyPassword(password: string): boolean {
      const creds = this.getCredentials();
      return creds.password_hash === password;
    },
    updatePassword(newPassword: string): void {
      const creds = this.getCredentials();
      creds.password_hash = newPassword;
      localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(creds));
    },
  },
};
