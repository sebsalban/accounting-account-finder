# Buscador de cuentas contables

Aplicación web para buscar cuentas por código o descripción, filtrar por tipo y consultar todas las cuentas del catálogo.

## Desarrollo

- `npm start`: inicia la aplicación en desarrollo.
- `npm test -- --watchAll=false`: ejecuta las pruebas una vez.
- `npm run build`: genera la versión de producción.

## Estructura

- `src/App.jsx`: coordina el estado de búsqueda y selección.
- `src/data/cuentasData.js`: catálogo local de tipos y cuentas.
- `src/utils/cuentaSearch.js`: normalización y orden de los resultados.
- `src/components`: buscador, selector de tipos, lista de resultados y ficha de cuenta.

La aplicación no usa backend. El catálogo y las búsquedas se procesan en el navegador. Favoritos, consultas recientes (hasta 20) y notas personales se guardan en `localStorage` y no se sincronizan entre dispositivos.

## Fuente y alcance del catálogo

El catálogo se contrastó con el **Plan Contable General Empresarial Modificado 2019 (PCGE)** publicado por el Consejo Normativo de Contabilidad del MEF y aprobado mediante Resolución CNC N.° 002-2019-EF/30. La revisión se hizo contra el catálogo de cuentas del PDF oficial el 5 de diciembre de 2026. El PCGE es la referencia general para entidades privadas; entidades sujetas a planes específicos de la SBS deben usar la regulación que les corresponda.

Los registros del proyecto reproducen las entradas del catálogo oficial. Se corrigió su organización para que las categorías 14, 39 y 74 aparezcan como tipos seleccionables, y se separaron cuatro filas que habían quedado concatenadas en las descripciones de las cuentas 27603/27604 y 40114–40117. Las cuentas de seis dígitos que aparecen en el catálogo oficial se conservaron.

### Normalizaciones editoriales

La publicación tiene códigos repetidos o incongruentes con la rama inmediata. Para ofrecer un catálogo limpio y sin códigos duplicados, el proyecto normaliza esos casos según la secuencia y jerarquía de las cuentas: `27233` duplicado pasa a `27243`; el par repetido `30221/30224` bajo `3011` pasa a `30111/30114`; `33404` pasa a `36404`; `38472–38474` pasan a `36472–36474`; `38352` pasa a `39352`; el primer `6882` pasa a `6881`; `683351` pasa a `683151`; y la repetición de `70111/70112` bajo `7012` pasa a `70121/70122`.

Estas son normalizaciones editoriales inferidas por contexto, no una fe de erratas emitida por el MEF/CNC. El validador interno confirma que el catálogo de la app no tiene códigos duplicados ni alertas de estructura. Para registros profesionales, la contadora debe aplicar el plan autorizado por su entidad y documentar cualquier adaptación del nivel de detalle.

- Fuente oficial: [PCGE Modificado 2019 — MEF](https://www.mef.gob.pe/contenidos/conta_publ/pcge/PCGE_2019.pdf).
- Aprobación: [Resolución CNC N.° 002-2019-EF/30](https://www.gob.pe/institucion/mef/normas-legales/277088-002-2019-ef-30).
- Fecha de contraste documental: 2026-12-05.
