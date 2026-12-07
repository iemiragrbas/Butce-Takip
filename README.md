# Bütçe Takip

Tarayıcıda çalışan, kurulum gerektirmeyen kişisel bütçe takip uygulaması. Gelir/gider kayıtlarınızı tutun, aylık harcama limitinizi belirleyin ve harcamalarınızı kategori bazında grafikle inceleyin.

![Bütçe Takip genel görünüm](screenshots/1.png)

## Özellikler

- **Bakiye özeti:** Toplam bakiye, toplam gelir ve toplam gider tek ekranda.
- **Aylık bütçe limiti:** Bu ay için limit belirleyin; harcama yüzdesi ve durum bilgisi otomatik hesaplanır.
- **Gelir/gider kayıtları:** Kategori, tutar ve açıklama ile işlem ekleme, düzenleme ve silme.
- **Tekrarlayan işlemler:** Kira, maaş, abonelik gibi işlemler için şablon oluşturma ve her ay otomatik ekleme.
- **Kategori grafiği:** Giderlerin kategorilere göre dağılımını gösteren pasta grafik.
- **Filtreleme:** Açıklamada arama, tür (gelir/gider) ve dönem (bu ay/geçen ay) filtreleri.
- **Yerel veri:** Tüm veriler tarayıcının `localStorage` alanında saklanır; sunucuya gönderilmez.

## Ekran Görüntüleri

### Bakiye ve bütçe özeti

![Bakiye ve bütçe özeti](screenshots/2.png)

### Grafik ve işlem geçmişi

![Kategori grafiği ve işlem geçmişi](screenshots/3.png)

## Kurulum

Uygulama saf HTML, CSS ve JavaScript ile yazılmıştır; herhangi bir paket yöneticisi veya derleme adımı gerekmez.

1. Depoyu klonlayın:
   ```bash
   git clone https://github.com/iemiragrbas/Butce-Takip.git
   ```
2. `index.html` dosyasını tarayıcıda açın.

Alternatif olarak proje klasöründe basit bir yerel sunucu çalıştırabilirsiniz:

```bash
npx serve .
# veya
python -m http.server
```

## Kullanım

1. **İşlem ekleme:** Tür, kategori, tutar ve açıklama girip **Ekle** düğmesine basın.
2. **Bütçe limiti:** Aylık limit alanına tutarı yazıp **Kaydet** ile kaydedin.
3. **Tekrarlayan işlem:** Şablon bilgilerini girip **Şablon Ekle** ile oluşturun. "Her ay otomatik olarak ekle" seçeneği ile işlem ayın belirtilen gününde otomatik oluşturulur.
4. **Düzenleme/silme:** İşlem geçmişindeki ilgili düğmeleri kullanın.
5. **Filtreleme:** Arama kutusu, tür ve dönem filtreleriyle kayıtları daraltın.

## Teknolojiler

- HTML5
- CSS3 (responsive tasarım)
- Vanilla JavaScript
- Canvas API (kategori grafiği)
- `localStorage` (veri saklama)

## Proje Yapısı

```
butce-takip/
├── index.html
├── style.css
├── app.js
├── screenshots/
│   ├── 1.png
│   ├── 2.png
│   └── 3.png
└── README.md
```

## Veri Saklama

Tüm kayıtlar tarayıcıda saklanır. Tarayıcı verilerini temizlerseniz kayıtlarınız da silinir. Verilerinizi yedeklemek için tarayıcı geliştirici araçlarından `localStorage` içeriğini dışa aktarabilirsiniz.

## Katkı

1. Depoyu fork'layın.
2. Yeni bir dal oluşturun: `git checkout -b ozellik/yeni-ozellik`
3. Değişikliklerinizi commit'leyin: `git commit -m "feat: yeni özellik"`
4. Dalı gönderin: `git push origin ozellik/yeni-ozellik`
5. Pull request açın.

---

**AgirbasSoftware** tarafından geliştirildi.
