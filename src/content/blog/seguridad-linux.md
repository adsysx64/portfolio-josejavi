
---
title: "Buenas prácticas de seguridad en Linux"
description: "Configuración inicial y medidas básicas para proteger un servidor Linux."
date: "2026-12-24"
author: "José Javier García Márquez"
tags:
  - Linux
  - Ciberseguridad
  - Hardening
draft: false
---

# Buenas prácticas de seguridad en Linux

La seguridad de un servidor Linux comienza con una configuración adecuada.

## 1. Mantener el sistema actualizado

Es importante instalar regularmente las actualizaciones de seguridad.

En Debian y Ubuntu:

```bash
sudo apt update
sudo apt upgrade
```

## 2. Proteger el acceso SSH

Algunas recomendaciones:

- Deshabilitar el acceso SSH de root.
- Utilizar autenticación mediante claves SSH.
- Limitar los usuarios autorizados.
- Evitar exponer SSH innecesariamente a Internet.

## 3. Configurar un firewall

UFW permite gestionar reglas básicas de firewall.

```bash
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status
```

## Conclusión

Aplicar estas medidas ayuda a reducir la superficie de ataque de un servidor Linux.
