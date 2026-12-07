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


## Dosya Yapısı

```text
├── index.html   # Uygulama iskeleti ve form/tablo bileşenleri
├── style.css    # Arayüz stilleri, ilerleme çubuğu durum renkleri ve responsive kurallar
├── app.js       # İş mantığı, grafik çizimi, filtreleme ve localStorage işlemleri
└── README.md    # Proje dokümantasyonu


<img width="1267" height="746" alt="Ekran görüntüsü 2026-12-07 213925" src="https://github.com/user-attachments/assets/95f983a9-9a98-4ca0-a0ca-637dccec2007" />
<img width="1212" height="1028" alt="Ekran görüntüsü 2026-12-07 214309" src="https://github.com/user-attachments/assets/f8f1523b-3c07-4974-b7b0-83d57e04b478" />
<img width="1160" height="1007" alt="Ekran görüntüsü 2026-12-07 214321" src="https://github.com/user-attachments/assets/11508c82-de77-4e78-99eb-8aec19304241" />
