// Sitedeki bütün metinler burada. Bir şeyi güncellerken iki dili de değiştir.
export const links = {
  email: 'savcioglumuzaffer@gmail.com',
  github: 'https://github.com/muzaffersavci',
  linkedin: 'https://www.linkedin.com/in/muzaffersvc/',
  moodify: 'https://huggingface.co/spaces/muzaffersavci/Moodify',
  yanitliyor: 'https://www.yanitliyor.com.tr',
  cv: '/cv.pdf',
}

// s: kelimenin tek başına duygusu. arc: anlamı değiştiren kelime -> etkilenen kelime.
export const sentences = [
  { words: [['Fena', 'neg'], ['değil', 'neg']], arcs: [[1, 0]], alone: 'neg', context: 'pos', en: 'Not bad' },
  { words: [['Pek', ''], ['iyi', 'pos'], ['değil', 'neg']], arcs: [[2, 1], [0, 1]], alone: 'neu', context: 'neg', en: 'Not very good' },
  { words: [['Hiç', 'neg'], ['sorun', 'neg'], ['yaşamadım', '']], arcs: [[2, 1], [0, 2]], alone: 'neg', context: 'pos', en: 'I had no problems at all' },
]

const tr = {
  nav: [['projeler', 'Projeler'], ['deneyim', 'Deneyim'], ['yetenekler', 'Yetenekler'], ['geziler', 'Geziler'], ['hakkimda', 'Hakkımda'], ['iletisim', 'İletişim']],
  menu: 'Menü', skip: 'İçeriğe geç', theme: 'Temayı değiştir', langLabel: 'Switch to English',
  hero: {
    role: 'Yapay zeka, NLP ve LLM uygulamaları',
    text: 'Bilgisayar Mühendisliği son sınıf öğrencisiyim. Python, doğal dil işleme ve büyük dil modelleriyle fikirleri çalışan ürünlere dönüştürüyorum.',
    cv: 'CV’yi indir', contact: 'İletişime geç',
  },
  figure: {
    title: 'Makine bir cümleyi nasıl anlar?',
    pick: 'Örnek cümle seç', alone: 'Kelime kelime bakınca', context: 'Bağlamla bakınca',
    pos: 'Olumlu', neg: 'Olumsuz', neu: 'Kararsız',
    note: 'Fikri anlatan temsili bir çizim. Gerçek model Moodify’da çalışıyor.', link: 'Moodify’ı dene',
  },
  yan: {
    title: 'Yanıtlıyor', sub: 'Yapay zeka destekli yorum yanıtlama platformu',
    points: [
      'Google Maps’teki işletme yorumlarını otomatik toplar, duygu analiziyle olumlu, olumsuz ve nötr olarak sınıflandırır.',
      'Her yoruma, duygusal tonuna ve işletmenin üslubuna uygun kişiselleştirilmiş bir yanıt üretir.',
      'Kişisel projem. Geliştirdim, yayına aldım, herkesin erişimine açık.',
    ],
    tags: 'NLP, duygu analizi, LLM, Google Maps, otomasyon', visit: 'Siteyi aç', alt: 'Yanıtlıyor ana sayfasının ekran görüntüsü',
  },
  exp: {
    title: 'Hayat Holding’de kurumsal yapay zeka', role: 'IT Supply Chain Planning Systems Stajyeri', date: 'Temmuz 2026 – Kasım 2026', place: 'Hayat Holding, İstanbul',
    jobs: [
      { h: 'Kurumsal chatbot', p: ['Şirket içi LLM tabanlı chatbot’un kurumsal veri kaynaklarıyla entegrasyonunda görev aldım; verilerin hazırlanmasına ve sisteme aktarılmasına katkı sağladım.', 'Kullanıcı sorgularının niyetini doğru yorumlamak için semantik analiz üzerinde çalıştım, yanıtların doğruluğunu prompt engineering ile iyileştirdim.'], flow: ['Kullanıcı sorusu', 'Semantik analiz', 'Kurumsal veri', 'LLM yanıtı'] },
      { h: 'Onay akışlı dashboard', p: ['Talep, onay ve takip adımlarının çok aşamalı yürüdüğü bir dashboard projesinde gereksinim analizi, geliştirme ve test süreçlerine katkı sağladım.'], flow: ['Talep', 'Onay', 'Takip'] },
      { h: 'Tedarik zinciri planlama', p: ['Planlama ekibiyle veri analizi, raporlama ve proje takibi yaptım; proje yönetimi ve iş geliştirme deneyimi kazandım.'] },
    ],
  },
  proj: {
    title: 'Projeler', lead: 'Aşağıdakilerin bir kısmı sayfanın içinde çalışıyor. Bunlar proje konularının bu site için yazılmış küçük örnekleri.',
    foot: { h: 'Futbol sahası yol analizi', tag: 'Algoritma Analizi', p: 'Top rakiplerden kaçarak kaleye ulaşıyor. A*, Dijkstra, BFS ve Gradyan İnişi’ni yol ve süre açısından karşılaştırdım.', hint: 'Rakip eklemek ya da kaldırmak için sahaya dokun.', shuffle: 'Rakipleri karıştır', seen: 'taranan kare', cost: 'yol maliyeti', stuck: 'Takıldı, kaleye ulaşamadı', none: 'Kaleye yol yok', field: 'Futbol sahası ızgarası', gd: 'Gradyan İnişi' },
    alaz: { h: 'ALAZ yangın müdahale sistemi', tag: 'Tech Istanbul birincilik ödülü', p: 'Orman yangınlarına yapay zeka destekli drone filosuyla erken müdahale eden sistemi ekip olarak tasarladık. Tech Istanbul İnovasyon Kampı’nda birinci olduk.' },
    mood: { h: 'Moodify', tag: 'Python, BERT, PyTorch, Gradio', p: 'Türkçe metnin duygusunu BERT ile çözüp ruh haline uygun müzik öneriyor. “Fena değil” gibi ifadeleri bağlamıyla yorumluyor.', moods: ['Sakin', 'Neşeli', 'Hüzünlü'], link: 'Uygulamayı aç' },
    os: { h: 'İşletim sistemleri algoritma analizi', tag: 'C++', p: 'SJF ve Round Robin zamanlamasını bekleme ve tamamlanma süreleriyle karşılaştıran bir analiz aracı.', wait: 'ort. bekleme', turn: 'ort. tamamlanma', again: 'Yeni süreçler üret', quantum: 'Round Robin zaman dilimi 2 birim' },
    clock: { h: 'Dijital sistem saati', tag: 'Assembly', p: 'Tarih, saat, dakika ve saniyeyi gerçek zamanlı gösteren, Assembly ile yazılmış bir saat.' },
    db: { h: 'RumeliCare klinik veritabanı', tag: 'MySQL, ER tasarımı', p: 'Klinik yönetimi için ER diyagramları, ilişkisel tablolar ve kapsamlı SQL sorguları.', t: ['Hasta', 'Randevu', 'Doktor', 'Reçete'], note: 'Temsili şema' },
    web: { h: 'Web sitesi altyapısı', tag: 'React, HTML, CSS, SQL', p: 'Okul projesi: sayfa yapısı, veritabanı bağlantısı ve temel işlevleriyle uçtan uca bir web sitesi.', t: ['Sayfalar', 'İşlevler', 'Veritabanı'] },
  },
  skills: {
    title: 'Yetenekler', langs: 'Programlama dilleri', levels: ['Temel', 'Orta', 'İleri'],
    prog: [['Python', 3], ['C++', 2], ['C', 2], ['SQL', 2], ['Java', 1], ['Assembly', 1]],
    groups: [
      ['Yapay zeka ve NLP', 'Makine öğrenmesi, derin öğrenme, LLM, prompt engineering, chatbot geliştirme, NLP, duygu analizi, semantik analiz, BERT, Transformers, PyTorch, TensorFlow'],
      ['Veri ve veritabanı', 'SQL, MySQL, MySQL Workbench, veri analizi, veri entegrasyonu, veritabanı tasarımı (ER), dashboard geliştirme'],
      ['Web ve araçlar', 'React, HTML, CSS, Gradio, Git, GitHub'],
      ['Algoritmalar ve sistemler', 'A*, Dijkstra, BFS, gradyan inişi, süreç zamanlama (SJF, Round Robin), mikroişlemciler'],
      ['Yetkinlikler', 'Proje yönetimi, iş geliştirme, problem çözme, takım çalışması'],
      ['Diller', 'Türkçe (ana dil), İngilizce (orta-üstü, B2)'],
    ],
    edu: 'Eğitim',
    schools: [
      ['İstanbul Rumeli Üniversitesi', 'Bilgisayar Mühendisliği lisans, 4. sınıf', 'Eylül 2023’ten beri', 'Yapay Zeka, Algoritma Analizi, Veritabanı Sistemleri, İşletim Sistemleri, Mikroişlemciler, Web Programlama'],
      ['Yapay Zeka ve Teknoloji Akademisi', 'Yapay zeka, 5. dönem bursiyeri', 'Aralık 2025’ten beri', 'Makine öğrenmesi, derin öğrenme, LLM ve uygulamalı yapay zeka projeleri'],
    ],
    cert: 'Sertifikalar ve ödüller',
    certs: [['Tech Istanbul İnovasyon Yaz Kampı', 'Birincilik ödülü, ALAZ'], ['Akbank Derin Öğrenme Proje Kampı', 'Akbank'], ['AI Business School', 'Global AI Hub'], ['Veri Bilimi için Python ve TensorFlow', 'BTK Akademi'], ['Makine Öğrenmesi', 'BTK Akademi'], ['Veri Bilimi ve Yapay Zeka Yaz Okulu', 'Coderspace'], ['Yapay Zeka Uzmanlığı', 'Udemy']],
  },
  travel: {
    title: 'İstanbul’dan altı ülkeye', p: 'Yeni yerler görmek, yeni diller duymak demek. Şimdiye kadar gezdiğim ülkeler ve oralarda selamın karşılığı.',
    home: 'İstanbul', map: 'İstanbul’dan gezilen altı ülkeye uzanan yaylarla Avrupa ve Akdeniz haritası',
    places: [['nl', 'Hollanda', ''], ['be', 'Belçika', ''], ['fr', 'Fransa', ''], ['gb', 'İngiltere', 'Londra'], ['mk', 'Kuzey Makedonya', 'Üsküp'], ['eg', 'Mısır', '']],
  },
  about: {
    title: 'Ekranın dışında', alt: 'Muzaffer Savcıoğlu, smokinle açık havada',
    p: ['2005’te İstanbul’da doğdum. Teknolojiye olan merakım beni mühendisliğe getirdi; hedefim, LLM tabanlı özellikleri geliştirip değerlendirerek canlıya alan bir yapay zeka mühendisi olarak büyümek.', 'Disiplinimi spora, yaratıcılığımı müziğe borçluyum. Gitar, piyano ve bağlama çalıyorum; sporu hem yapıyor hem izliyorum.'],
  },
  contact: { title: 'Birlikte bir şey yapalım', p: 'Bir proje, iş fırsatı ya da soru için yazabilirsin.', copy: 'Adresi kopyala', copied: 'Kopyalandı', cv: 'CV’yi indir (PDF)', place: 'İstanbul, Türkiye' },
}

