---
title: "Homelab & virtualización"
description: "Diseño de un laboratorio doméstico para practicar administración de sistemas, virtualización y servicios."
date: "2026-12-23"
area: "Systems"
status: "Planificado"
tags:
  - Homelab
  - Virtualización
  - Linux
draft: false
---

## Objetivo

Construir una infraestructura doméstica que pueda crecer poco a poco y sirva para practicar escenarios realistas de administración de sistemas.

## Plan

1. **Hipervisor:** instalar Proxmox VE en el equipo principal.
2. **Máquinas virtuales:** una con Debian para los servicios y otra con Windows para practicar administración.
3. **Contenedores:** desplegar las aplicaciones con Docker en la máquina Debian, con la configuración y los datos persistentes separados.
4. **Copias de seguridad:** guardarlas en el NAS y probar a restaurar una máquina completa.

## Cómo sabré que funciona

El laboratorio estará listo cuando pueda borrar una máquina virtual, recuperarla desde la copia y volver a tener sus servicios en marcha siguiendo solo mis notas.

## Documentación

El punto de partida, los bloques de la infraestructura y los servicios que quiero investigar están en el artículo [Diseñando mi primer homelab](/blog/primer-homelab/).
