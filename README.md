# Gym en familia

App web para que cada persona de la familia tenga su rutina de fuerza, registre sus sesiones y vea su progreso. Las reglas vienen del documento "Base de conocimiento: app de gimnasio familiar".

## Archivos
- `index.html`: estructura y estilos.
- `app.js`: pantallas, biblioteca de ejercicios, generador de rutina y reglas de progresión.
- `store.js`: inicio de sesión y guardado en Supabase.
- `config.js`: dirección del proyecto y clave publishable de Supabase (pública por diseño).
- `schema.sql`: tabla y reglas de seguridad (RLS). Se ejecuta una vez en Supabase.

## Puesta en marcha
1. En Supabase, SQL Editor: pegar `schema.sql` y ejecutar.
2. En Supabase, Authentication > URL Configuration: poner la dirección de GitHub Pages en Site URL y en Redirect URLs.
3. En GitHub, Settings > Pages: publicar desde la rama `main`, carpeta raíz.

## Avisos
- No reemplaza al médico. El trabajo de un hombro lesionado depende de lo que autorice su médico o fisioterapeuta.
- Las imágenes se cargan desde el proyecto free-exercise-db. Sus datos son de dominio público, pero las imágenes no están bajo esa licencia: revisar antes de un uso comercial.
- `img/`: bird dog, equilibrio en un pie y elíptica. [Exercise data by RepDB (repdb.co)](https://repdb.co). Uso libre dentro de la app con este crédito; no se pueden usar como referencia para una IA generativa ni republicar como colección.
