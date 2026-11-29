export const cvData = {
  tr: {
    hero: {
      statusBadge: 'Savunma Sanayii · Otonom Sistemler · Yapay Zekâ',
      name: 'Hikmet Alanlı',
      title: 'Bilgisayar Mühendisi | Otonom Sistemler, Robotik & Yapay Zekâ',
      subheading: 'Savunma Teknolojileri · İHA/İKA Otonomisi · Bilgisayarlı Görü · Yazılım Mühendisliği',
      bio: 'Selçuk Üniversitesi Bilgisayar Mühendisliği öğrencisiyim. TEKNOFEST Savaşan İHA (SİHA), İKA/İDA ve Capsule Omega İHA çalışmalarında ROS2, ArduPilot SITL ve Gazebo tabanlı otonom uçuş, HSS kaçınma ve çevresel algılama modülleri geliştirdim. İnnova Bilişim Çözümleri bünyesinde Agentic AI, RAG, MCP ve VLM/YOLO çoklu model entegrasyonu; BTK ve Anayurt Savunma stajlarımda kurumsal backend mimarileri ve savunma sanayii sistem entegrasyonu üzerine çalıştım.',
      expertiseAreas: [
        'Autonomous Systems',
        'Robotics',
        'Artificial Intelligence',
        'Computer Vision',
        'Software Engineering'
      ],
      actions: {
        projects: 'Projeleri İncele',
        experience: 'Deneyimler',
        contact: 'İletişime Geç',
        downloadCv: 'CV İndir (PDF)'
      }
    },
    nav: {
      projects: 'Projeler',
      experience: 'Deneyim',
      skills: 'Yetenekler',
      simulator: 'Simülatör',
      profile: 'Profil & Eğitim',
      contact: 'İletişim'
    },
    interactiveWidget: {
      title: 'SITL Telemetri Simülatörü',
      subtitle: 'ROS2 / ArduPilot otonom karar akışı etkileşimli demosu',
      modes: {
        siha: 'SİHA (HSS kaçınma)',
        ika: 'İKA (ROS2 ve LiDAR)'
      },
      status: 'SİSTEM ÇALIŞIYOR',
      liveLogsTitle: 'Canlı Olay & Telemetri Kaydı'
    },
    experience: {
      title: 'Deneyim, Stajlar & Takım Çalışmaları',
      subtitle: 'Kronolojik sırayla savunma sanayii, yapay zekâ Ar-Ge, backend mühendisliği ve otonom araç takımları',
      items: [
        {
          id: 'innova',
          company: 'İNNOVA BİLİŞİM ÇÖZÜMLERİ A.Ş.',
          role: 'Bilgisayar Mühendisi Stajyeri',
          location: 'Ankara',
          period: 'Temmuz 2026 – Ağustos 2026',
          type: 'Staj · Ar-Ge / Yapay Zekâ',
          highlights: [
            'LLM tabanlı agentic AI uygulamaları üzerinde çalıştım; RAG ile bilgi tabanından bağlam çeken, tool calling ile harici fonksiyonları çağıran ve ReAct döngüsüyle adım adım akıl yürüten otonom ajanlar geliştirdim.',
            'İHA operatörlerine karar desteği sunan LLM tabanlı copilot projesinde YOLO nesne tespiti çıktılarını, VLM ile üretilen anlık sahne yorumunu ve telemetri verisini tek bir ajan akışında birleştiren mimariyi kurdum.',
            'ChromaDB ile embedding tabanlı vektör arama, MCP (Model Context Protocol) üzerinden araç entegrasyonu ve PyQt ile masaüstü operatör arayüzü geliştirme çalışmalarında aktif görev aldım.'
          ],
          technologies: ['Python', 'Agentic AI', 'LLM', 'RAG', 'ReAct', 'MCP', 'ChromaDB', 'VLM', 'YOLO', 'PyQt']
        },
        {
          id: 'suiat-siha',
          company: 'SELÇUK ÜNİVERSİTESİ SÜİAT-SİHA TAKIMI',
          role: 'Otonom Sistemler & Görev Yazılımı Geliştiricisi',
          location: 'Konya',
          period: 'TEKNOFEST Savaşan İHA Dönemi',
          type: 'Takım Deneyimi · İHA / SİHA',
          highlights: [
            'Hakemler tarafından dinamik olarak aktif edilen sanal Hava Savunma Sistemleri (HSS) bölgelerinin tespiti ve otonom kaçınma algoritmalarını üstlendim.',
            'Kaçınma mantığını görev planlama ve otonom uçuş yazılımıyla bütünleştirerek rakip İHA takibi sırasında aracın kısıtlı hava sahaları dışında kalmasını sağladım.',
            'Python ve ROS2 tabanlı karar düğümlerini ArduPilot SITL ve Gazebo simülasyon ortamlarında test edip uçuş kontrolcüsü ile haberleşmeyi doğruladım.'
          ],
          technologies: ['Python', 'ROS2', 'ArduPilot SITL', 'Gazebo', 'HSS Kaçınma', 'Dinamik Rota Planlama']
        },
        {
          id: 'ika-ida',
          company: 'İKA / İDA OTONOM SİSTEM ÇALIŞMALARI',
          role: 'Otonom Seyrüsefer & Algılama Geliştiricisi',
          location: 'Konya',
          period: 'Üniversite Otonom Araç Çalışmaları',
          type: 'Takım & Ar-Ge · İKA / İDA',
          highlights: [
            'İnsansız Kara Aracı (İKA) ve İnsansız Deniz Aracı (İDA) çalışmalarında ROS2 ve Gazebo üzerinde sensör veri işleme ile otonom seyrüsefer bileşenleri geliştirdim.',
            'LiDAR, kamera ve odometri verilerini ROS2 topic/node yapısında işleyerek engel algılama ve çarpışma kaçınma karar katmanına aktardım.',
            'Bilgisayarlı görü tabanlı nesne tespit çıktılarının araç kontrol komutlarına (hız ve yönelim) güvenli biçimde dönüştürülmesini sağladım.'
          ],
          technologies: ['Python', 'ROS2', 'Gazebo', 'LiDAR', 'OpenCV', 'YOLO', 'Sensör Füzyonu']
        },
        {
          id: 'capsule-omega',
          company: 'CAPSULE OMEGA İHA ÇALIŞMALARI',
          role: 'İHA Yazılım & Otonom Uçuş Geliştiricisi',
          location: 'Konya',
          period: 'Üniversite İHA Çalışmaları',
          type: 'Takım Çalışması · İHA',
          highlights: [
            'Sabit/döner kanatlı İHA görev senaryolarında ArduPilot tabanlı uçuş kontrol entegrasyonu ve yer kontrol yazılımı iletişim akışları üzerinde çalıştım.',
            'Görev bilgisayarı ile otopilot arasında telemetri izleme, rota noktası yönetimi ve otonom görev geçiş mantıklarının geliştirilmesine katkı sundum.'
          ],
          technologies: ['Python', 'ArduPilot', 'MAVLink', 'Otonom Görev', 'Telemetri']
        },
        {
          id: 'btk',
          company: 'BİLGİ TEKNOLOJİLERİ VE İLETİŞİM KURUMU (BTK)',
          role: 'Bilgisayar Mühendisi Stajyeri',
          location: 'Ankara',
          period: 'Haziran 2025 – Temmuz 2025',
          type: 'Staj · Kurumsal Backend & Mimari',
          highlights: [
            'Katmanlı mimari prensiplerine uygun olarak yapılandırılmış kurumsal projede backend tarafında çalışarak RESTful API uç noktaları geliştirdim.',
            'İlişkisel veritabanı şemasının ve tablolar arası ilişkilerin tasarımında yer aldım; yüksek performanslı CRUD operasyonlarını yazdım.',
            'Gereksinim analizi, kodlama ve test aşamalarında görev alarak yazılım yaşam döngüsünü (SDLC) gerçek bir kurumsal proje üzerinde deneyimledim.'
          ],
          technologies: ['C#', '.NET', 'REST API', 'SQL', 'Katmanlı Mimari', 'SDLC']
        },
        {
          id: 'anayurt',
          company: 'ANAYURT SAVUNMA VE TEKNOLOJİ',
          role: 'Bilgisayar Mühendisi Stajyeri',
          location: 'Ankara',
          period: 'Haziran 2024 – Ağustos 2024',
          type: 'Staj · Savunma Sanayii',
          highlights: [
            'Savunma sanayii odaklı projelerde yazılım geliştirme ve sistem entegrasyonu süreçlerinde görev aldım.',
            'Proje ekibiyle birlikte yürütülen geliştirme ve test çalışmalarına doğrudan destek verdim; savunma yazılımı araç ve süreçlerine hızla uyum sağladım.'
          ],
          technologies: ['Savunma Sanayii', 'Sistem Entegrasyonu', 'Yazılım Testi', 'Python', 'C#']
        }
      ]
    },
    projects: {
      title: 'Mühendislik Projeleri',
      subtitle: 'Otonom hava/kara araçları, bilgisayarlı görü, dijital ikiz ve yazılım sistemleri — her projeye tıklayarak tam teknik raporu inceleyebilirsiniz',
      categories: [
        { key: 'all', label: 'Tüm Projeler' },
        { key: 'autonomous', label: 'Otonom & Savunma (SİHA / İKA)' },
        { key: 'vision', label: 'Bilgisayarlı Görü & Güvenlik' },
        { key: 'ai', label: 'Yapay Zekâ & Dijital İkiz' },
        { key: 'software', label: 'Veri & Kurumsal Yazılım' }
      ],
      items: [
        {
          id: 'siha',
          category: 'autonomous',
          title: 'TEKNOFEST Savaşan İHA / SİHA',
          badge: 'SÜİAT-SİHA · Öncelikli Otonom Proje',
          shortDesc: 'Hakemlerce dinamik aktif edilen HSS kısıtlı bölgelerinden otonom kaçınma, dinamik rota planlama ve ArduPilot/ROS2/Gazebo uçuş mimarisi.',
          fullDesc: 'Selçuk Üniversitesi SÜİAT SİHA takımında Hava Savunma Sistemleri (HSS) tespit ve kaçınma modülünü üstlendim. Dinamik olarak etkinleşen sanal kısıtlı bölgelerden güvenli sapma vektörleri üreten algoritmayı görev planlama ve otonom uçuş yazılımına entegre ettim.',
          tags: ['Python', 'ROS2', 'ArduPilot', 'Gazebo', 'HSS Kaçınma', 'Dinamik Rota Planlama'],
          keyFeatures: [
            'Gerçek zamanlı HSS kısıtlı bölge sınır kontrolü ve teğetsel kaçınma vektörü',
            'Rakip İHA takibi sırasında güvenli koridora göre dinamik rota planlama',
            'ArduPilot SITL ve Gazebo ortamlarında ROS2 düğümleriyle uçtan uca doğrulama'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'ika',
          category: 'autonomous',
          title: 'İKA – İnsansız Kara Aracı',
          badge: 'ROS2 & Gazebo · Otonom Kara Robotu',
          shortDesc: 'ROS2 ve Gazebo üzerinde LiDAR çevresel algılama, engel tespiti ve otonom sürüş/navigasyon yazılım mimarisi.',
          fullDesc: 'İnsansız Kara Aracı (İKA) projesinde ROS2 düğüm mimarisi üzerinden LiDAR, kamera ve odometri verilerini işleyerek çevresel algılama, engel tespiti ve otonom sürüş karar akışının geliştirilmesinde görev aldım.',
          tags: ['Python', 'ROS2', 'Gazebo', 'LiDAR', 'OpenCV', 'YOLO', 'Navigasyon'],
          keyFeatures: [
            'ROS2 topic/node yapısıyla 360° LiDAR nokta bulutu ve odometri işleme',
            'Gazebo fizik simülasyonunda engel algılama ve yerel maliyet haritası (costmap) testi',
            'Görüntü işleme tespitlerinin hız ve yönelim (/cmd_vel) kontrolüne aktarımı'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'smart-security',
          category: 'vision',
          title: 'Yapay Zekâ Destekli Akıllı Güvenlik Sistemi',
          badge: 'RT-DETR / YOLO · ByteTrack · MQTT',
          shortDesc: 'Çoklu kamera izleme arayüzü, RT-DETR/YOLO nesne tespiti, ByteTrack takip, insan davranış analizi ve MQTT olay yönetimi.',
          fullDesc: 'Birden fazla kamera akışını eşzamanlı izleyen masaüstü güvenlik uygulamasında RT-DETR ve YOLO tabanlı nesne tespiti, ByteTrack çoklu nesne takibi, davranış analizi katmanı ve MQTT tabanlı gerçek zamanlı olay/alarm iletişimi mimarisi tasarlandı.',
          tags: ['Python', 'RT-DETR', 'YOLO', 'ByteTrack', 'OpenCV', 'MQTT', 'PyQt'],
          keyFeatures: [
            'Çoklu kamera ızgara izleme arayüzü ve canlı tespit/takip katmanı',
            'RT-DETR / YOLO ile nesne tespiti ve ByteTrack ile kimlik sürekliliği (ID tracking)',
            'Bölge ihlali/davranış analizi olaylarının MQTT broker üzerinden anlık dağıtımı'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'digital-twin',
          category: 'ai',
          title: 'Yapay Zekâ Entegreli Dijital İkiz Yer Kontrol İstasyonu',
          badge: 'Dijital İkiz · LLM Copilot · YKİ',
          shortDesc: 'Simülasyon, uçuş kontrol telemetrisi ve LLM tabanlı karar desteğini senkronize eden yer kontrol istasyonu mimarisi.',
          fullDesc: 'Python tabanlı Yer Kontrol İstasyonu (YKİ) uygulamasına LLM karar destek bileşeni ve dijital ikiz senkronizasyonu entegre edilerek uçuş telemetrisi, simülasyon durumu ve operatör öneri akışı tek platformda birleştirildi.',
          tags: ['Python', 'LLM', 'Dijital İkiz', 'ArduPilot', 'PyQt', 'Telemetri'],
          keyFeatures: [
            'Uçuş kontrol verileri ile simülasyon ortamı arasında çift yönlü dijital ikiz eşleşmesi',
            'Anomali ve görev durumunda LLM destekli operatör karar tavsiyeleri',
            'Gerçek zamanlı telemetri, harita/rota ve uyarıları sunan YKİ masaüstü arayüzü'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'unimaliyet',
          category: 'software',
          title: 'ÜniMaliyet',
          badge: 'Veri Analizi · Karşılaştırma Platformu',
          shortDesc: 'Üniversite adayları ve öğrenciler için şehir bazlı barınma, ulaşım ve aylık yaşam maliyeti karşılaştırma ve analiz uygulaması.',
          fullDesc: 'Farklı şehir ve üniversitelerdeki öğrenim yaşam maliyetlerini şeffaf biçimde karşılaştırmak amacıyla geliştirilen ÜniMaliyet; yurt/kira barınma kalemleri, temel yaşam giderleri ve şehir karşılaştırma ekranlarını yapılandırılmış hesaplama modelleriyle sunar.',
          tags: ['React', 'Python', 'REST API', 'Veri Analizi', 'Maliyet Modelleme'],
          keyFeatures: [
            'Şehir ve üniversite bazlı yan yana yaşam maliyeti karşılaştırma ekranları',
            'Barınma (KYK/özel yurt/kira), beslenme ve ulaşım kalemleriyle aylık bütçe hesabı',
            'Açık veri kaynakları ve ağırlıklı gider sepetine dayalı şeffaf hesaplama yöntemi'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'ai-copilot',
          category: 'ai',
          title: 'Yapay Zekâ Destekli Operatör Sistemleri',
          badge: 'İnnova Ar-Ge · Agentic AI',
          shortDesc: 'YOLO/VLM algıları, telemetri ve RAG/MCP tabanlı ajan akışını operatör arayüzünde birleştiren karar destek sistemi.',
          fullDesc: 'İnnova Bilişim Çözümleri stajında geliştirilen LLM tabanlı operatör copilotunda ChromaDB vektör arama, ReAct akıl yürütme döngüsü, MCP araç çağrıları ve görsel algı verileri tek bir PyQt operatör arayüzünde birleştirildi.',
          tags: ['Python', 'LLM', 'RAG', 'ReAct', 'MCP', 'ChromaDB', 'VLM', 'YOLO', 'PyQt'],
          keyFeatures: [
            'ChromaDB tabanlı RAG bağlam çekme ve ReAct adım adım akıl yürütme',
            'MCP üzerinden harici telemetri/analiz araçlarının tetiklenmesi',
            'YOLO tespitleri ve VLM sahne özetinin PyQt operatör ekranında birleşimi'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'call-center',
          category: 'software',
          title: 'Çağrı Merkezi Kurumsal Uygulaması',
          badge: 'Full-stack .NET & SQL',
          shortDesc: 'C# ve .NET ile geliştirilen, RESTful API servisleri ve ilişkisel veritabanı tasarımını içeren kurumsal uygulama.',
          fullDesc: 'Katmanlı mimari üzerinde REST API uç noktaları, kimlik doğrulama, çağrı kuyruk yönetimi ve ilişkisel SQL şema tasarımı uçtan uca geliştirildi.',
          tags: ['C#', '.NET', 'REST API', 'SQL', 'Katmanlı Mimari'],
          keyFeatures: [
            'Katmanlı mimaride RESTful API servisleri ve rol tabanlı yetkilendirme',
            'Normalize edilmiş ilişkisel SQL şeması ve CRUD operasyonları',
            'Çağrı kuyruk takibi ve kurumsal raporlama ekranları'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'accounting',
          category: 'software',
          title: 'Akıllı Muhasebe & Finans Uygulaması',
          badge: 'Masaüstü Yazılım & Ürün Yönetimi',
          shortDesc: 'İşletmelerin kasa, stok, cari ve fatura süreçlerini dijitalleştiren C# ve SQL tabanlı masaüstü yazılımı.',
          fullDesc: 'C# ve SQL kullanılarak geliştirilen muhasebe ve finans uygulaması; gerçek işletme süreçlerine uyarlanarak sahada kullanıldı ve ürün geliştirme deneyimi kazandırdı.',
          tags: ['C#', 'SQL', 'Masaüstü Yazılım', 'Ürün Yönetimi'],
          keyFeatures: [
            'Kasa, stok, cari hesap ve fatura yönetimi',
            'Gerçek işletmelerde kurulum, müşteri geri bildirimi ve süreç uyarlaması',
            'Otomatik finansal raporlama modülleri'
          ],
          github: 'https://github.com/hikmetdev'
        }
      ]
    },
    skills: {
      title: 'Teknik Yetenekler',
      subtitle: 'Gerçek projelerde ve stajlarda aktif kullanılan mühendislik teknolojileri — abartısız, doğrudan proje bağlantılı teknoloji kartları',
      categories: [
        {
          id: 'programming',
          title: 'Programlama',
          description: 'Otonom sistemler, masaüstü ve kurumsal uygulamalarda aktif kullanılan diller.',
          items: [
            { name: 'Python', note: 'ROS2, AI, Görüntü İşleme' },
            { name: 'C#', note: '.NET, Masaüstü & Backend' },
            { name: 'Java', note: 'Nesne Yönelimli Geliştirme' }
          ],
          projects: ['siha', 'ika', 'call-center']
        },
        {
          id: 'backend',
          title: 'Backend',
          description: 'Katmanlı mimaride servis tasarımı, veri modelleri ve API entegrasyonu.',
          items: [
            { name: '.NET', note: 'Kurumsal Uygulama Mimarisi' },
            { name: 'REST API', note: 'Servis Uç Noktaları & Entegrasyon' },
            { name: 'SQL', note: 'İlişkisel Şema & CRUD' }
          ],
          projects: ['call-center', 'unimaliyet']
        },
        {
          id: 'frontend',
          title: 'Frontend',
          description: 'Web arayüzleri ve operatör masaüstü kontrol panelleri.',
          items: [
            { name: 'React', note: 'Bileşen Mimarisi & Web UI' },
            { name: 'PyQt', note: 'Yer Kontrol & İzleme Arayüzü' }
          ],
          projects: ['unimaliyet', 'digital-twin', 'smart-security']
        },
        {
          id: 'robotics',
          title: 'Robotics',
          description: 'Hava ve kara araçları için otonom seyrüsefer ve uçuş kontrol altyapısı.',
          items: [
            { name: 'ROS2', note: 'Node, Topic, Service Mimarisi' },
            { name: 'ArduPilot', note: 'SITL, MAVLink & Görev Yönetimi' }
          ],
          projects: ['siha', 'ika']
        },
        {
          id: 'simulation',
          title: 'Simulation',
          description: 'Saha öncesi fizik, sensör ve görev doğrulama ortamları.',
          items: [
            { name: 'Gazebo', note: 'İHA / İKA Fizik & Sensör Simülasyonu' },
            { name: 'ArduPilot SITL', note: 'Software-in-the-Loop Test' }
          ],
          projects: ['siha', 'ika', 'digital-twin']
        },
        {
          id: 'vision',
          title: 'Computer Vision',
          description: 'Çoklu kamera algılama, nesne takibi ve gerçek zamanlı görüntü işleme.',
          items: [
            { name: 'OpenCV', note: 'Görüntü İşleme & Ön İşleme' },
            { name: 'YOLO', note: 'Gerçek Zamanlı Nesne Tespiti' },
            { name: 'RT-DETR', note: 'Transformer Tabanlı Tespit' },
            { name: 'ByteTrack', note: 'Çoklu Nesne Takibi (MOT)' }
          ],
          projects: ['smart-security', 'ika', 'ai-copilot']
        },
        {
          id: 'ai',
          title: 'AI',
          description: 'Karar destek ajanları, vektör arama ve çoklu model iş akışları.',
          items: [
            { name: 'LLM', note: 'Agentic Copilot, RAG, MCP' },
            { name: 'Machine Learning', note: 'Model Entegrasyonu & Analiz' }
          ],
          projects: ['digital-twin', 'ai-copilot', 'smart-security']
        },
        {
          id: 'tools',
          title: 'Tools',
          description: 'Sürüm kontrolü, konteynerizasyon, işletim sistemi ve mesajlaşma.',
          items: [
            { name: 'Git', note: 'Sürüm Kontrolü & Ekip Akışı' },
            { name: 'Linux', note: 'Ubuntu & ROS2 Çalışma Ortamı' },
            { name: 'Docker', note: 'İzole Çalışma & Dağıtım' },
            { name: 'MQTT', note: 'Olay Tabanlı Veri İletişimi' }
          ],
          projects: ['siha', 'ika', 'smart-security']
        }
      ]
    },
    education: {
      title: 'Eğitim, Başarılar & İlgi Alanları',
      subtitle: 'Akademik temel, yarışma ve takım çalışmaları, sertifika/yetkinlik özeti ve referans',
      university: {
        name: 'Selçuk Üniversitesi',
        degree: 'Bilgisayar Mühendisliği Lisans',
        location: 'Konya, Türkiye',
        period: '2023 – 2027',
        gpa: 'GPA: 2.9 / 4.0',
        note: 'SÜİAT-SİHA ve Otonom Araç Çalışmaları Aktif Üyesi'
      },
      languages: [
        { name: 'Türkçe', level: 'Anadil' },
        { name: 'İngilizce', level: 'B1 (Teknik Dokümantasyon)' }
      ],
      competitions: [
        {
          title: 'TEKNOFEST Savaşan İHA (SİHA)',
          org: 'Selçuk Üniversitesi SÜİAT-SİHA Takımı',
          detail: 'Hava Savunma Sistemleri (HSS) sanal kısıtlı bölge kaçınma modülü ve görev yazılımı entegrasyonu.'
        },
        {
          title: 'İnsansız Kara & Deniz Araçları (İKA / İDA)',
          org: 'Üniversite Otonom Sistem Çalışmaları',
          detail: 'ROS2, Gazebo ve LiDAR/kamera sensör füzyonu ile otonom sürüş ve engel algılama geliştirme.'
        },
        {
          title: 'Capsule Omega İHA Çalışmaları',
          org: 'Üniversite Havacılık Ekibi',
          detail: 'ArduPilot görev yazılımı, telemetri izleme ve otonom uçuş akışı entegrasyonu.'
        }
      ],
      certificates: [
        {
          title: 'Savunma Sanayii & Kurumsal Ar-Ge Stajları',
          issuer: 'Anayurt Savunma · BTK · İnnova Bilişim',
          note: 'Resmî staj dönemleri tamamlanmış / planlanmış mühendislik deneyimleri (2024–2026).'
        },
        {
          title: 'ROS2, ArduPilot SITL & Gazebo Uygulamalı Çalışmaları',
          issuer: 'SÜİAT-SİHA & Otonom Araç Takım Projeleri',
          note: 'Simülasyon doğrulamalı otonom seyrüsefer ve görev yazılımı geliştirme pratiği.'
        },
        {
          title: 'Sertifika Belgeleri (Doğrulama & PDF Arşivi)',
          issuer: 'Talep Üzerine Paylaşılır',
          note: 'Eğitim ve katılım sertifikaları başvuru sürecinde doğrulama amacıyla paylaşılabilir.'
        }
      ],
      interests: [
        'Autonomous Systems & Guidance',
        'Robotics (ROS2 / Gazebo)',
        'Defense & Aerospace Software',
        'Computer Vision (RT-DETR / YOLO / ByteTrack)',
        'Agentic AI & Digital Twin GCS'
      ],
      reference: {
        name: 'Sedat SARIKAYA',
        title: 'İnnova Bilişim Çözümleri — Ar-Ge Teşvikleri Yönetimi Eksperi',
        email: 'ssarikaya@innova.com.tr',
        phone: '+90 537 503 93 23'
      }
    },
    contact: {
      title: 'İletişime Geçin',
      subtitle: 'Staj, savunma teknolojileri, otonom sistemler ve yazılım mühendisliği projeleri için bana ulaşabilirsiniz.',
      phone: '+90 531 451 53 30',
      email: 'halanli025@gmail.com',
      location: 'Konya, Türkiye',
      linkedin: 'https://linkedin.com/in/hikmet-alanlı',
      github: 'https://github.com/hikmetdev',
      formTitle: 'Hızlı Mesaj Gönder',
      formNamePlaceholder: 'Adınız Soyadınız',
      formEmailPlaceholder: 'E-posta Adresiniz',
      formSubjectPlaceholder: 'Konu (Örn: Staj / Proje Görüşmesi)',
      formMessagePlaceholder: 'Mesajınızı yazınız...',
      formSubmit: 'Mesaj Gönder',
      copySuccess: 'Kopyalandı!'
    },
    footer: {
      rights: '© 2026 Hikmet Alanlı. Tüm hakları saklıdır.',
      tagline: 'Otonom Sistemler · Robotik · Yapay Zekâ · Savunma Yazılımları'
    }
  },

  en: {
    hero: {
      statusBadge: 'Defense Tech · Autonomous Systems · Artificial Intelligence',
      name: 'Hikmet Alanlı',
      title: 'Computer Engineer | Autonomous Systems, Robotics & AI',
      subheading: 'Defense Tech · UAV/UGV Autonomy · Computer Vision · Software Engineering',
      bio: 'Computer Engineering student at Selçuk University focused on defense technology, autonomous vehicles, and AI engineering. Built ROS2, ArduPilot SITL, and Gazebo modules for HSS avoidance and autonomous navigation across TEKNOFEST Combat UAV (SİHA), UGV/USV, and Capsule Omega UAV initiatives. Completed engineering internships at İnnova Bilişim Çözümleri (Agentic AI, RAG, MCP, VLM/YOLO), BTK (layered .NET RESTful backends), and Anayurt Defense & Technology.',
      expertiseAreas: [
        'Autonomous Systems',
        'Robotics',
        'Artificial Intelligence',
        'Computer Vision',
        'Software Engineering'
      ],
      actions: {
        projects: 'Explore Projects',
        experience: 'Experience',
        contact: 'Contact Me',
        downloadCv: 'Download CV (PDF)'
      }
    },
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      simulator: 'Simulator',
      profile: 'Profile & Education',
      contact: 'Contact'
    },
    interactiveWidget: {
      title: 'SITL Telemetry Simulator',
      subtitle: 'Interactive ROS2 / ArduPilot autonomous decision flow demonstration',
      modes: {
        siha: 'UAV (HSS avoidance)',
        ika: 'UGV (ROS2 and LiDAR)'
      },
      status: 'SYSTEM ONLINE',
      liveLogsTitle: 'Real-time Event & Telemetry Stream'
    },
    experience: {
      title: 'Experience, Internships & Team Work',
      subtitle: 'Chronological timeline across defense industry, AI R&D, enterprise backend, and autonomous vehicle teams',
      items: [
        {
          id: 'innova',
          company: 'İNNOVA BİLİŞİM ÇÖZÜMLERİ A.Ş.',
          role: 'Computer Engineering Intern',
          location: 'Ankara, TR',
          period: 'July 2026 – August 2026',
          type: 'Internship · R&D / Artificial Intelligence',
          highlights: [
            'Built LLM-based agentic AI applications combining RAG context retrieval, external tool calling, and step-by-step ReAct reasoning loops.',
            'In a UAV operator decision-support copilot, unified YOLO object detections, VLM scene interpretation, and live telemetry into a single agent pipeline.',
            'Worked on ChromaDB vector search, MCP (Model Context Protocol) tool integration, and PyQt desktop operator interface development.'
          ],
          technologies: ['Python', 'Agentic AI', 'LLM', 'RAG', 'ReAct', 'MCP', 'ChromaDB', 'VLM', 'YOLO', 'PyQt']
        },
        {
          id: 'suiat-siha',
          company: 'SELÇUK UNIVERSITY SÜİAT-SİHA TEAM',
          role: 'Autonomous Systems & Mission Software Developer',
          location: 'Konya, TR',
          period: 'TEKNOFEST Combat UAV Term',
          type: 'Team Experience · UAV / SİHA',
          highlights: [
            'Owned the Air Defense System (HSS) detection and avoidance module for referee-activated virtual restricted zones.',
            'Integrated avoidance logic with mission planning and flight control so the UAV remains clear of active zones even during competitive engagements.',
            'Tested Python and ROS2 decision nodes inside ArduPilot SITL and Gazebo simulations to validate flight controller synchronization.'
          ],
          technologies: ['Python', 'ROS2', 'ArduPilot SITL', 'Gazebo', 'HSS Avoidance', 'Dynamic Path Planning']
        },
        {
          id: 'ika-ida',
          company: 'UGV / USV (İKA / İDA) AUTONOMOUS SYSTEMS',
          role: 'Autonomous Navigation & Perception Developer',
          location: 'Konya, TR',
          period: 'University Autonomous Vehicle Projects',
          type: 'Team & R&D · UGV / USV',
          highlights: [
            'Developed ROS2 and Gazebo sensor processing and autonomous navigation components for Unmanned Ground and Surface Vehicle initiatives.',
            'Processed LiDAR, camera, and odometry streams via ROS2 topics/nodes to drive obstacle perception and collision avoidance.',
            'Integrated computer vision detections cleanly with vehicle velocity and steering control commands.'
          ],
          technologies: ['Python', 'ROS2', 'Gazebo', 'LiDAR', 'OpenCV', 'YOLO', 'Sensor Fusion']
        },
        {
          id: 'capsule-omega',
          company: 'CAPSULE OMEGA UAV INITIATIVE',
          role: 'UAV Software & Autonomous Flight Contributor',
          location: 'Konya, TR',
          period: 'University UAV Work',
          type: 'Team Work · UAV',
          highlights: [
            'Contributed to ArduPilot flight control integration and ground station telemetry workflows for autonomous UAV mission profiles.',
            'Supported companion-computer to autopilot communication, waypoint management, and autonomous mode transition logic.'
          ],
          technologies: ['Python', 'ArduPilot', 'MAVLink', 'Autonomous Missions', 'Telemetry']
        },
        {
          id: 'btk',
          company: 'INFORMATION & COMMUNICATION TECHNOLOGIES AUTHORITY (BTK)',
          role: 'Computer Engineering Intern',
          location: 'Ankara, TR',
          period: 'June 2025 – July 2025',
          type: 'Internship · Enterprise Backend & Architecture',
          highlights: [
            'Engineered RESTful API endpoints on the backend of an enterprise project structured around layered architecture.',
            'Participated in relational database schema design and implemented performant CRUD operations.',
            'Contributed across requirement analysis, implementation, and testing throughout the software development lifecycle (SDLC).'
          ],
          technologies: ['C#', '.NET', 'REST API', 'SQL', 'Layered Architecture', 'SDLC']
        },
        {
          id: 'anayurt',
          company: 'ANAYURT DEFENSE AND TECHNOLOGY',
          role: 'Computer Engineering Intern',
          location: 'Ankara, TR',
          period: 'June 2024 – August 2024',
          type: 'Internship · Defense Industry',
          highlights: [
            'Participated in software development and system integration pipelines for defense-focused engineering projects.',
            'Supported team-wide development and software testing cycles while rapidly adapting to defense engineering toolchains.'
          ],
          technologies: ['Defense Industry', 'System Integration', 'Software Testing', 'Python', 'C#']
        }
      ]
    },
    projects: {
      title: 'Engineering Projects',
      subtitle: 'Autonomous aerial & ground robotics, computer vision, digital twins, and software platforms — select any project for the full technical breakdown',
      categories: [
        { key: 'all', label: 'All Projects' },
        { key: 'autonomous', label: 'Autonomous & Defense (UAV / UGV)' },
        { key: 'vision', label: 'Computer Vision & Security' },
        { key: 'ai', label: 'AI & Digital Twin' },
        { key: 'software', label: 'Data & Enterprise Software' }
      ],
      items: [
        {
          id: 'siha',
          category: 'autonomous',
          title: 'TEKNOFEST Combat UAV / SİHA',
          badge: 'SÜİAT-SİHA · Priority Autonomous Project',
          shortDesc: 'Autonomous avoidance of dynamically activated HSS zones, dynamic route replanning, and ArduPilot/ROS2/Gazebo flight architecture.',
          fullDesc: 'Led the Air Defense System (HSS) detection and avoidance module in Selçuk University SÜİAT Combat UAV team, integrating dynamic avoidance vectors with autonomous mission planning in ArduPilot SITL and Gazebo.',
          tags: ['Python', 'ROS2', 'ArduPilot', 'Gazebo', 'HSS Avoidance', 'Dynamic Path Planning'],
          keyFeatures: [
            'Real-time HSS virtual restricted zone boundary checks and tangential avoidance vectors',
            'Dynamic route replanning around active threat bubbles during competitive UAV missions',
            'End-to-end validation with ROS2 nodes across ArduPilot SITL and Gazebo'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'ika',
          category: 'autonomous',
          title: 'UGV – Unmanned Ground Vehicle (İKA)',
          badge: 'ROS2 & Gazebo · Autonomous Ground Robot',
          shortDesc: 'LiDAR environmental perception, obstacle detection, and autonomous driving/navigation architecture built with ROS2 and Gazebo.',
          fullDesc: 'Developed autonomous ground vehicle software components in Python and ROS2, processing LiDAR, camera, and odometry feeds in Gazebo and physical test setups to guide obstacle avoidance and drive control.',
          tags: ['Python', 'ROS2', 'Gazebo', 'LiDAR', 'OpenCV', 'YOLO', 'Navigation'],
          keyFeatures: [
            '360° LiDAR point-cloud and odometry ingestion over ROS2 topic/node graphs',
            'Gazebo physics simulation for obstacle perception and local costmap validation',
            'Vision detection outputs fused into velocity and steering (/cmd_vel) control'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'smart-security',
          category: 'vision',
          title: 'AI-Powered Smart Security System',
          badge: 'RT-DETR / YOLO · ByteTrack · MQTT',
          shortDesc: 'Multi-camera monitoring UI, RT-DETR/YOLO object detection, ByteTrack tracking, behavior analysis architecture, and MQTT event messaging.',
          fullDesc: 'Designed a multi-camera desktop surveillance architecture combining RT-DETR/YOLO object detection, ByteTrack multi-object tracking, human behavior analysis, and real-time MQTT event distribution.',
          tags: ['Python', 'RT-DETR', 'YOLO', 'ByteTrack', 'OpenCV', 'MQTT', 'PyQt'],
          keyFeatures: [
            'Multi-camera grid monitoring desktop interface with live detection overlays',
            'RT-DETR / YOLO inference paired with ByteTrack persistent ID tracking',
            'Behavior analysis triggers published as structured events over an MQTT broker'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'digital-twin',
          category: 'ai',
          title: 'AI-Integrated Digital Twin Ground Control Station',
          badge: 'Digital Twin · LLM Copilot · GCS',
          shortDesc: 'Ground control station synchronizing flight telemetry, simulation state, and LLM-based operator decision support.',
          fullDesc: 'Integrated LLM decision-support components and digital twin synchronization into a Python Ground Control Station (GCS), uniting flight control telemetry, simulation state, and tactical recommendations.',
          tags: ['Python', 'LLM', 'Digital Twin', 'ArduPilot', 'PyQt', 'Telemetry'],
          keyFeatures: [
            'Bidirectional digital twin sync between flight control telemetry and simulation',
            'LLM-assisted operator recommendations and anomaly checklists',
            'Unified PyQt ground control station interface for mission monitoring'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'unimaliyet',
          category: 'software',
          title: 'ÜniMaliyet',
          badge: 'Data Analytics · Cost Comparison Platform',
          shortDesc: 'University and city living cost comparison platform analyzing housing, transit, and monthly student expenses.',
          fullDesc: 'Built to help prospective students compare real living costs across Turkish cities and universities through structured housing analysis, weighted expense baskets, and interactive city comparison screens.',
          tags: ['React', 'Python', 'REST API', 'Data Analysis', 'Cost Modeling'],
          keyFeatures: [
            'Side-by-side university and city cost comparison views',
            'Housing (dormitory/rent), food, and transit breakdown models',
            'Transparent expense-basket calculation methodology over structured sources'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'ai-copilot',
          category: 'ai',
          title: 'AI-Assisted Operator Systems',
          badge: 'Innova R&D · Agentic AI',
          shortDesc: 'Operator decision-support flow uniting YOLO/VLM perception, live telemetry, and RAG/MCP reasoning.',
          fullDesc: 'Engineered during the Innova R&D internship to combine ChromaDB vector retrieval, ReAct reasoning loops, MCP tool calls, and YOLO/VLM perception inside a PyQt operator interface.',
          tags: ['Python', 'LLM', 'RAG', 'ReAct', 'MCP', 'ChromaDB', 'VLM', 'YOLO', 'PyQt'],
          keyFeatures: [
            'ChromaDB RAG context retrieval and ReAct multi-step reasoning',
            'MCP tool invocation for live telemetry and mission data queries',
            'YOLO detections and VLM scene summaries unified in a PyQt desktop view'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'call-center',
          category: 'software',
          title: 'Enterprise Call Center Application',
          badge: 'Full-stack .NET & SQL',
          shortDesc: 'Enterprise call management system built with C#, .NET RESTful APIs, and relational SQL database design.',
          fullDesc: 'Contributed across frontend and backend layers to implement REST API endpoints, authentication, call queue orchestration, and normalized SQL database schemas.',
          tags: ['C#', '.NET', 'REST API', 'SQL', 'Layered Architecture'],
          keyFeatures: [
            'Layered .NET RESTful API endpoints with role-based access control',
            'Normalized relational SQL schema and optimized CRUD queries',
            'Queue management and operational audit workflows'
          ],
          github: 'https://github.com/hikmetdev'
        },
        {
          id: 'accounting',
          category: 'software',
          title: 'Smart Accounting & Finance Software',
          badge: 'Desktop Software & Product Rollout',
          shortDesc: 'Desktop financial ledger and invoicing application built with C# and SQL for small business workflows.',
          fullDesc: 'Built with C# and SQL to digitize cashflow, inventory, accounts, and invoicing, then adapted directly to real business workflows through customer deployment and feedback.',
          tags: ['C#', 'SQL', 'Desktop Software', 'Product Management'],
          keyFeatures: [
            'Cashflow, inventory, ledger accounts, and invoice tracking',
            'Real-world business adaptation, deployment, and customer feedback cycles',
            'Automated financial reporting views'
          ],
          github: 'https://github.com/hikmetdev'
        }
      ]
    },
    skills: {
      title: 'Technical Skills',
      subtitle: 'Categorized engineering stack grounded in real projects and internships — directly linked to the systems built with each technology',
      categories: [
        {
          id: 'programming',
          title: 'Programming',
          description: 'Core languages used across robotics, AI pipelines, and enterprise systems.',
          items: [
            { name: 'Python', note: 'ROS2, AI, Computer Vision' },
            { name: 'C#', note: '.NET, Desktop & Backend' },
            { name: 'Java', note: 'Object-Oriented Systems' }
          ],
          projects: ['siha', 'ika', 'call-center']
        },
        {
          id: 'backend',
          title: 'Backend',
          description: 'Layered service architecture, relational data design, and RESTful APIs.',
          items: [
            { name: '.NET', note: 'Enterprise Service Architecture' },
            { name: 'REST API', note: 'Endpoint Design & Integration' },
            { name: 'SQL', note: 'Relational Schema & CRUD' }
          ],
          projects: ['call-center', 'unimaliyet']
        },
        {
          id: 'frontend',
          title: 'Frontend',
          description: 'Interactive web interfaces and desktop operator control stations.',
          items: [
            { name: 'React', note: 'Component UI & Web Dashboards' },
            { name: 'PyQt', note: 'GCS & Monitoring Interfaces' }
          ],
          projects: ['unimaliyet', 'digital-twin', 'smart-security']
        },
        {
          id: 'robotics',
          title: 'Robotics',
          description: 'Autonomous navigation, flight stacks, and inter-node messaging.',
          items: [
            { name: 'ROS2', note: 'Nodes, Topics & Services' },
            { name: 'ArduPilot', note: 'SITL, MAVLink & Mission Control' }
          ],
          projects: ['siha', 'ika']
        },
        {
          id: 'simulation',
          title: 'Simulation',
          description: 'Physics, sensor, and flight validation environments before field deployment.',
          items: [
            { name: 'Gazebo', note: 'UAV / UGV Physics & Sensor Sim' },
            { name: 'ArduPilot SITL', note: 'Software-in-the-Loop Testing' }
          ],
          projects: ['siha', 'ika', 'digital-twin']
        },
        {
          id: 'vision',
          title: 'Computer Vision',
          description: 'Multi-camera object detection, tracking, and real-time image pipelines.',
          items: [
            { name: 'OpenCV', note: 'Frame Processing & Calibration' },
            { name: 'YOLO', note: 'Real-Time Object Detection' },
            { name: 'RT-DETR', note: 'Transformer Object Detection' },
            { name: 'ByteTrack', note: 'Multi-Object Tracking (MOT)' }
          ],
          projects: ['smart-security', 'ika', 'ai-copilot']
        },
        {
          id: 'ai',
          title: 'AI',
          description: 'Decision-support agents, vector search, and machine learning integration.',
          items: [
            { name: 'LLM', note: 'Agentic Copilot, RAG & MCP' },
            { name: 'Machine Learning', note: 'Model Integration & Analytics' }
          ],
          projects: ['digital-twin', 'ai-copilot', 'smart-security']
        },
        {
          id: 'tools',
          title: 'Tools',
          description: 'Version control, containerization, Linux robotics hosts, and messaging.',
          items: [
            { name: 'Git', note: 'Version Control & Collaboration' },
            { name: 'Linux', note: 'Ubuntu & ROS2 Environments' },
            { name: 'Docker', note: 'Containerized Environments' },
            { name: 'MQTT', note: 'Event-Driven Telemetry Messaging' }
          ],
          projects: ['siha', 'ika', 'smart-security']
        }
      ]
    },
    education: {
      title: 'Education, Achievements & Interests',
      subtitle: 'Academic foundation, competition & team milestones, certificates overview, and verified reference',
      university: {
        name: 'Selçuk University',
        degree: 'B.S. in Computer Engineering',
        location: 'Konya, Turkey',
        period: '2023 – 2027',
        gpa: 'GPA: 2.9 / 4.0',
        note: 'Active Member of SÜİAT-SİHA & Autonomous Systems Teams'
      },
      languages: [
        { name: 'Turkish', level: 'Native' },
        { name: 'English', level: 'B1 (Technical Documentation)' }
      ],
      competitions: [
        {
          title: 'TEKNOFEST Combat UAV (SİHA)',
          org: 'Selçuk University SÜİAT-SİHA Team',
          detail: 'Developed Air Defense System (HSS) virtual restricted-zone avoidance and flight software integration.'
        },
        {
          title: 'Unmanned Ground & Surface Vehicles (İKA / İDA)',
          org: 'University Autonomous Vehicle Work',
          detail: 'ROS2, Gazebo, and LiDAR/camera sensor fusion for obstacle perception and autonomous driving.'
        },
        {
          title: 'Capsule Omega UAV Initiative',
          org: 'University Aviation Team',
          detail: 'ArduPilot mission integration, telemetry monitoring, and autonomous flight workflow support.'
        }
      ],
      certificates: [
        {
          title: 'Defense Industry & Enterprise R&D Internships',
          issuer: 'Anayurt Defense · BTK · İnnova Bilişim',
          note: 'Official engineering internship terms across defense integration, backend APIs, and Agentic AI (2024–2026).'
        },
        {
          title: 'Applied ROS2, ArduPilot SITL & Gazebo Engineering',
          issuer: 'SÜİAT-SİHA & Autonomous Systems Projects',
          note: 'Hands-on simulation validation and autonomous guidance workflow implementation.'
        },
        {
          title: 'Certificates & Verification Archive',
          issuer: 'Available Upon Request',
          note: 'Course and participation certificates can be provided for verification during internship applications.'
        }
      ],
      interests: [
        'Autonomous Systems & Guidance',
        'Robotics (ROS2 / Gazebo)',
        'Defense & Aerospace Software',
        'Computer Vision (RT-DETR / YOLO / ByteTrack)',
        'Agentic AI & Digital Twin GCS'
      ],
      reference: {
        name: 'Sedat SARIKAYA',
        title: 'İnnova Bilişim Çözümleri — R&D Incentives Management Expert',
        email: 'ssarikaya@innova.com.tr',
        phone: '+90 537 503 93 23'
      }
    },
    contact: {
      title: 'Get In Touch',
      subtitle: 'Reach out for internships, defense technology, autonomous systems, or software engineering collaboration.',
      phone: '+90 531 451 53 30',
      email: 'halanli025@gmail.com',
      location: 'Konya, Turkey',
      linkedin: 'https://linkedin.com/in/hikmet-alanlı',
      github: 'https://github.com/hikmetdev',
      formTitle: 'Send a Message',
      formNamePlaceholder: 'Your Name',
      formEmailPlaceholder: 'Your Email',
      formSubjectPlaceholder: 'Subject (e.g., Internship / Project Inquiry)',
      formMessagePlaceholder: 'Type your message here...',
      formSubmit: 'Send Message',
      copySuccess: 'Copied!'
    },
    footer: {
      rights: '© 2026 Hikmet Alanlı. All rights reserved.',
      tagline: 'Autonomous Systems · Robotics · Artificial Intelligence · Defense Software'
    }
  }
};
