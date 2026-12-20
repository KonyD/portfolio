import type { DeepString } from "./ui";
import type { en } from "./en";

export const tr: DeepString<typeof en> = {
  nav: {
    home: "Ana Sayfa",
    certificates: "Sertifikalar",
    projects: "Projeler",
    allProjects: "Tüm Projeler",
  },
  repo: {
    viewOnGithub: "GitHub'da Görüntüle",
    star: "Yıldız",
    stars: "Yıldız",
    fork: "Çatal",
    forks: "Çatal",
  },
  home: {
    greeting: "Merhaba, ben Asil Poyraz Şahin",
    bio: [
      "İstanbul Kültür Üniversitesi'nde {age} yaşında bir Bilgisayar Mühendisliği öğrencisiyim. Şu anda Full Stack Geliştirme, Oyun Geliştirme ve Derin Öğrenme alanlarında projeler geliştiriyorum.",
      "Kendi oyun projelerimde <strong>Godot Oyun Motoru</strong>'nu tercih ediyorum. Teknik ilgi alanlarım <strong>Go ve Node.js</strong> ile backend API'leri geliştirmekten, donanım emülatörleri yazarak düşük seviyeli sistemleri keşfetmeye ve makine öğrenmesi modelleri eğitmeye kadar uzanıyor.",
    ],
    graph: "Github Contribution Grafiğim",
    techStack: "Kullandığım Teknolojiler",
  },
  certificates: {
    pageTitle: "Sertifikalar",
    heading: "Sertifikalar",
    subtitle:
      "Katıldığım eğitim programları, hackathonlar ve mesleki sertifikalarımdan oluşan bir seçki.",
    items: [
      {
        name: "Otomotiv Yaz Kampı 2026",
        issuer: "Otomotiv Sanayii Derneği",
        date: "Temmuz 2026",
        description:
          "Modern otomotiv teknolojileri, üretim süreçleri ve sektör uygulamalarına odaklanan 4 günlük yoğun mühendislik eğitim programını başarıyla tamamladım.",
        color: "from-blue-400 to-sky-300",
        image:
          "/portfolio/certificates/otomotiv-yaz-kampi-basari-sertifikasi.jpg",
      },
      {
        name: "Keras ile Derin Öğrenme Algoritmaları",
        issuer: "BTK Akademi",
        date: "Ocak 2025",
        description:
          "Yapay Sinir Ağları (YSA), CNN ve LSTM'lerden gelişmiş GAN, Pekiştirmeli Öğrenme ve Transformer mimarilerine kadar derin öğrenme yapılarını kapsayan eğitim. Keras kullanarak uçtan uca model eğitimi, değerlendirme ve gerçek dünya problemlerinin çözümüne odaklanıldı.",
        color: "from-blue-400 to-sky-300",
        image:
          "/portfolio/certificates/keras-ile-derin-ogrenme-algoritmalari.png",
      },
      {
        name: "C Programlama Dili",
        issuer: "BTK Akademi",
        date: "Mayıs 2025",
        description:
          "Hem düşük seviyeli hem de yüksek seviyeli programlamada temel sözdizimini ve pratik uygulamaları kapsayan yoğun eğitim. Sistem düzeyinde geliştirme ve donanım mimarisi için sağlam bir temel sağlar.",
        color: "from-blue-400 to-sky-300",
        image: "/portfolio/certificates/c-programlama-dili.png",
      },
    ],
  },
  subscriptionTracker: {
    repoDescription:
      "Node.js ve Express ile geliştirilmiş abonelik takip backend API'si",
    intro:
      "Node.js ve Express ile geliştirilmiş basit bir abonelik takip servisi. Kullanıcıların aboneliklerini yönetmesine, yenileme tarihlerinden önce hatırlatma e-postaları almasına ve bir abonelik iptal edildiğinde bildirim gönderilmesine olanak tanır.",
    featuresTitle: "Özellikler",
    features: [
      "Kullanıcı aboneliklerini takip etme ve yönetme",
      "Abonelik yenilemeleri öncesinde otomatik e-posta hatırlatmaları",
      "Abonelik oluşturma ve iptal işlemlerinde e-posta bildirimleri",
      "Upstash Workflow ve QStash ile iş akışı otomasyonu",
      "Swagger üzerinden erişilebilir API dokümantasyonu",
    ],
    gettingStarted: "Başlangıç",
    cloneStep: "Aşağıdaki komutu kullanarak depoyu klonlayın:",
    installBefore: "Bağımlılıkları",
    installAfter: " komutuyla yükleyin",
    envStep: "Ortam değişkenlerinizi ayarlayın",
    startBefore: "Sunucuyu",
    startAfter: " komutuyla başlatın",
    devBefore: "Değişikliklerde sunucuyu otomatik yenilemek için",
    devAfter: " komutunu kullanın",
    qstashBefore: "QStash sunucusunu yerelde çalıştırmak için",
    qstashAfter: " komutunu kullanın",
    lastUpdated: "Son güncelleme:",
  },
  chip8: {
    intro:
      "Grafik, giriş ve ses işlemleri için SDL3 kullanan, Go ile yazılmış bir CHIP‑8 emülatörü. Emülatör geliştirmeyi öğrenmek amacıyla oluşturdum. Her türlü geri bildirime açığım.",
    quickStart: "Hızlı Başlangıç",
    prerequisites: "Gereksinimler",
    prereqList: ["Go (1.23.1 sürümü ile test edildi)", "SDL3 çalışma zamanı"],
    sdlBinding: "SDL 3 Go Bağlayıcısı",
    buildRun: "Derleme ve Çalıştırma",
    cloneLabel: "Depoyu klonlayın:",
    runDirectLabel: "Bir ROM'u doğrudan çalıştırın:",
    buildLabel: "Veya ikili dosya derleyip çalıştırın:",
    romsNote:
      "<code>.ch8</code> uzantılı ROM dosyalarını <code>./roms/</code> klasörüne yerleştirin.",
    controls: "Kontroller",
    chip8Keypad: "CHIP‑8 Tuş Takımı",
    mappedKeys: "Atanan Klavye Tuşları",
    shortcutsTitle: "Ek Kısayollar",
    shortcuts: [
      { key: "Esc", desc: "Çıkış" },
      { key: "Space", desc: "Duraklat / Devam Et" },
      { key: "R", desc: "Mevcut ROM'u yeniden yükle" },
      { key: "O", desc: "Sesi azalt" },
      { key: "P", desc: "Sesi artır" },
      { key: "J", desc: "Renk geçiş (lerp) hızını azalt" },
      { key: "K", desc: "Renk geçiş (lerp) hızını artır" },
    ],
    configTitle: "Yapılandırma",
    tableHeaders: ["Parametre", "Tür", "Varsayılan Değer", "Açıklama"],
    configs: [
      {
        param: "name",
        type: "string",
        def: "roms/tests/1-chip8-logo.ch8",
        desc: 'Yüklenecek ROM dosyası. Örnek: <code>name="games/Tank.ch8"</code> komutu <code>roms/games/Tank.ch8</code> dosyasını yükler.',
      },
      {
        param: "scale",
        type: "uint32",
        def: "10",
        desc: "Pencere boyutunu ölçeklendirir. Her bir CHIP-8 pikseli <code>scale × scale</code> boyutunda bir kare olarak çizilir.",
      },
      {
        param: "pixelOutlines",
        type: "bool",
        def: "false",
        desc: "<code>true</code> olarak ayarlanırsa ızgara görünümü için piksellerin etrafına çerçeve çizer.",
      },
      {
        param: "instsPerSecond",
        type: "uint32",
        def: "500",
        desc: "Saniyedeki komut sayısı (saat hızı / Hz) cinsinden emüle edilen CPU hızı. Yüksek değerler daha hızlı emülasyon sağlar.",
      },
      {
        param: "colorLerpRate",
        type: "float32",
        def: "0.7",
        desc: "Renk geçişlerinin hızını (lerp oranı) kontrol eder. Küçük değerler daha yumuşak, büyük değerler daha keskin geçişler sağlar.",
      },
    ],
    romsUsed: "Kullanılan ROM'lar",
    testRomsLabel: "Test ROM'ları:",
    gamesLabel: "Oyunlar:",
    lastUpdated: "Son güncelleme: 02.12.2026",
  },
  actionRpgTemplate: {
    intro:
      "Godot 4.4 ile oluşturulmuş bir aksiyon RPG oyun şablonu. Kendi ARPG projenize hızlıca başlamanıza yardımcı olmak için modüler bir proje yapısı, yeniden kullanılabilir bileşenler ve entegre araçlar sunar.",
    assetsTitle: "Kullanılan varlıklar ve eklentiler",
    assets: [
      {
        label: "pixel-boy tarafından Ninja Adventure Asset Pack",
        href: "https://pixel-boy.itch.io/ninja-adventure-asset-pack",
      },
      {
        label: "nathanhoad tarafından Dialogue Manager",
        href: "https://godotengine.org/asset-library/asset/1207",
      },
      {
        label: "Maran23 tarafından Script-IDE",
        href: "https://godotengine.org/asset-library/asset/2206",
      },
    ],
    lastUpdated: "Son güncelleme: 25.11.2026",
  },
  skribbleClone: {
    intro:
      "Backend tarafında Go, frontend tarafında React ile geliştirilmiş Skribbl benzeri bir çizim ve tahmin oyunu.",
    techStackTitle: "Teknoloji Yığını",
    frontendTitle: "Frontend",
    frontendItems: [
      "<strong>Çekirdek:</strong> React, TypeScript, React Router DOM",
      "<strong>Durum Yönetimi:</strong> Zustand",
      "<strong>Stil ve Arayüz:</strong> Tailwind CSS, DaisyUI bileşenleri ve React Icons",
    ],
    backendTitle: "Backend",
    backendItems: [
      "<strong>Çekirdek:</strong> Go",
      "<strong>WebSocket:</strong> <code>gorilla/websocket</code>",
      "<strong>Eşzamanlılık:</strong> Veri paketlerini yayınlamak için Goroutine ve Channel yapıları, eşzamanlı istemci bağlantılarında güvenli oyun durumu yönetimi için <code>sync.Mutex</code>.",
    ],
    gettingStartedTitle: "Başlangıç",
    prerequisitesTitle: "Gereksinimler",
    prerequisites: [
      "Node.js ve npm/yarn kurulu olmalıdır.",
      "Go kurulu olmalıdır (1.18+ önerilir).",
    ],
    backendStepTitle: "1. Go Backend Sunucusunu Başlatın",
    backendNavStep: "<code>backend</code> dizinine gidin.",
    backendInstallStep: "WebSocket bağımlılığını yükleyin:",
    backendRunStep: "Sunucuyu çalıştırın:",
    backendListeningNote:
      "Sunucu <code>8080</code> portu üzerinden dinlemeye başlayacaktır.",
    frontendStepTitle: "2. React Frontend Uygulamasını Başlatın",
    frontendNavStep: "<code>frontend</code> dizinine gidin.",
    frontendInstallStep: "Bağımlılıkları yükleyin:",
    frontendDevStep: "Geliştirme sunucusunu başlatın:",
  },
  reactTodoApp: {
    imageAlt: "React Todo App ekran görüntüsü",
    intro:
      "React ile geliştirilmiş basit bir Yapılacaklar Listesi uygulaması. Kullanıcılar sezgisel kontrollerle görev ekleyebilir, silebilir ve yeniden sıralayabilir. Günlük görevleri yönetmek ve düzenli kalmayı kolaylaştırmak için sade bir arayüz sunar.",
    featuresTitle: "Özellikler",
    features: [
      "<b>Görev Ekleme:</b> Kullanıcılar yeni bir görev yazıp listeye ekleyebilir.",
      "<b>Görev Silme:</b> Kullanıcılar listedeki herhangi bir görevi kaldırabilir.",
      "<b>Görev Taşıma:</b> Kullanıcılar görevleri listede yukarı veya aşağı taşıyarak yeniden sıralayabilir.",
      "<b>Duyarlı (Responsive) Tasarım:</b> Uygulama kullanıcı dostu ve farklı ekran boyutlarına uyumlu olacak şekilde tasarlanmıştır.",
      "<b>Görevleri Kaydetme:</b> Görevler yerel depolamaya (local storage) otomatik olarak kaydedilir ve sayfa yenilendikten sonra bile korunur.",
    ],
    gettingStartedTitle: "Başlangıç",
    installationTitle: "Kurulum",
    cloneStep: "Depoyu klonlayın:",
    navStep: "Proje dizinine gidin:",
    installStep: "Bağımlılıkları yükleyin:",
    devStep: "Geliştirme sunucusunu çalıştırın:",
    usageTitle: "Kullanım",
    usageItems: [
      'Giriş alanına bir görev yazın ve listeye eklemek için "Add" (Ekle) düğmesine tıklayın.',
      'Listeden kaldırmak için herhangi bir görevin yanındaki "Delete" (Sil) düğmesine tıklayın.',
      'Görevleri yeniden sıralamak için "Move Up" (Yukarı Taşı) ve "Move Down" (Aşağı Taşı) düğmelerini kullanın.',
    ],
    lastUpdated: "Son güncelleme: 03.12.2026",
  },
};
