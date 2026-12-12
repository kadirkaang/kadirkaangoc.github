---
title: minishell
description: 42’de C ile geliştirdiğim, Bash’in temel komutlarını ve yönlendirmelerini destekleyen bir Unix kabuğu.
tags: ['C', 'Unix']
year: 2023
order: 2
---

## Bir komut nasıl çalışıyor?

Örneğin `cat liste.txt | sort > sonuc.txt` yazdığımda minishell önce komutları,
argümanları ve yönlendirmeleri ayrıştırıyor. Ardından `cat` ve `sort` için ayrı
süreçler başlatıyor. Bir boru (pipe) üzerinden `cat` çıktısını `sort` komutuna
iletiyor ve sıralanmış satırları `sonuc.txt` dosyasına yazıyor.

## Kabukta durum yönetimi

`cd` ve `export` gibi komutların etkisi bir sonraki komutta da sürmeli.
Bu yüzden bu komutlar tek başlarına çalıştırıldığında kabuğun kendi çalışma
dizinini veya ortam değişkenlerini güncelliyor.

Projede özellikle sinyal yönetimiyle uğraştım. Örneğin `Ctrl+C` ile çalışan
komutu durdurduğumda kabuğun açık kalması ve yeni bir komut beklemesi gerekiyor.
