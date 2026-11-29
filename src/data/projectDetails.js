const details = {
  tr: {
    siha: {
      objective: 'Sanal olarak etkinleştirilen Hava Savunma Sistemi (HSS) bölgelerine göre uçuş rotasını güncellemek.',
      contribution: 'Mevcut proje anlatımına göre HSS kaçınma modülü ve görev planlama/uçuş yazılımı entegrasyonunda çalıştım.',
      architecture: 'ROS2 tabanlı kaçınma ve rota planlama bileşenleri, ArduPilot SITL uçuş kontrolü ve Gazebo simülasyon ortamıyla birlikte ele alındı.',
      validation: 'CV içeriğim Python/ROS2 modüllerinin ArduPilot SITL ve Gazebo içinde test edildiğini belirtiyor. Bu portföyde ayrıca test kaydı, ölçüm veya sonuç ekranı yayımlanmıyor.'
    },
    ika: {
      objective: 'Sensör verisini otonom kara aracı seyrüsefer bileşenlerine taşıyan ROS2 yazılım akışını desteklemek.',
      contribution: 'Proje açıklamam ROS2 düğümlerinde LiDAR/kamera/odometri telemetrisi işleme ve görüntü tabanlı algılama entegrasyonundaki katkımı kapsıyor.',
      architecture: 'Sensörler → ROS2 düğümleri → algılama ve seyrüsefer karar bileşenleri → sürüş kontrolü.',
      validation: 'Paylaşılabilir test raporu veya ölçüm sonucu sağlanmadı; bu nedenle sonuç metriği gösterilmiyor.'
    },
    'digital-twin': {
      objective: 'Uçuş simülasyonu, telemetri ve operatör karar desteğini tek bir yer kontrol istasyonu yaklaşımında bir araya getirmek.',
      contribution: 'Python yer kontrol istasyonuna LLM tabanlı copilot entegrasyonu ve bileşenler arası senkronizasyon üzerinde çalıştım.',
      architecture: 'Yer kontrol arayüzü; uçuş telemetrisi ve simülasyonla eşleşir, AI karar desteğini operatöre sunar.',
      validation: 'Kamuya açık test kaydı veya ölçüm raporu mevcut değil. Şema mimariyi açıklar; çalıştırılmış bir ekran görüntüsü değildir.'
    },
    'ai-copilot': {
      objective: 'Görsel algılama çıktısı ve araç telemetrisini operatör karar desteği için aynı AI akışında toplamak.',
      contribution: 'İnnova stajı açıklamam; RAG, tool calling, ReAct, ChromaDB, MCP, YOLO/VLM ve PyQt bileşenlerinde çalıştığımı belirtiyor.',
      architecture: 'Telemetri + YOLO/VLM algıları → RAG/ChromaDB bağlamı → ReAct ve MCP araç akışı → PyQt operatör arayüzü.',
      validation: 'Burada ürün performansı veya doğruluk iddiası sunulmuyor. Paylaşılabilir test raporu ve proje deposu bağlantısı sağlanmadı.'
    },
    'call-center': {
      objective: 'Çağrı merkezi iş akışlarını arayüz, API ve ilişkisel veri katmanlarıyla desteklemek.',
      contribution: 'Mevcut proje anlatımım frontend/backend geliştirme, REST uç noktaları, kimlik doğrulama, kuyruk yönetimi ve SQL şeması çalışmalarını içeriyor.',
      architecture: 'İstemci arayüzü → .NET REST servisleri ve uygulama katmanı → ilişkisel SQL veritabanı.',
      validation: 'Kamuya açık test raporu, ölçüm sonucu veya projeye özel depo bağlantısı sağlanmadı.'
    },
    accounting: {
      objective: 'Muhasebe ve finans kayıtlarını masaüstü yazılımıyla dijitalleştirmek.',
      contribution: 'C# ve SQL ile uygulama geliştirme; gerçek iş akışlarına uyarlama, müşteri geri bildirimi ve ürünün satış süreçlerine katkı.',
      architecture: 'Masaüstü kullanıcı arayüzü → C# uygulama mantığı → SQL veri saklama katmanı.',
      validation: 'CV açıklamam gerçek iş akışlarına uyarlama ve satış deneyimini kaydediyor. Ayrı test raporu veya performans ölçümü yayımlanmıyor.'
    }
  },
  en: {
    siha: {
      objective: 'Adapt mission routing to referee activated virtual Air Defense System (HSS) zones.',
      contribution: 'My existing project description attributes the HSS avoidance module and its mission planning / flight software integration to my work.',
      architecture: 'ROS2 avoidance and route planning components work with ArduPilot SITL flight control and the Gazebo simulation environment.',
      validation: 'My CV states that Python/ROS2 modules were tested in ArduPilot SITL and Gazebo. This portfolio does not publish test logs, measurements, or result screenshots.'
    },
    ika: {
      objective: 'Support the ROS2 software flow that carries sensor data into autonomous ground vehicle navigation components.',
      contribution: 'My project description covers processing LiDAR/camera/odometry telemetry in ROS2 nodes and integrating vision based perception.',
      architecture: 'Sensors → ROS2 nodes → perception and navigation decisions → drive control.',
      validation: 'No shareable test report or measured result was provided, so no result metric is shown.'
    },
    'digital-twin': {
      objective: 'Bring flight simulation, telemetry, and operator decision support together in a ground control station approach.',
      contribution: 'I worked on integrating an LLM based copilot into a Python ground control station and synchronizing its components.',
      architecture: 'The ground control interface is paired with flight telemetry and simulation, then presents AI decision support to the operator.',
      validation: 'No public test record or measurement report is available. The diagram explains architecture and is not a captured running screen.'
    },
    'ai-copilot': {
      objective: 'Combine visual perception outputs and vehicle telemetry in an AI flow for operator decision support.',
      contribution: 'My Innova internship description covers work with RAG, tool calling, ReAct, ChromaDB, MCP, YOLO/VLM, and PyQt components.',
      architecture: 'Telemetry + YOLO/VLM perception → RAG/ChromaDB context → ReAct and MCP tool flow → PyQt operator interface.',
      validation: 'No product performance or accuracy claim is made here. No shareable test report or project repository URL was provided.'
    },
    'call-center': {
      objective: 'Support call center workflows across interface, API, and relational data layers.',
      contribution: 'My existing project description covers frontend/backend development, REST endpoints, authentication, queue management, and SQL schema work.',
      architecture: 'Client interface → .NET REST services and application layer → relational SQL database.',
      validation: 'No public test report, measured result, or project specific repository URL was provided.'
    },
    accounting: {
      objective: 'Digitize accounting and finance records in a desktop application.',
      contribution: 'Developed the application in C# and SQL and contributed to workflow adaptation, customer feedback, and sales.',
      architecture: 'Desktop user interface → C# application logic → SQL persistence layer.',
      validation: 'My CV records real workflow adaptation and sales experience. No separate test report or performance measurement is published.'
    }
  }
};

export function getProjectDetails(lang, projectId) {
  return details[lang]?.[projectId] || details.en[projectId] || {};
}
