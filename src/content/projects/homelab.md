---
title: Kişisel Homelab
description: Mac mini üzerinde çalışan, yalnızca özel ağdan erişilen kişisel altyapı.
tags: ['Docker', 'Tailscale', 'Self-hosting']
year: 2026
order: 1
repo: https://github.com/kadirkaang/homelab
---

Mac mini üzerinde kendi servislerimi barındırdığım bir homelab. Amaç: bulut
aboneliklerine bağımlı olmadan fotoğraf arşivini, izlemeyi ve geliştirme ortamını
tek bir yerde tutmak.

## Neler var

- **Immich** — fotoğraf/video arşivi. Mevcut arşiv salt-okunur bağlı, yani
  orijinal dosyalara ve EXIF bilgilerine hiç dokunulmuyor.
- **Uptime Kuma** — servis sağlık kontrolleri.
- **Glance** — tek ekranda durum ve bağlantılar.
- **T3 Code** — uzaktan geliştirme ortamı.

## Nasıl kuruldu

Servisler Docker Compose ile çalışıyor, hepsi `127.0.0.1` üzerinde dinliyor ve
yalnızca **Tailscale Serve** ile özel ağa açılıyor. İnternete açık tek bir port
yok; port yönlendirme veya tünel kullanılmıyor.

Yedekleme tarafında PostgreSQL dump'ı ve dosya arşivi ayrı bir fiziksel diske
kopyalanıyor. Yedeğin gerçekten çalıştığını kanıtlamak için geri yükleme testi
de yapılıyor.
