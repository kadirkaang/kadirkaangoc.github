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
dispatch modüllerinden oluşuyor. Ortamlar AWS EKS (prodüksiyon) ve şirket içi
RKE2 Kubernetes (dev/test/preprod) üzerinde; yaklaşık 140 repoluk bir mikroservis
ekosistemi var. Kaynak kodu **şirket içinde barındırılan GitLab** üzerinde;
CI/CD Jenkins ve GitLab CI ile yürüyor.

## Mobil

- React Native uygulaması ve içine gömülü Flutter modülü üzerinde geliştirme.
- Bildirim altyapısının OneSignal'a taşınması (iOS Notification Service Extension dahil).
- **Sahte konum (fake GPS) engelleme:** puantaj, görev tamamlama ve veri toplama
  işlemleri mock konumla yapılamıyor.
- Konum bazlı "yakındaki görev" önerisi, offline sync durumunun zustand'a taşınması,
  harita pan/zoom performansı ve izin tabanlı arayüz akışları.
- Saha kaynaklı hataların uçtan uca teşhisi (mobil → görev servisi → veri servisi → MDM).

## Backend

- Rota planlama, görev planlama, nokta/müşteri yönetimi, kimlik ve API gateway
  mikroservislerinde geliştirme.
- Üretim performans teşhisi: eksik index nedeniyle 20–25 saniye süren sorguların
  milisaniye seviyesine inmesi, connection pool tükenmesinde kök neden analizi.

## Platform / DevOps

- Servis konfigürasyonlarının Kubernetes Secret/ConfigMap'e taşınması, EC2'de çalışan
  servislerin EKS'e alınması ve yeni ortam açma runbook'u.
- Branch ve ortam standardı: tüm CI repolarında `main → test → preprod → production`
  eşlemesi, branch koruması ve standarda uymayan işlerin denetlenmesi.
- Şirket içinde barındırılan GitLab CE 14.10'dan 18.11'e yükseltme (PostgreSQL 17
  dahil), ara sürümlerle ve veri kaybı olmadan.
- Commit/MR'larda issue numarası zorunluluğu (sunucu tarafı pre-receive hook).
- Go ve Maven için ortak CI şablonları (lint, test + coverage, govulncheck, gitleaks,
  Trivy, Sonar) ve yaklaşık 49 repoda çalışan AI kod incelemesi işi.
- **Java → Go taşıma programı:** 8+ Spring Boot servisi Go'ya taşındı. Her servis,
  Java sürümüyle yan yana çalışan otomatik parity testlerinden fark sıfır olmadan
  yayına alınmadı. Servis başına bellek yaklaşık 400–550 MiB'den 5–50 MiB'e indi;
  toplamda yaklaşık 6 GiB request boşaldı.
- EKS'te yaklaşık 76 deployment'ın request/limit optimizasyonu ve OOM sonrası
  kaynak ayarlarının düzeltilmesi.
- Gözlemlenebilirlik: Loki ile prodüksiyon log toplama, Prometheus/Grafana panoları,
  Jaeger ile tracing, ALB health check envanteri.
- Güvenlik: iç pentest bulgularının kapatılması, read-only veritabanı rolleri,
  pasif hesap taraması.
- Felaket kurtarma ve yedekleme testlerinin koordinasyonu, prodüksiyon yayın yönetimi
  ve olay müdahalesi.

## Yazdığım iç araçlar

- **Jenkins CLI (Go):** iş listeleme, log, build tetikleme, config düzenleme ve
  branch standardı denetimi.
- **Terfi aracı (Go):** ortam terfisini (test → preprod → production) tek komutla
  merge request'e çeviriyor; tek repo veya servis grubu bazında çalışıyor.
- **Masaüstü iş takip asistanı (macOS/Windows):** tracker ve kanban görünümü,
  günlük/haftalık özet; MCP sunucusu üzerinden ajanlara açılıyor.
- **Raporlama servisi (Python/FastAPI):** olayları şirket veritabanına yazıp ekip
  özetini üretiyor, Kubernetes üzerinde çalışıyor.
- **Editör/launcher eklentisi (TypeScript):** Jenkins ve Kubernetes komutlarını
  tek yerden çalıştırma.

## Çalışma şekli

Ajan destekli bir akış kullanıyorum: Claude Code ve Codex'i MCP üzerinden iş takip
sistemine, salt-okunur veritabanlarına ve kurumsal iletişim araçlarına bağlıyorum.
Yazma işlemleri ve prodüksiyon operasyonları onay akışına bağlı kalıyor. Paylaşılan
bir teknik bilgi tabanı (runbook + karar + olay kayıtları) tutuyorum; böylece
oturumlar arasında bağlam kaybolmuyor.
