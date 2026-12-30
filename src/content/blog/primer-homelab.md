---
title: "Diseñando mi primer homelab"
description: "Objetivos, componentes y decisiones iniciales para construir un laboratorio doméstico de sistemas, redes y ciberseguridad."
date: "2026-12-23"
author: "José Javier García Márquez"
tags:
  - Homelab
  - Sistemas
  - Redes
  - Ciberseguridad
draft: false
---

## ¿Por qué montar un homelab?

Un homelab es un entorno propio donde experimentar con tecnologías de administración de sistemas, redes y seguridad. Permite aprender haciendo: desplegar servicios, romper cosas en un entorno controlado, diagnosticar problemas y documentar las soluciones.

Mi objetivo es construir una infraestructura doméstica que pueda crecer poco a poco y que me sirva para practicar escenarios realistas.

## Objetivos iniciales

- Aprender virtualización y administración de Linux.
- Centralizar almacenamiento y copias de seguridad.
- Separar servicios y dispositivos de red cuando el hardware lo permita.
- Desplegar aplicaciones mediante contenedores.
- Recopilar y analizar eventos de seguridad.

## Diseño por bloques

La infraestructura se puede dividir en cuatro bloques:

1. **Cómputo:** equipo principal donde ejecutar servicios y máquinas virtuales.
2. **Almacenamiento:** NAS para compartir archivos y mantener copias.
3. **Red:** router y switch gestionable para conectar y segmentar dispositivos.
4. **Seguridad y observabilidad:** herramientas para recoger registros, detectar incidencias y visualizar métricas.

## Servicios que quiero investigar

### Virtualización

Una plataforma de virtualización permite aislar sistemas y probar configuraciones sin necesitar un equipo físico para cada servicio.

### Docker

Los contenedores facilitan desplegar aplicaciones de forma reproducible. Para cada servicio conviene mantener su configuración y sus datos persistentes bien documentados.

### Wazuh

Wazuh permite centralizar eventos y alertas de seguridad. Es una buena oportunidad para aprender conceptos de SIEM, agentes, reglas y monitorización de endpoints.

## Seguridad desde el principio

Un laboratorio doméstico también necesita medidas básicas:

- Mantener sistemas y contenedores actualizados.
- Evitar publicar servicios directamente en Internet si no es necesario.
- Usar contraseñas únicas y autenticación multifactor.
- Limitar permisos y accesos de administración.
- Probar periódicamente que las copias de seguridad se pueden recuperar.

## Conclusión

El homelab será un proyecto evolutivo. Prefiero empezar con pocos servicios, documentar cada decisión y ampliar la infraestructura cuando exista una necesidad concreta. Cada cambio quedará registrado para poder reproducirlo y aprender de los problemas encontrados.

El avance de cada bloque lo iré contando en los proyectos de [virtualización](/proyectos/homelab/), [red](/proyectos/infraestructura-red/) y [monitorización con Wazuh](/proyectos/monitorizacion-wazuh/).
