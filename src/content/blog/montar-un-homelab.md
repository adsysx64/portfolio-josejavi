---
title: "Cómo montar tu primer homelab desde cero"
description: "Guía práctica para crear un laboratorio doméstico y aprender administración de sistemas, redes y ciberseguridad."
date: "2026-12-23"
author: "José Javier García Márquez"
tags:
  - Homelab
  - Sistemas
  - Redes
  - Ciberseguridad
---

# Cómo montar tu primer homelab desde cero

Un homelab es una excelente forma de aprender administración de sistemas, redes y ciberseguridad mediante la práctica.

No necesitas disponer de un servidor empresarial ni realizar una gran inversión. Con un ordenador, almacenamiento y una red doméstica puedes empezar a construir tu propio laboratorio.

En este artículo veremos cómo plantear una infraestructura básica y qué servicios podemos desplegar.

## 1. ¿Qué es un homelab?

Un homelab es un entorno tecnológico doméstico donde podemos instalar, configurar y administrar diferentes servicios.

Su principal objetivo es aprender experimentando en un entorno controlado.

Algunos de sus usos más habituales son:

- Administrar servidores Linux y Windows.
- Aprender virtualización.
- Configurar redes y VLAN.
- Desplegar aplicaciones mediante Docker.
- Implementar sistemas de monitorización.
- Practicar técnicas de ciberseguridad.

## 2. Hardware necesario

Para comenzar no hace falta comprar demasiado hardware.

Una configuración inicial puede estar formada por:

| Componente | Función |
|---|---|
| Ordenador o mini PC | Servidor principal |
| SSD | Sistema operativo y máquinas virtuales |
| NAS | Almacenamiento y copias de seguridad |
| Switch gestionable | Administración de la red |
| Router | Conectividad y gestión de tráfico |

Lo importante es aprovechar los recursos disponibles y ampliar la infraestructura según las necesidades del laboratorio.

## 3. Virtualización

Una de las primeras tecnologías que podemos aprender es la virtualización.

Permite ejecutar varios sistemas operativos dentro de un mismo equipo físico, aprovechando mejor sus recursos.

Algunas soluciones interesantes son:

- Proxmox VE.
- VMware ESXi.
- Microsoft Hyper-V.

Por ejemplo, podríamos desplegar una máquina virtual con Debian para alojar servicios y otra con Windows para practicar administración de sistemas.

## 4. Servicios que podemos desplegar

Una vez que tenemos nuestro servidor funcionando, podemos empezar a instalar diferentes servicios.

### Docker

Docker permite ejecutar aplicaciones dentro de contenedores, facilitando su instalación, actualización y mantenimiento.

### Wazuh

Wazuh es una plataforma de seguridad que permite recopilar y analizar eventos, detectar amenazas y monitorizar endpoints.

Es una buena herramienta para comenzar a experimentar con conceptos de SIEM y detección de amenazas.

### Monitorización

Herramientas como Grafana y Prometheus permiten visualizar métricas y supervisar el estado de nuestra infraestructura.

## 5. Seguridad del laboratorio

Aunque estemos trabajando en un entorno doméstico, debemos aplicar buenas prácticas de seguridad.

Algunas recomendaciones:

- Utilizar contraseñas robustas.
- Mantener los sistemas actualizados.
- Evitar exponer servicios innecesariamente a Internet.
- Separar los dispositivos y servicios mediante VLAN cuando sea posible.
- Configurar copias de seguridad periódicas.
- Revisar los registros de actividad.

Un laboratorio también debe servir para aprender a proteger sistemas, no solamente para desplegarlos.

## 6. Documentación

Documentar cada proyecto es fundamental.

Una buena documentación debería incluir:

1. Objetivo del proyecto.
2. Hardware utilizado.
3. Diagrama de arquitectura.
4. Tecnologías y herramientas.
5. Procedimiento de instalación.
6. Configuraciones realizadas.
7. Problemas encontrados y soluciones.
8. Conclusiones.

Esto permite reproducir las instalaciones y demostrar los conocimientos adquiridos.

## Conclusión

Montar un homelab es una forma práctica y económica de adquirir experiencia en sistemas, redes y ciberseguridad.

Lo recomendable es comenzar con una infraestructura sencilla e ir incorporando nuevos servicios progresivamente.

El plan que sigo para el mío está en [Diseñando mi primer homelab](/blog/primer-homelab/).
