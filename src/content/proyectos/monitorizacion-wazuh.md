---
title: "Monitorización con Wazuh"
description: "Laboratorio de recopilación de eventos, monitorización de endpoints y análisis de alertas."
date: "2026-12-23"
area: "Cybersecurity"
status: "Planificado"
tags:
  - Wazuh
  - SIEM
  - Logs
draft: false
---

## Objetivo

Centralizar eventos y alertas de seguridad del laboratorio con Wazuh para aprender conceptos de SIEM, agentes, reglas y monitorización de endpoints.

## Plan

1. **Servidor:** desplegar Wazuh en una máquina virtual del [homelab](/proyectos/homelab/).
2. **Agentes:** instalarlos en un equipo Linux y otro Windows.
3. **Pruebas controladas:** provocar intentos fallidos de acceso por SSH y cambios en archivos vigilados.
4. **Ajuste:** revisar las alertas, reducir el ruido y escribir alguna regla propia.

## Cómo sabré que funciona

Cada prueba tendrá que generar una alerta que pueda localizar en el panel y relacionar con el equipo y la acción que la provocó.
