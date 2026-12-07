<img width="1267" height="746" alt="Ekran görüntüsü 2026-12-07 213925" src="https://github.com/user-attachments/assets/455bcc6f-193a-4eb9-8cf1-f296c606d199" />
width="1160" height="1007" alt="Ekran görüntüsü 2026-12-07 214321" src="https://github.com/user-attachments/assets/e3a268f9-0fd0-48b8-ab1c-b7fe80ac2881" /><img width="1212" height="1028" alt="Ekran görüntüsü 2026-12-07 214309" src="https://github.com/user-attachments/assets/c1625006-b92e-46eb-998f-509c833f347c" /><img # Bütçe Takip Uygulaması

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


<img width="1212" height="1028" alt="Ekran görüntüsü 2026-12-07 214309" src="https://github.com/user-attachments/assets/a0aae840-8d4f-437f-86e0-f3ec6b8fe7fe" />
<img width="1160" height="1007" alt="Ekran görüntüsü 2026-12-07 214321" src="https://github.com/user-attachments/assets/dd6a09f8-3c78-48ff-a230-df1c618aaed5" />
<img width="1267" height="746" alt="Ekran görüntüsü 2026-12-07 213925" src="https://github.com/user-attachments/assets/4d5fc11f-e4f6-48c0-8744-5feba7a9d26c" />
