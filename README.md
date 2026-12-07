# Bütçe Takip Uygulaması

Kullanıcıların gelir ve giderlerini kategorize ederek kaydedebileceği, aylık harcama limitlerini takip edebileceği ve tekrarlayan işlemlerini otomatikleştirebileceği, tarayıcı tabanlı kişisel finans yönetim uygulaması.

## Özellikler

* **Anlık Bakiye Özeti:** Toplam gelir, toplam gider ve net bakiyenin `TRY (₺)` formatında otomatik hesaplanması.
* **Aylık Bütçe Limiti ve Uyarı Sistemi:** Aylık harcama hedefi belirleme; kullanım oranına göre yeşil (güvenli), turuncu (`%80` ve üzeri uyarı) ve kırmızı (`%100` ve üzeri limit aşımı) durum göstergeleri.
* **Gelir ve Gider Yönetimi:** *Gıda, Fatura, Ulaşım, Eğlence, Maaş* ve *Diğer* kategorilerinde işlem ekleme, mevcut kayıtları düzenleme ve silme.
* **Tekrarlayan İşlemler (Şablonlar):** Kira, maaş veya abonelik gibi düzenli kalemler için şablon oluşturma; belirlenen günde otomatik ekleme veya tek tıkla manuel aktarma.
* **Kategori Bazlı Gider Grafiği:** Harici kütüphane kullanmadan HTML5 `<canvas>` ile çizilen dinamik halka (doughnut) grafik ve yüzdelik kategori dağılımı.
* **Gelişmiş Filtreleme ve Arama:** İşlem geçmişinde açıklamaya göre anlık arama, işlem türüne (Gelir/Gider) ve döneme (*Tüm zamanlar, Bu ay, Geçen ay*) göre filtreleme.
* **Kalıcı Veri Depolama:** Tüm işlemlerin, bütçe limitinin ve tekrarlayan şablonların `localStorage` üzerinde saklanması.
* **Duyarlı (Responsive) Tasarım:** Masaüstü ve mobil cihazlarla uyumlu modern arayüz.

## Ekran Görüntüleri

### Toplam Bakiye ve Aylık Bütçe Limiti
![Toplam Bakiye ve Aylık Bütçe Limiti](1.png)

### Yeni Kayıt Ekleme ve Tekrarlayan İşlemler
![Yeni Kayıt Ekleme ve Tekrarlayan İşlemler](2.png)

### Kategori Bazlı Gider Dağılımı ve İşlem Geçmişi
![Kategori Bazlı Gider Dağılımı ve İşlem Geçmişi](3.png)

## Kullanılan Teknolojiler

* **HTML5:** Semantik sayfa yapısı ve Canvas tabanlı veri görselleştirme.
* **CSS3:** CSS Grid, Flexbox, geçiş animasyonları ve mobil uyumlu medya sorguları.
* **Vanilla JavaScript (ES6+):** DOM manipülasyonu, `Intl.NumberFormat` para birimi biçimlendirme, Canvas 2D çizim motoru ve `localStorage` veri yönetimi.

## Dosya Yapısı

```text
├── index.html   # Uygulama iskeleti ve form/tablo bileşenleri
├── style.css    # Arayüz stilleri, ilerleme çubuğu durum renkleri ve responsive kurallar
├── app.js       # İş mantığı, grafik çizimi, filtreleme ve localStorage işlemleri
├── 1.png        # Bakiye ve bütçe limiti ekran görüntüsü
├── 2.png        # Kayıt ekleme ve tekrarlayan işlemler ekran görüntüsü
├── 3.png        # Gider grafiği ve işlem geçmişi ekran görüntüsü
└── README.md    # Proje dokümantasyonu
