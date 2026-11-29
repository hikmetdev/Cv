const details = {
  tr: {
    siha: {
      objective: 'TEKNOFEST Savaşan İHA yarışma senaryosunda hakemlerce dinamik olarak etkinleştirilen Hava Savunma Sistemleri (HSS) sanal kısıtlı bölgelerini gerçek zamanlı algılayıp otonom uçuş rotasını güvenli biçimde yeniden planlamak.',
      problem: 'Rakip İHA takibi ve görev uçuşu sırasında aniden aktif olan sanal HSS silindirlerine girmek puan cezası ve görev başarısızlığına yol açar. Sabit rota noktaları dinamik tehditlere karşı yetersiz kaldığı için uçuş kontrolcüsüyle uyumlu anlık kaçınma gerekir.',
      architecture: 'ROS2 görev/kaçınma düğümleri ↔ MAVROS / MAVLink köprüsü ↔ ArduPilot SITL otopilotu ↔ Gazebo 3B fizik ve uçuş simülasyonu.',
      algorithms: 'HSS merkez koordinatı ve yarıçapına göre anlık mesafe ve yaklaşma açısı hesaplanır; güvenlik tamponu (buffer) ihlal edildiğinde teğetsel sapma vektörü ve ara rota noktası (waypoint) üretilerek görev planlayıcıya öncelikli enjekte edilir.',
      process: 'Gereksinim ve yarışma kurallarının modellenmesiyle başlandı; Python/ROS2 kaçınma düğümleri geliştirildi, ardından ArduPilot SITL ve Gazebo ortamlarında farklı HSS aktivasyon zamanlamalarıyla senaryo testleri yürütüldü.',
      validation: 'Python ve ROS2 modülleri ArduPilot SITL ve Gazebo simülasyonlarında doğrulandı. Sayfadaki telemetri simülatörü bu karar akışını etkileşimli demo olarak gösterir; ham uçuş log dosyaları ve yarışma video kayıtları kamuya açık değildir.',
      contribution: 'Takım Projesi (SÜİAT-SİHA) — Kişisel Katkı: Hava Savunma Sistemleri (HSS) kaçınma algoritmasının tasarımı, dinamik rota güncelleme modülü, ROS2–ArduPilot SITL görev entegrasyonu ve Gazebo test senaryoları doğrudan tarafımdan geliştirilmiştir.',
      mediaNote: 'Kapak görseli konsept illüstrasyonudur; teknik mimari şeması ve canlı SITL Telemetri Simülatörü üzerinden HSS kaçınma davranışı incelenebilir.',
      hasSimulatorLink: true,
      simulatorMode: 'siha'
    },
    ika: {
      objective: 'İnsansız Kara Aracı (İKA) platformunda LiDAR, kamera ve odometri sensör verilerini ROS2 üzerinden işleyerek otonom seyrüsefer, engel algılama ve sürüş kontrolünü sağlamak.',
      problem: 'Arazi ve parkur ortamındaki statik/dinamik engellerin tek bir sensörle güvenilir biçimde tespit edilmesi zordur; sensör akışlarının gecikmesiz birleştirilip yönelim ve hız komutlarına dönüştürülmesi gerekir.',
      architecture: '360° LiDAR + Kamera + Odometri → ROS2 Algılama & Füzyon Düğümleri → Yerel Maliyet Haritası (Costmap) & Engel Kaçınma → /cmd_vel Sürüş Kontrolü (Gazebo / Araç Donanımı).',
      algorithms: 'ROS2 pub/sub mimarisinde LiDAR nokta bulutu taramaları ile bilgisayarlı görü tespit çıktıları birleştirilir; engel şişirme bölgesi (inflation radius) ve güvenli geçiş koridoru hesaplanarak direksiyon açısı ile doğrusal hız üretilir.',
      process: 'Gazebo ortamında İKA sensör ve araç modeli üzerinde ROS2 düğümleri kurgulandı; önce simülasyonda engel parkurları test edildi, ardından algılama çıktıları araç kontrol yazılımına bağlandı.',
      validation: 'ROS2 ve Gazebo üzerinde sensör akışı ve engel kaçınma davranışları simüle edilip test edildi; sayfadaki İKA simülatör modunda 360° LiDAR ışın dökümü demo olarak izlenebilir. Gerçek saha logları kamuya açık paylaşılmamıştır.',
      contribution: 'Takım Projesi (İKA) — Kişisel Katkı: Araç sensörlerinden gelen telemetriyi işleyen ROS2 düğümleri, görüntü işleme tabanlı algılama modülü ve bu çıktıların otonom sürüş kontrol yazılımına entegrasyonu tarafımdan geliştirilmiştir.',
      mediaNote: 'SİHA projesinden tamamen bağımsız İKA konsept kapak görseli, ROS2 sistem şeması ve etkileşimli İKA LiDAR simülatörü sunulmaktadır.',
      hasSimulatorLink: true,
      simulatorMode: 'ika'
    },
    'smart-security': {
      objective: 'Birden fazla kamera akışını tek masaüstü arayüzde izleyip RT-DETR/YOLO nesne tespiti, ByteTrack takip, davranış analizi ve MQTT olay yönetimini gerçek zamanlı yürütmek.',
      problem: 'Geleneksel çoklu kamera sistemleri yalnızca pasif görüntü kaydeder; operatörün aynı anda çok sayıda akışta ihlal, şüpheli davranış veya kimlik takibini kesintisiz yapması insan hatasına açıktır.',
      architecture: 'Çoklu RTSP/Kamera Akışı → OpenCV Ön İşleme → RT-DETR / YOLO Nesne Tespiti → ByteTrack Takip (Track ID) → Davranış Analizi Motoru → MQTT Broker → Masaüstü İzleme UI & Olay Kaydı.',
      algorithms: 'Kareler RT-DETR / YOLO detektöründen geçirildikten sonra ByteTrack ile düşük skorlu kutular dahil Kalman filtresi tabanlı kimlik sürekliliği korunur; ROI (ilgi alanı) ihlali ve bekleme/hareket örüntüleri davranış kurallarıyla değerlendirilip MQTT topic’lerine JSON olayı olarak basılır.',
      process: 'Çoklu kamera okuma hattı ve tespit/takip çekirdeği oluşturuldu; davranış analizi katmanı ile MQTT olay yayınlayıcısı eklendi ve operatör izleme ekranı masaüstü uygulaması olarak bütünleştirildi.',
      validation: 'Mimari bileşenler çoklu akış senaryolarında doğrulandı. Gerçek masaüstü uygulamasından alınan canlı ekran görüntüleri eklendiğinde bu bölümde görüntülenecektir; şu an sunulan kapak görseli konsept arayüzü temsil eder.',
      contribution: 'Tam Sistem Tasarımı & Geliştirme — Çoklu kamera izleme arayüzü, RT-DETR/YOLO ve ByteTrack entegrasyon hattı, davranış analizi akışı ve MQTT olay iletişimi tarafımdan tasarlanıp geliştirilmiştir.',
      mediaNote: 'Kapak görseli çoklu kamera izleme arayüzü konseptidir; aşağıdaki mimari şeması RT-DETR/YOLO → ByteTrack → Davranış Analizi → MQTT akışını gösterir.'
    },
    'digital-twin': {
      objective: 'Uçuş simülasyonu, gerçek zamanlı uçuş kontrol telemetrisi ve LLM tabanlı operatör karar desteğini tek bir Dijital İkiz Yer Kontrol İstasyonu (YKİ) platformunda birleştirmek.',
      problem: 'Operatörler uçuş sırasında hem telemetri verilerini hem simülasyon senaryolarını hem de acil durum prosedürlerini ayrı araçlardan takip etmek zorunda kalır; bu durum kritik anlarda bilişsel yükü artırır.',
      architecture: 'Uçuş Kontrol / Simülasyon (ArduPilot) ↔ Dijital İkiz Durum Senkronizasyonu ↔ LLM Karar Destek Ajanı ↔ PyQt Yer Kontrol İstasyonu Arayüzü.',
      algorithms: 'Telemetri ve görev durumu dijital ikiz veri modeline anlık işlenir; anomali veya operatör sorgusu oluştuğunda durum bağlamı LLM bileşenine aktarılarak yapılandırılmış görev/kontrol listesi önerileri üretilir.',
      process: 'Python ile YKİ çekirdeği ve telemetri dinleyicisi kuruldu; dijital ikiz durum eşleşmesi sağlandıktan sonra LLM karar destek modülü arayüze entegre edildi.',
      validation: 'Simülasyon bağlantısı ve YKİ arayüz akışı geliştirme ortamında test edildi. Yayımlanan görsel ve şema sistem mimarisini açıklar; ham performans ölçümü veya dışa açık depo paylaşılmamıştır.',
      contribution: 'Kişisel Katkı: Python YKİ uygulamasına LLM tabanlı yapay zekâ bileşenlerinin entegrasyonu, simülasyon–uçuş kontrolü–AI katmanları arasındaki dijital ikiz senkronizasyon mimarisinin kurulması.',
      mediaNote: 'Kapak görseli dijital ikiz YKİ konsept illüstrasyonudur; mimari diyagramı uçuş verisi, simülasyon, LLM ve arayüz katmanlarını gösterir.'
    },
    unimaliyet: {
      objective: 'Türkiye’deki farklı üniversite ve şehirlerdeki öğrencilerin aylık barınma, ulaşım ve temel yaşam maliyetlerini karşılaştırmalı olarak analiz edebilmesini sağlamak.',
      problem: 'Üniversite tercihi veya şehir değişimi aşamasında öğrenciler güncel yurt, kira ve yaşam giderlerini tek bir yerde tutarlı bir metodolojiyle kıyaslayabilecekleri şeffaf bir araca ihtiyaç duyar.',
      architecture: 'Açık Veri Kaynakları & Gider Sepeti Tanımları → Maliyet Hesaplama Servisi (REST API) → Şehir / Üniversite Karşılaştırma & Bütçe Arayüzü (React).',
      algorithms: 'Barınma türü (KYK yurdu, özel yurt, paylaşımlı kiralık daire), şehir içi ulaşım tarifeleri ve temel yaşam kalemleri ağırlıklı aylık sepet formülüyle normalize edilerek şehirler arası indeks ve toplam aylık maliyet aralığı hesaplanır.',
      process: 'Veri kalemleri ve hesaplama formülleri tanımlandı; ardından şehir/üniversite karşılaştırma ekranları, barınma seçenek filtreleri ve maliyet kırılım grafikleri geliştirildi.',
      validation: 'Hesaplama mantığı ve karşılaştırma ekranları senaryo verileriyle test edildi; veri kaynakları ve gider varsayımları kullanıcıya açık şekilde sunulacak yapıda kurgulandı.',
      contribution: 'Proje Tasarımı & Geliştirme — Problem tanımı, yaşam maliyeti hesaplama yönteminin kurgulanması, barınma/şehir karşılaştırma ekranları ve veri akışı tarafımdan geliştirilmiştir.',
      mediaNote: 'Kapak görseli ÜniMaliyet analiz arayüzü konseptidir; mimari şeması veri kaynakları, maliyet hesaplama motoru ve karşılaştırma katmanını özetler.'
    },
    'ai-copilot': {
      objective: 'Görsel algılama çıktıları (YOLO/VLM), araç telemetrisi ve bilgi tabanı belgelerini RAG, ReAct ve MCP tabanlı tek bir operatör karar destek akışında birleştirmek.',
      problem: 'İHA operatörlerinin aynı anda hem görsel kamera akışını hem sayısal telemetriyi hem de dokümantasyon/prosedürleri manuel yorumlaması karar süresini uzatır.',
      architecture: 'Telemetri + YOLO/VLM Çıktıları → ChromaDB RAG Bağlam Arama → ReAct Akıl Yürütme & MCP Araç Çağrıları → PyQt Operatör Arayüzü.',
      algorithms: 'VLM sahne yorumu ve YOLO tespitleri yapılandırılmış bağlama dönüştürülür; ChromaDB’den ilgili doküman parçaları çekilir ve ReAct döngüsü MCP üzerinden gerekli araçları çağırarak yanıt üretir.',
      process: 'İnnova Bilişim Çözümleri Ar-Ge stajında modüler olarak geliştirildi; vektör arama, MCP araç arayüzleri ve PyQt masaüstü ekranı aşamalı olarak entegre edildi.',
      validation: 'Staj Ar-Ge ortamında bileşen entegrasyonları doğrulandı; kurum içi proje olduğu için canlı ekran görüntüsü veya kaynak kodu paylaşılmamaktadır.',
      contribution: 'İnnova Stajı Katkısı: RAG/ChromaDB bağlam boru hattı, ReAct ve tool calling akışı, MCP araç entegrasyonu ve YOLO/VLM/telemetri verilerini birleştiren PyQt arayüz geliştirme çalışmaları.',
      mediaNote: 'Kurum içi Ar-Ge çalışması olduğundan şematik sistem diyagramı gösterilmektedir.'
    },
    'call-center': {
      objective: 'Çağrı merkezi operasyonlarını rol tabanlı yetkilendirme, çağrı kuyruk yönetimi ve ilişkisel veritabanı katmanıyla kurumsal ölçekte desteklemek.',
      problem: 'Çağrı kayıtlarının dağınık tutulması ve kuyruk durumlarının izlenememesi müşteri yanıt sürelerini ve denetlenebilirliği olumsuz etkiler.',
      architecture: 'İstemci Arayüzü → .NET Katmanlı İş Mantığı & RESTful API → İlişkisel SQL Veritabanı.',
      algorithms: 'Durum makinesi tabanlı çağrı kuyruk yönlendirmesi, rol bazlı erişim kontrolü (RBAC) ve indekslenmiş ilişkisel SQL sorgularıyla kayıt bütünlüğü sağlanır.',
      process: 'SQL şema tasarımı ve tablo ilişkileriyle başlandı; backend REST API uç noktaları ve frontend yönetim ekranları uçtan uca geliştirildi.',
      validation: 'API uç noktaları ve CRUD veritabanı akışları geliştirme sürecinde test edildi.',
      contribution: 'Full-stack Katkı: Hem frontend hem backend katmanında REST API servislerinin geliştirilmesi, kimlik doğrulama, kuyruk yönetimi ve SQL veritabanı şema tasarımı.',
      mediaNote: 'Sistem mimarisi şeması istemci, .NET REST servisleri ve SQL katmanlarını gösterir.'
    },
    accounting: {
      objective: 'Küçük ve orta ölçekli işletmelerin kasa, stok, cari hesap ve fatura süreçlerini masaüstü yazılımıyla dijitalleştirip raporlamak.',
      problem: 'Manuel defter ve tablo takibi hata riskini artırır ve anlık kasa/stok durumunun görülmesini zorlaştırır.',
      architecture: 'Masaüstü Kullanıcı Arayüzü → C# İş Kuralları & Raporlama → SQL Veri Saklama Katmanı.',
      algorithms: 'Cari borç/alacak bakiye hesaplamaları, stok giriş-çıkış hareket doğrulaması ve dönemsel özet fatura raporlama mantığı uygulanır.',
      process: 'C# ve SQL ile çekirdek uygulama geliştirildi; gerçek işletmelere kurulum yapılarak müşteri geri bildirimleri doğrultusunda arayüz ve iş akışları iyileştirildi.',
      validation: 'Gerçek işletme ortamlarında aktif kullanım ve saha geri bildirimleriyle doğrulandı.',
      contribution: 'Tam Sahiplik: Yazılım geliştirme, SQL veritabanı tasarımı, işletmelere uyarlama, pazarlama ve satış süreçlerinin tamamı tarafımdan yürütüldü.',
      mediaNote: 'Şematik mimari diyagramı masaüstü uygulama ve SQL veri katmanını göstermektedir.'
    }
  },

  en: {
    siha: {
      objective: 'Detect referee-activated virtual Air Defense System (HSS) restricted zones in real time during TEKNOFEST Combat UAV missions and dynamically replan safe autonomous flight paths.',
      problem: 'Entering dynamically activated virtual HSS cylinders during target pursuit or mission flight causes mission penalties. Static waypoints cannot react to live threats, requiring real-time avoidance synchronized with the flight controller.',
      architecture: 'ROS2 Mission & Avoidance Nodes ↔ MAVROS / MAVLink Bridge ↔ ArduPilot SITL Autopilot ↔ Gazebo 3D Physics & Flight Simulation.',
      algorithms: 'Computes real-time Euclidean distance and approach bearing relative to active HSS centers and radii; when the safety margin is breached, generates tangential avoidance vectors and intermediate waypoints injected into the mission planner.',
      process: 'Modeled competition rules first, implemented Python/ROS2 avoidance nodes, and ran iterative scenario tests in ArduPilot SITL and Gazebo across randomized HSS activation timings.',
      validation: 'Python and ROS2 modules were validated in ArduPilot SITL and Gazebo simulations. The interactive telemetry simulator on this page demonstrates this avoidance flow; raw flight logs and competition video captures are not publicly hosted.',
      contribution: 'Team Project (SÜİAT-SİHA) — Personal Contribution: Designed the HSS avoidance algorithm, implemented dynamic route replanning, integrated ROS2 nodes with ArduPilot SITL, and ran Gazebo validation scenarios.',
      mediaNote: 'The cover image is a labeled concept visual; inspect the architecture schematic and launch the interactive SITL Telemetry Simulator to observe the HSS avoidance behavior.',
      hasSimulatorLink: true,
      simulatorMode: 'siha'
    },
    ika: {
      objective: 'Process LiDAR, camera, and odometry streams in ROS2 to execute environmental perception, obstacle detection, and autonomous driving control on an Unmanned Ground Vehicle (UGV / İKA).',
      problem: 'Relying on a single sensor in cluttered terrain leads to blind spots; sensor streams must be fused with low latency into reliable obstacle costmaps and steering/velocity commands.',
      architecture: '360° LiDAR + Camera + Odometry → ROS2 Perception & Fusion Nodes → Local Costmap & Obstacle Avoidance → /cmd_vel Drive Control (Gazebo / Vehicle Hardware).',
      algorithms: 'ROS2 pub/sub nodes combine LiDAR point-cloud scans with vision detections, apply obstacle inflation boundaries, and compute collision-free steering angles and linear velocities.',
      process: 'Configured the UGV sensor/vehicle model in Gazebo, built modular ROS2 perception and navigation nodes, and validated obstacle course traversal in simulation before hardware integration.',
      validation: 'Sensor ingestion and obstacle avoidance were tested in ROS2 and Gazebo; the interactive UGV simulator mode on this page provides a live 360° LiDAR ray-cast demo. Physical field logs are not publicly published.',
      contribution: 'Team Project (UGV / İKA) — Personal Contribution: Built the ROS2 sensor telemetry processing nodes, vision-based obstacle perception module, and integration into the autonomous drive controller.',
      mediaNote: 'Features a dedicated UGV concept cover visual (distinct from UAV), ROS2 architecture schematic, and interactive 360° LiDAR simulation mode.',
      hasSimulatorLink: true,
      simulatorMode: 'ika'
    },
    'smart-security': {
      objective: 'Monitor multiple live camera streams in a unified desktop interface while running RT-DETR/YOLO object detection, ByteTrack tracking, human behavior analysis, and MQTT event orchestration.',
      problem: 'Conventional multi-camera CCTV relies on passive recording, making simultaneous tracking, zone-intrusion detection, and rapid event alerting prone to operator fatigue.',
      architecture: 'Multi-RTSP Camera Streams → OpenCV Preprocessing → RT-DETR / YOLO Detection → ByteTrack MOT → Behavior Analysis Engine → MQTT Broker → Desktop Monitoring UI & Event Store.',
      algorithms: 'Frames pass through RT-DETR/YOLO detectors into ByteTrack to preserve persistent track IDs across occlusions via Kalman filtering; spatial ROI rules and motion/dwell patterns trigger structured JSON alerts over MQTT topics.',
      process: 'Engineered the multi-stream ingestion and detection/tracking pipeline first, then layered the behavior analysis module, MQTT event broker messaging, and desktop monitoring UI.',
      validation: 'Pipeline stages were verified across multi-stream test feeds. Captured desktop application screenshots can be added to this media slot; the current cover artwork represents a concept UI visualization.',
      contribution: 'End-to-End Architecture & Development — Designed and built the multi-camera monitoring interface, RT-DETR/YOLO + ByteTrack pipeline, behavior analysis logic, and MQTT event messaging.',
      mediaNote: 'Cover artwork is a concept interface illustration; the schematic diagram below maps the RT-DETR/YOLO → ByteTrack → Behavior Analysis → MQTT data flow.'
    },
    'digital-twin': {
      objective: 'Unify flight simulation, live autopilot telemetry, and LLM-driven operator decision support within a single Digital Twin Ground Control Station (GCS).',
      problem: 'Operators face high cognitive load switching between separate telemetry panels, simulation environments, and emergency checklists during time-critical UAV missions.',
      architecture: 'Flight Control / Simulation (ArduPilot) ↔ Digital Twin State Sync ↔ LLM Decision-Support Agent ↔ PyQt Ground Control Station UI.',
      algorithms: 'Streams telemetry and mission parameters into a synchronized digital twin state model; during anomalies or operator queries, feeds structured state context to the LLM component to surface actionable recommendations.',
      process: 'Developed the Python GCS core and telemetry listener, established bidirectional digital twin synchronization, and embedded the LLM copilot decision-support panel.',
      validation: 'Simulation sync and GCS interface flows were verified in local development tests. Visuals explain system architecture rather than claiming field flight benchmarks.',
      contribution: 'Personal Contribution: Integrated LLM-based AI decision components into the Python GCS and architected the synchronization layer uniting simulation, flight software, and AI components.',
      mediaNote: 'Cover artwork is a labeled concept visual; the system diagram details the telemetry, simulation, LLM, and UI flow.'
    },
    unimaliyet: {
      objective: 'Enable prospective and current university students to transparently compare housing, transit, and monthly living expenses across Turkish cities and universities.',
      problem: 'Students choosing universities or relocating lack a consistent methodology to compare dormitories, rent, transit, and daily expenses side by side.',
      architecture: 'Structured Cost Sources & Expense Baskets → Cost Calculation Service (REST API) → City / University Comparison & Budget Views (React).',
      algorithms: 'Normalizes housing options (state dorm, private dorm, shared rental), local transit fares, and essential living baskets using a weighted monthly cost formula to produce comparable city-level budget ranges.',
      process: 'Defined expense categories and transparent calculation rules, then built city/university comparison screens, housing breakdowns, and interactive cost summaries.',
      validation: 'Calculation models and comparison UIs were tested against structured sample datasets with transparent methodology notes.',
      contribution: 'Project Design & Development — Defined the cost modeling methodology, structured data sources, housing/living-cost analysis, and comparison screens.',
      mediaNote: 'Cover artwork is a concept dashboard visual; the architecture map summarizes data sources, calculation engine, and UI layers.'
    },
    'ai-copilot': {
      objective: 'Unify visual perception (YOLO/VLM), vehicle telemetry, and knowledge-base retrieval in a RAG, ReAct, and MCP operator decision-support pipeline.',
      problem: 'Interpreting camera feeds, raw telemetry, and operational manuals simultaneously creates bottlenecks for UAV operators.',
      architecture: 'Telemetry + YOLO/VLM Outputs → ChromaDB RAG Retrieval → ReAct Reasoning & MCP Tool Calls → PyQt Operator UI.',
      algorithms: 'Converts VLM scene descriptions and YOLO detections into structured prompt context, retrieves relevant procedures via ChromaDB embeddings, and executes ReAct tool calls over MCP.',
      process: 'Developed modularly during the İnnova R&D internship, incrementally integrating vector search, MCP tool endpoints, and the PyQt desktop interface.',
      validation: 'Verified internally during R&D internship milestones; internal enterprise assets and source code are not publicly disclosed.',
      contribution: 'Innova Internship Contribution: Built RAG/ChromaDB retrieval pipelines, ReAct & tool calling flows, MCP integrations, and PyQt UI components combining YOLO/VLM and telemetry.',
      mediaNote: 'Presented via schematic architecture diagram due to internal R&D confidentiality.'
    },
    'call-center': {
      objective: 'Support enterprise call center workflows with role-based access control, call queue orchestration, and relational SQL persistence.',
      problem: 'Fragmented call records and manual queue handling reduce response consistency and auditability.',
      architecture: 'Client UI → .NET Layered Business Logic & RESTful API → Relational SQL Database.',
      algorithms: 'Implements state-based call queue routing, role-based authorization, and indexed relational SQL queries for audit integrity.',
      process: 'Designed the SQL schema and table relationships first, followed by REST API endpoints and frontend management screens.',
      validation: 'API endpoints and CRUD database flows were tested during development.',
      contribution: 'Full-stack Contribution: Implemented frontend and backend components, REST API services, authentication, queue logic, and SQL schema design.',
      mediaNote: 'System schematic illustrates client, .NET REST API, and SQL data layers.'
    },
    accounting: {
      objective: 'Digitize cashflow, inventory, ledger accounts, and invoicing workflows for small and medium businesses in a desktop application.',
      problem: 'Manual spreadsheets and paper ledgers introduce accounting errors and hide real-time inventory and cash positions.',
      architecture: 'Desktop GUI → C# Business Rules & Reporting → SQL Persistence Layer.',
      algorithms: 'Maintains double-sided customer ledger balances, inventory movement validation, and automated period-end financial summaries.',
      process: 'Built the core application in C# and SQL, then deployed it to real businesses and refined workflows from customer feedback.',
      validation: 'Validated through real-world business deployments and active customer usage.',
      contribution: 'Full Ownership: Handled software engineering, SQL schema design, client workflow adaptation, marketing, and commercial rollout.',
      mediaNote: 'Schematic diagram illustrates the desktop application and SQL persistence architecture.'
    }
  }
};

export function getProjectDetails(lang, projectId) {
  return details[lang]?.[projectId] || details.en[projectId] || {};
}
