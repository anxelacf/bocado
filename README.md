# Mapetito · tu mapa de sitios para comer

App web instalable (PWA) para guardar restaurantes, bares y sitios de desayuno en un mapa: etiquetas por barrio, tipo de comida y momento, filtros, fotos, comentarios, recomendaciones de influencers, visitas con tickets y modo Google Maps opcional.

Abre la web publicada en GitHub Pages y añádela a la pantalla de inicio:
- iPhone (Safari): Compartir → Añadir a pantalla de inicio.
- Android (Chrome): menú ⋮ → Instalar aplicación.

Inicia sesión con tu correo (Guardados → icono de la nube) y tus sitios, notas y fotos se guardan en la nube (Supabase) y aparecen en todos tus dispositivos. Sin iniciar sesión, todo se queda solo en el dispositivo.

Para activar la nube: crea un proyecto en Supabase, ejecuta `supabase/configurar.sql` en su SQL Editor y pon la URL y la clave publishable en `config.js`.
