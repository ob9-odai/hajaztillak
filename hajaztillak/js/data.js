const SUPABASE_URL = 'https://yzeftvegftfbjcjejase.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_xHZlj1pyU9NWZ0PlMzd72Q_t5sZnBbK';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
// طبقة جلب البيانات متوافقة 100% مع أسماء أعمدة جدول fields لديك
const HajaztillakDataService = {
  async getAllStadiums(filters = {}) {
    let query = supabaseClient.from('fields').select('*');

    if (filters.city && filters.city !== 'all') {
      query = query.eq('governorate', filters.city);
    }
if (filters.sport && filters.sport !== 'all') {
      query = query.ilike('sport', `%${filters.sport}%`);
    }    
    if (filters.maxPrice) {
      query = query.lte('price', Number(filters.maxPrice));
    }
    if (filters.keyword && filters.keyword.trim() !== '') {
      query = query.or(`name.ilike.%${filters.keyword}%,governorate.ilike.%${filters.keyword}%`);
    }

    const { data, error } = await query;
    if (error) {
      console.error('خطأ في جلب الملاعب من Supabase:', error.message);
      return [];
    }

    return data.map(item => ({
      id: item.id,
      name: item.name,
      city: item.governorate || 'إربد',
      district: item.area || item.address || 'منطقة الملعب',
      sport: item.sport || 'كرة قدم',
      format: item.field_type || 'سداسي',
      surface: item.surface_type || 'طبيعي',
      pricePerHour: item.price || 20,
      currency: 'د.أ',
      rating: 5.0,
      reviewsCount: 0,
      featured: true,
      image: 'assets/images/stadium-1.jpg',
      lighting: 'متوفرة',
      amenities: ['إضاءة ليلية', 'مواقف سيارات'],
      workingHours: 'من 8 صباحاً وحتى 12 ليلأً',
      phone: item.phone || '0791200201',
      whatsapp: item.phone || '0791200201',
      mapCoords: { lat: item.latitude || 32.55, lng: item.longitude || 35.85 },
      description: item.description || 'ملعب مجهز بالكامل للمباريات والبطولات'
    }));
  },

  async getStadiumById(id) {
    const { data, error } = await supabaseClient
      .from('fields')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('خطأ في جلب تفاصيل الملعب:', error.message);
      return null;
    }

    if (!data) return null;

    return {
      id: data.id,
      name: data.name,
      city: data.governorate || 'إربد',
      district: data.area || data.address || 'منطقة الملعب',
      sport: data.sport || 'كرة قدم',
      format: data.field_type || 'سداسي',
      surface: data.surface_type || 'طبيعي',
      pricePerHour: data.price || 20,
      currency: 'د.أ',
      rating: 5.0,
      reviewsCount: 0,
      featured: true,
      image: 'assets/images/stadium-1.jpg',
      lighting: 'متوفرة',
      amenities: ['إضاءة ليلية', 'مواقف سيارات'],
      workingHours: 'من 8 صباحاً وحتى 12 ليلأً',
      phone: data.phone || '0791200201',
      whatsapp: data.phone || '0791200201',
      mapCoords: { lat: data.latitude || 32.55, lng: data.longitude || 35.85 },
      description: data.description || 'ملعب مجهز بالكامل للمباريات والبطولات'
    };
  },
  // --- دوال الأكاديميات الرياضية ---
  async getAllAcademies(filters = {}) {
    let query = supabaseClient.from('academies').select('*');

    if (filters.city && filters.city !== 'all') {
      query = query.ilike('city', filters.city);
    }
if (filters.sport && filters.sport !== 'all') {
      query = query.ilike('sport', `%${filters.sport}%`);
    }    
    if (filters.keyword && filters.keyword.trim() !== '') {
      query = query.or(`name.ilike.%${filters.keyword}%,governorate.ilike.%${filters.keyword}%`);
    }

    const { data, error } = await query;
    if (error) {
      console.error('خطأ في جلب الأكاديميات من Supabase:', error.message);
      return [];
    }

    return data.map(item => ({
      id: item.id,
      name: item.name,
      city: item.city || 'عمّان',
      district: item.area || 'منطقة الأكاديمية',
      sport: item.sport || 'كرة قدم',
      ageGroups: item.age_groups || '6 - 16 سنة',
      monthlyFee: item.monthly_fee || 35,
      currency: 'د.أ',
      image: 'assets/images/stadium-1.jpg',
      whatsapp: item.phone || '0791200201',
      phone: item.phone || '0791200201',
      programs: ['تدريب أساسي', 'تطوير مهارات', 'مباريات أسبوعية'],
      schedule: '3 أيام أسبوعياً (أحد، ثلاثاء، خميس)',
      coachesInfo: 'كادر تدريبي معتمد وحاصل على شهادات آسيوية',
      description: item.description || 'أكاديمية رياضية متخصصة لتطوير المواهب وتدريب الفئات العمرية'
    }));
  },

  async getAcademyById(id) {
    const { data, error } = await supabaseClient
      .from('academies')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      console.error('خطأ في جلب تفاصيل الأكاديمية:', error?.message);
      return null;
    }

    return {
      id: data.id,
      name: data.name,
      city: data.city || 'عمّان',
      district: data.area || 'منطقة الأكاديمية',
      sport: data.sport || 'كرة قدم',
      ageGroups: data.age_groups || '6 - 16 سنة',
      monthlyFee: data.monthly_fee || 35,
      currency: 'د.أ',
      image: 'assets/images/stadium-1.jpg',
      whatsapp: data.phone || '0791200201',
      phone: data.phone || '0791200201',
      programs: ['تدريب أساسي', 'تطوير مهارات', 'مباريات أسبوعية'],
      schedule: '3 أيام أسبوعياً (أحد، ثلاثاء، خميس)',
      coachesInfo: 'كادر تدريبي معتمد وحاصل على شهادات آسيوية',
      description: data.description || 'أكاديمية رياضية متخصصة لتطوير المواهب وتدريب الفئات العمرية'
    };
  },

  async getFeaturedAcademies() {
    const academies = await this.getAllAcademies();
    return academies.slice(0, 3);
  },
  async getFeaturedStadiums() {
    // جلب أول 3 ملاعب لعرضها كـ ملاعب مميزة في الصفحة الرئيسية
    const stadiums = await this.getAllStadiums();
    return stadiums.slice(0, 3);
  },
  async getCities() { // أو getCities بناءً على ما يطلبه الكود
    // يمكنك إرجاع مصفوفة المدن الثابتة أو جلبها من قاعدة البيانات
    return [
      { name: 'عمّان', countLabel: 'أكثر من 15 ملعباً', image: 'assets/images/stadium-1.jpg' },
      { name: 'إربد', countLabel: 'أكثر من 10 ملاعب', image: 'assets/images/stadium-1.jpg' },
      { name: 'الزرقاء', countLabel: 'ملاعب مجهزة بالكامل', image: 'assets/images/stadium-1.jpg' },
      { name: 'العقبة', countLabel: 'ملاعب ساحلية مميزة', image: 'assets/images/stadium-1.jpg' }
    ];
  },
  
};