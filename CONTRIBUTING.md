# Cómo proponer una herramienta o una mejora

Open source para producto es una lista abierta y mejora con lo que usa en su trabajo quien la lee.

La forma más corta: pega en tu asistente «Quiero proponer una herramienta para
github.com/CardanSchool/open-source-para-producto». Comprueba las señales contigo, te enseña el texto de la issue y
no envía nada sin tu OK. Necesitas una cuenta de GitHub.

## Qué entra en la lista

Una herramienta entra si cumple las cuatro cosas, comprobadas en su repo y con fecha:

- **Licencia estándar** (MIT, Apache, MPL, GPL, AGPL…). Si GitHub la muestra como «Other» o no muestra ninguna, no
  entra, aunque sea muy conocida: antes de usarla en una empresa hay que leer su licencia.
- **Viva**: cambios en los últimos tres meses.
- **Con gente detrás**: una organización o un equipo, no una sola cuenta.
- **Fallos de seguridad a la vista**: una página de avisos (*Security → Advisories*) o un `SECURITY.md` que diga cómo
  avisar.

Y que sirva para el trabajo de producto o de diseño: descubrir, definir, diseñar, prototipar, medir o probar.

## Qué más se acepta

- **Datos al día**: estrellas, avisos o precios que han cambiado, con la fecha y de dónde salen.
- **Textos más claros** en el README o en `AGENTS.md`.
- **Arreglos**: el asistente hizo algo que [`AGENTS.md`](AGENTS.md) no quería.

## Qué no

- Herramientas propias o de quien propone, sin decirlo en la propuesta.
- Enlaces de afiliado o con parámetros de seguimiento.
- Datos de clientes o datos personales.

## Antes de enviar un *pull request*

```
npm test         # sin dependencias ni red; Node 18 o superior
```

Si cambias `AGENTS.md`, pruébalo con un caso inventado en un asistente y cuenta en la propuesta qué pasó.
