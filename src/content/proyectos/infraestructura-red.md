---
title: "Infraestructura de red"
description: "Documentación de la red, switching, segmentación y buenas prácticas de seguridad."
date: "2026-12-23"
area: "Networking"
status: "Planificado"
tags:
  - Redes
  - VLAN
  - Switching
draft: false
---

## Objetivo

Documentar la red del laboratorio y separar servicios y dispositivos cuando el hardware lo permita.

## Plan

1. **Inventario:** anotar qué equipos hay, dónde se conectan y qué dirección usa cada uno.
2. **Segmentación:** separar en VLAN la administración, los servidores, los equipos de casa y los dispositivos IoT.
3. **Reglas entre redes:** bloquear el tráfico por defecto y abrir solo lo que necesite cada servicio.
4. **Esquema:** dibujar la red final y mantenerlo al día con cada cambio.

## Cómo sabré que funciona

Desde la red de IoT no se podrá llegar a la de administración, y los servicios compartidos seguirán accesibles desde los equipos de casa.
