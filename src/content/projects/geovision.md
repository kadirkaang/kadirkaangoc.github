---
title: GeoVision Group — Full Stack Developer & DevOps
description: Saha satış ekipleri için konum tabanlı SaaS'ta mobil, backend ve platform sorumluluğu.
tags: ['Kubernetes', 'AWS', 'Go', 'GitLab CI', 'Observability']
year: 2026
order: 0
---

Haziran 2026'da mobil geliştirici olarak başladım; kısa süre içinde backend'e,
ardından platform tarafına geçtim. Bugün saha ekipleri için konum tabanlı bir
SaaS ürününde hem uygulama hem altyapı tarafında çalışıyorum.

Ürün; rota planlama, saha görev ve ziyaret yönetimi, nokta/müşteri verisi ve
dispatch modüllerinden oluşuyor. Ortamlar AWS üzerinde yönetilen Kubernetes
(prodüksiyon) ve şirket içi Kubernetes (dev/test/preprod) üzerinde çalışıyor;
yaklaşık 140 repoluk bir mikroservis ekosistemi var. Kaynak kodu GitLab
üzerinde, CI/CD Jenkins ve GitLab CI ile yürüyor.

## Mobil

- React Native uygulaması ve içine gömülü Flutter modülü üzerinde geliştirme.
- Bildirim altyapısının OneSignal'a taşınması (iOS Notification Service Extension dahil).
- **Sahte konum (fake GPS) engelleme:** puantaj, görev tamamlama ve veri toplama
  işlemleri mock konumla tamamlanamıyor.
- Konum bazlı "yakındaki görev" önerisi, offline sync durumunun zustand'a
  taşınması, harita pan/zoom performansı ve izin tabanlı arayüz akışları.
- Saha kaynaklı hataların uçtan uca teşhisi (mobil → görev servisi → veri servisi).

## Backend

- Rota planlama, görev planlama, nokta/müşteri yönetimi, kimlik ve API gateway
  mikroservislerinde geliştirme.
- Üretim performans teşhisi: eksik index nedeniyle 20–25 saniye süren sorguların
  milisaniye seviyesine inmesi, bağlantı havuzu tükenmesinde kök neden analizi.

## Platform / DevOps

- Servis konfigürasyonlarının Kubernetes Secret/ConfigMap yapısına taşınması,
  sanal sunucularda çalışan servislerin Kubernetes'e alınması ve yeni ortam açma
  runbook'unun yazılması.
- Branch ve ortam standardı: tüm CI repolarında `main → test → preprod → production`
  eşlemesi, branch koruması ve standarda uymayan işlerin denetlenmesi.
- **Kurumsal GitLab kurulumunun büyük sürüm yükseltmesi** (veritabanı taşıma
  dahil): veri kaybı ve uzun kesinti olmadan, ara sürümlerle ilerleyerek.
- Commit/MR'larda issue numarası zorunluluğu (sunucu tarafı kanca).
- Go ve Maven için ortak CI şablonları (lint, test + coverage, bağımlılık ve
  secret taraması, imaj taraması, statik analiz) ve yaklaşık 49 repoda çalışan
  otomatik kod incelemesi.
- **Java → Go taşıma programı:** 8+ Spring Boot servisi Go'ya taşındı. Her servis,
  Java sürümüyle yan yana çalışan otomatik parity testlerinden fark sıfır olmadan
  yayına alınmadı. Servis başına bellek yaklaşık 400–550 MiB'den 5–50 MiB'e indi;
  toplamda yaklaşık 6 GiB kaynak boşaldı.
- Kubernetes kümesinde yaklaşık 76 iş yükünün kaynak istek/limit ayarlarının
  düzenlenmesi ve bellek yetersizliği sonrası limitlerin düzeltilmesi.
- Gözlemlenebilirlik: merkezi log toplama, metrik panoları, dağıtık izleme ve
  yük dengeleyici sağlık kontrollerinin standardize edilmesi.
- Güvenlik sertleştirmesi: servislerin erişim yüzeyinin daraltılması, veritabanı
  erişimlerinin rol bazlı sınırlandırılması, kullanılmayan hesapların kapatılması.
- Felaket kurtarma ve yedekleme testlerinin koordinasyonu, prodüksiyon yayın
  yönetimi ve olay müdahalesi.

## Yazdığım iç araçlar

- **Jenkins CLI (Go):** iş listeleme, log, build tetikleme, config düzenleme ve
  branch standardı denetimi.
- **Terfi aracı (Go):** ortam terfisini (test → preprod → production) tek komutla
  merge request'e çeviriyor; tek repo veya servis grubu bazında çalışıyor.
- **Masaüstü iş takip asistanı (macOS/Windows):** tracker ve kanban görünümü,
  günlük/haftalık özet; MCP sunucusu üzerinden ajanlara açılıyor.
- **Raporlama servisi (Python/FastAPI):** olayları merkezi veritabanına yazıp ekip
  özetini üretiyor, Kubernetes üzerinde çalışıyor.
- **Editör/launcher eklentisi (TypeScript):** Jenkins ve Kubernetes komutlarını
  tek yerden çalıştırma.

## Çalışma şekli

Ajan destekli bir akış kullanıyorum: Claude Code ve Codex'i MCP üzerinden iş takip
sistemine, salt-okunur veri kaynaklarına ve kurumsal iletişim araçlarına
bağlıyorum. Yazma işlemleri ve prodüksiyon operasyonları onay akışına bağlı
kalıyor. Paylaşılan bir teknik bilgi tabanı (runbook + karar + olay kayıtları)
tutuyorum; böylece oturumlar arasında bağlam kaybolmuyor.