const en = {
  nav: [['projeler', 'Projects'], ['deneyim', 'Experience'], ['yetenekler', 'Skills'], ['geziler', 'Travels'], ['hakkimda', 'About'], ['iletisim', 'Contact']],
  menu: 'Menu', skip: 'Skip to content', theme: 'Switch theme', langLabel: 'Türkçeye geç',
  hero: {
    role: 'AI, NLP and LLM applications',
    text: 'I’m a final-year Computer Engineering student. I use Python, natural language processing and large language models to turn ideas into working products.',
    cv: 'Download CV', contact: 'Get in touch',
  },
  figure: {
    title: 'How does a machine read a sentence?',
    pick: 'Choose an example sentence', alone: 'Word by word', context: 'In context',
    pos: 'Positive', neg: 'Negative', neu: 'Undecided',
    note: 'An illustration of the idea. The real model runs in Moodify.', link: 'Try Moodify',
  },
  yan: {
    title: 'Yanıtlıyor', sub: 'AI-powered review response platform',
    points: [
      'Collects business reviews from Google Maps automatically and uses sentiment analysis to sort them into positive, negative and neutral.',
      'Writes a personalised reply to each review, matched to its emotional tone and the voice of the business.',
      'A personal project that I built, launched and opened to everyone.',
    ],
    tags: 'NLP, sentiment analysis, LLM, Google Maps, automation', visit: 'Open the site', alt: 'Screenshot of the Yanıtlıyor home page',
  },
  exp: {
    title: 'Enterprise AI at Hayat Holding', role: 'IT Supply Chain Planning Systems Intern', date: 'July 2026 – November 2026', place: 'Hayat Holding, Istanbul',
    jobs: [
      { h: 'Enterprise chatbot', p: ['I worked on connecting an internal LLM-based chatbot to company data sources, helping to prepare the data and bring it into the system.', 'I worked on semantic analysis to read the intent behind user queries, and improved answer accuracy through prompt engineering.'], flow: ['User question', 'Semantic analysis', 'Company data', 'LLM answer'] },
      { h: 'Dashboard with approval flow', p: ['I contributed to requirements analysis, development and testing on a dashboard where requests move through multi-stage approval and tracking.'], flow: ['Request', 'Approval', 'Tracking'] },
      { h: 'Supply chain planning', p: ['I worked with the planning team on data analysis, reporting and project tracking, gaining experience in project management and business development.'] },
    ],
  },
  proj: {
    title: 'Projects', lead: 'Some of these run right here on the page. They are small examples of each project’s subject, written for this site.',
    foot: { h: 'Football pitch pathfinding', tag: 'Algorithm Analysis', p: 'The ball reaches the goal while avoiding opponents. I compared A*, Dijkstra, BFS and Gradient Descent on path and time.', hint: 'Tap the pitch to add or remove opponents.', shuffle: 'Shuffle opponents', seen: 'squares explored', cost: 'path cost', stuck: 'Got stuck before the goal', none: 'No path to the goal', field: 'Football pitch grid', gd: 'Gradient Descent' },
    alaz: { h: 'ALAZ fire response system', tag: 'First prize, Tech Istanbul', p: 'As a team we designed a system that responds early to forest fires with an AI-supported drone fleet. It won first prize at the Tech Istanbul Innovation Camp.' },
    mood: { h: 'Moodify', tag: 'Python, BERT, PyTorch, Gradio', p: 'Reads the emotion in Turkish text with BERT and suggests music to match. It understands phrases like “fena değil” (not bad) in context.', moods: ['Calm', 'Cheerful', 'Sad'], link: 'Open the app' },
    os: { h: 'Operating systems algorithm analysis', tag: 'C++', p: 'An analysis tool comparing SJF and Round Robin scheduling by waiting and turnaround time.', wait: 'avg. waiting', turn: 'avg. turnaround', again: 'Generate new processes', quantum: 'Round Robin time slice: 2 units' },
    clock: { h: 'Digital system clock', tag: 'Assembly', p: 'A clock written in Assembly that shows the date, hours, minutes and seconds in real time.' },
    db: { h: 'RumeliCare clinic database', tag: 'MySQL, ER design', p: 'ER diagrams, relational tables and extensive SQL queries for running a clinic.', t: ['Patient', 'Visit', 'Doctor', 'Prescription'], note: 'Illustrative schema' },
    web: { h: 'Website infrastructure', tag: 'React, HTML, CSS, SQL', p: 'A school project: a website built end to end, with page structure, database connection and core functions.', t: ['Pages', 'Functions', 'Database'] },
  },
  skills: {
    title: 'Skills', langs: 'Programming languages', levels: ['Basic', 'Intermediate', 'Advanced'],
    prog: tr.skills.prog,
    groups: [
      ['AI and NLP', 'Machine learning, deep learning, LLMs, prompt engineering, chatbot development, NLP, sentiment analysis, semantic analysis, BERT, Transformers, PyTorch, TensorFlow'],
      ['Data and databases', 'SQL, MySQL, MySQL Workbench, data analysis, data integration, database design (ER), dashboard development'],
      ['Web and tools', 'React, HTML, CSS, Gradio, Git, GitHub'],
      ['Algorithms and systems', 'A*, Dijkstra, BFS, gradient descent, process scheduling (SJF, Round Robin), microprocessors'],
      ['Strengths', 'Project management, business development, problem solving, teamwork'],
      ['Languages', 'Turkish (native), English (upper-intermediate, B2)'],
    ],
    edu: 'Education',
    schools: [
      ['Istanbul Rumeli University', 'BSc Computer Engineering, 4th year', 'Since September 2023', 'Artificial Intelligence, Algorithm Analysis, Database Systems, Operating Systems, Microprocessors, Web Programming'],
      ['AI and Technology Academy', 'Artificial intelligence, 5th-term scholar', 'Since December 2025', 'Machine learning, deep learning, LLMs and applied AI projects'],
    ],
    cert: 'Certificates and awards',
    certs: [['Tech Istanbul Innovation Summer Camp', 'First prize, ALAZ'], ['Akbank Deep Learning Project Camp', 'Akbank'], ['AI Business School', 'Global AI Hub'], ['Python and TensorFlow for Data Science', 'BTK Akademi'], ['Machine Learning', 'BTK Akademi'], ['Data Science and AI Summer School', 'Coderspace'], ['AI Specialisation', 'Udemy']],
  },
  travel: {
    title: 'From Istanbul to six countries', p: 'Seeing new places means hearing new languages. These are the countries I’ve visited so far, and how each one says hello.',
    home: 'Istanbul', map: 'Map of Europe and the Mediterranean with arcs from Istanbul to six visited countries',
    places: [['nl', 'Netherlands', ''], ['be', 'Belgium', ''], ['fr', 'France', ''], ['gb', 'England', 'London'], ['mk', 'North Macedonia', 'Skopje'], ['eg', 'Egypt', '']],
  },
  about: {
    title: 'Away from the screen', alt: 'Muzaffer Savcıoğlu outdoors in a tuxedo',
    p: ['I was born in Istanbul in 2005. Curiosity about technology brought me to engineering, and my goal is to grow as an AI engineer who builds, evaluates and ships LLM-based features.', 'I owe my discipline to sport and my creativity to music. I play guitar, piano and bağlama, and I both play and follow sports.'],
  },
  contact: { title: 'Let’s build something', p: 'Write to me about a project, a job or a question.', copy: 'Copy address', copied: 'Copied', cv: 'Download CV (PDF, Turkish)', place: 'Istanbul, Türkiye' },
}

export const content = { tr, en }
export const hello = { nl: ['Hallo', 'nl'], be: ['Hallo, Bonjour', 'nl'], fr: ['Bonjour', 'fr'], gb: ['Hello', 'en'], mk: ['Здраво', 'mk'], eg: ['أهلاً', 'ar'] }
