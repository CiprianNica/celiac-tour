celiacApp - Backend (El Cerebro de Celia)

Este es el núcleo de la aplicación, encargado de gestionar la lógica de los agentes de IA y el sistema RAG.

## Funciones Principales:
* **Agente Gastronómico:** Analiza platos típicos de Madrid para detectar peligros de gluten basándose en `Gastronomia_Madrid_.pdf`.
* **Agente Cultural:** Proporciona contexto histórico del Paisaje de la Luz utilizando `Paisaje_de_la_Luz_1.pdf` y `Paisaje_de_la_Luz_2.pdf`.
* **API:** Construida con FastAPI para servir los datos al frontend.
## Requisitos:
* Python 3.11+
* Docker y Docker Compose
