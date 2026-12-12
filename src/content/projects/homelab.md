---
title: Ev sunucum
description: Fotoğraf arşivimi ve uzaktan geliştirme ortamımı barındırdığım Mac mini.
tags: ['Docker Compose', 'Tailscale']
year: 2026
order: 1
---

## Fotoğraf arşivi

Fotoğraf ve videolarımı Immich ile düzenliyorum. Mevcut arşivimi salt okunur
olarak bağladım. Böylece Immich dosyaları dizine ekleyebiliyor ama orijinalleri
değiştiremiyor.

## Uzaktan erişim

Servisleri Docker Compose ile yönetiyorum. Evden uzaktayken Tailscale üzerinden
özel ağıma bağlanıp T3 Code ile Mac mini’deki projelerim üzerinde çalışıyorum.
Servislerin çalışıp çalışmadığını Uptime Kuma ile takip ediyorum.

## Yedekleme

Dosyaları ve PostgreSQL yedeklerini ayrı bir fiziksel diskte saklıyorum.
Yedekleri geri yükleyerek verilerin okunabildiğini kontrol ediyorum.
