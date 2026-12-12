---
title: 42 — minishell
description: Bash benzeri bir kabuk; parser, pipe, yönlendirme ve sinyal yönetimi.
tags: ['C', 'Unix', 'Parsing']
year: 2023
order: 2
repo: https://github.com/kadirkaang/minishell_
---

42 okulunun zorunlu projelerinden biri: kendi kabuğunu yazmak. Amaç, bir
kabuğun içeride nasıl çalıştığını anlamak — sadece komut çalıştırmak değil.

## Kapsam

- Lexer/parser ile token ve AST üretimi
- Pipe (`|`) ve yönlendirme (`>`, `>>`, `<`, heredoc)
- Ortam değişkenleri ve `$?` genişletmesi
- Built-in komutlar (`cd`, `export`, `unset`, `exit`, `echo`, `pwd`, `env`)
- Sinyal yönetimi: `Ctrl-C`, `Ctrl-D`, `Ctrl-\`

## Öğrendiklerim

Süreç yönetimi, dosya tanımlayıcıları ve `fork`/`exec` akışı hakkında en çok bu
projede şey öğrendim. Özellikle sinyal davranışını doğru kurmak, parser yazmaktan
daha ince bir işti.
