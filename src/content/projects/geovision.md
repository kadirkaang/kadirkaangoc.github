---
title: GeoVision Group
description: Saha satış ekiplerinin rota planladığı, görevlerini takip ettiği ve müşteri ziyaretlerini kaydettiği uygulama.
tags: ['React Native', 'Go', 'Kubernetes']
year: 2026
order: 0
---

Haziran 2026’da GeoVision Group’ta mobil geliştirici olarak başladım. Zamanla
backend servisleri ve uygulamanın çalıştığı Kubernetes ortamları da
sorumluluklarıma eklendi.

Ürün, yaklaşık 140 depoluk bir mikroservis ekosistemi ve bu servislerin
çalıştığı Kubernetes ortamlarından oluşuyor. Sorumlu olduğum servisleri
geliştiriyor, yayına alıyor ve performanslarını izliyorum.

## Sahada görev takibi

React Native uygulamasında, saha çalışanlarına konumlarına yakın görevleri
öneren özelliği geliştirdim. Haritada gezinirken ve yakınlaştırma yaparken
performansı iyileştirdim. Bildirimleri OneSignal’a taşıdım.

## Java’dan Go’ya geçiş

Spring Boot ile yazılmış bazı servisleri Go’ya taşıdım. İki sürümün aynı
isteklere aynı yanıtları verdiğini kontrol etmek için karşılaştırma testleri
kullandım. Testlerdeki farkları giderdikten sonra Go sürümlerini yayına aldım.

## Dağıtım ve izleme

Sanal sunucularda çalışan servisleri Kubernetes’e taşıdım. Go ve Maven projeleri
için testleri ve güvenlik taramalarını çalıştıran ortak GitLab CI şablonları
hazırladım.

Dağıtım süreçlerini standartlaştırdım. Artık her depoda aynı dal eşlemesi
kullanılıyor: test, ön üretim ve üretim. Standarttan sapan depoları bulmak için
küçük bir denetim yazdım; değişikliklerin iş kaydıyla eşleşmesi için de
birleştirme isteklerinde iş numarası zorunlu hale geldi. Bunların yanında GitLab
kurulumunun sürüm yükseltmesini yaptım; veritabanı taşıması dahil, veri kaybı ve
uzun kesinti olmadan tamamlandı.

Birden fazla servisi birlikte güncellerken her depo için ayrı ayrı işlem yapmak
gerekiyordu. Go ile yazdığım komut satırı aracı, seçilen servislerin bir sonraki
ortama geçişi için gereken birleştirme isteklerini tek komutla açıyor.

Servislerin günlüklerini tek yerde topladım ve bir isteğin hangi servislerden
geçtiğini takip etmek için dağıtık izleme kullandım.
