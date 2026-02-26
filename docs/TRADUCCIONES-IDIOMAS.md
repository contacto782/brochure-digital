# Guía de traducciones (Español / Inglés)

Este documento explica **dónde** se gestionan los textos en español e inglés, **cómo** modificarlos y si los cambios en un idioma se reflejan automáticamente en el otro.

---

## 1. ¿Dónde se hace la traducción?

### Archivo principal (recomendado para la mayoría de textos)

**Ruta:** `src/utils/translations.ts`

Ahí están definidos **todos los textos** del brochure en dos bloques:

- **`es`** → textos en español  
- **`en`** → textos en inglés  

Cada bloque tiene las mismas “secciones” con la misma estructura, por ejemplo:

- `hero` – Hero / portada  
- `whatWeDo` – ¿Qué hacemos?  
- `purpose` – ¿Para qué lo hacemos?  
- `services` – Servicios  
- `about` – Sobre nosotros  
- `metrics` – Estadísticas  
- `methodology` – Ecosistema Digital / metodología  
- `funnel` – Proceso de selección  
- `clients` – Clientes  
- `stories` – Historias de impacto  
- `team` – Equipo  
- `footer` – Pie de página  

Para **cambiar un texto en inglés**, edita el objeto **`en`** en `src/utils/translations.ts` en la sección y clave correspondiente (por ejemplo `en.hero.title`, `en.services.items[0].description`, etc.).

---

## 2. ¿Si cambio un texto en español, se cambia solo en inglés?

**No.** Las traducciones **no** se sincronizan solas.

- Lo que cambies en **`es`** en `translations.ts` solo afecta la versión en **español**.
- Lo que cambies en **`en`** solo afecta la versión en **inglés**.

Si quieres que un mismo “concepto” esté actualizado en ambos idiomas, debes:

1. Editar la parte correspondiente en **`es`** (por ejemplo `es.hero.title`).
2. Editar la parte correspondiente en **`en`** (por ejemplo `en.hero.title`).

No hay traducción automática; cada idioma se edita **manualmente** en su propio bloque.

---

## 3. Pasos para cambiar textos (resumen)

### Para cambiar textos que están en `translations.ts`

1. Abrir **`src/utils/translations.ts`**.
2. Localizar la sección (por ejemplo `hero`, `services`, `team`, etc.).
3. Para **español**: editar dentro de `translations.es.<sección>.<clave>`.
4. Para **inglés**: editar dentro de `translations.en.<sección>.<clave>` (misma estructura).
5. Guardar y revisar en la app (cambiando el idioma con el selector ES | EN).

### Para cambiar textos que están en componentes (ver sección 4)

- Esos textos están **repartidos** en varios archivos `.tsx`.  
- Hay que buscar en cada componente el `language === 'es' ? '...' : '...'` y editar las dos cadenas (español e inglés) en ese mismo archivo.  
- Opcional: para mantener todo centralizado, se pueden mover esos textos a `translations.ts` y usar `translations[language]....` en el componente.

---

## 4. Textos que NO están en `translations.ts` (hardcodeados en componentes)

Estos textos están escritos **directamente** en los componentes. Para cambiarlos hay que editar el archivo indicado; si solo cambias español, el inglés no se actualiza solo.

| Dónde está | Archivo | Qué textos |
|------------|---------|------------|
| Hero, botón CTA | `src/components/HeroSection.tsx` | "Descubre cómo lo hacemos" / "Discover how we do it" (y título hero con markup) |
| Navegación lateral | `src/components/SideNavigation.tsx` | Labels del menú: "¿Qué hacemos?", "Servicios", "Sobre nosotros", etc. |
| Barra superior | `src/components/Navbar.tsx` | Items del menú, "Contáctanos", "Idioma", "Contact Us" |
| Pantalla inicial | `src/components/SplashScreen.tsx` | "Selecciona tu idioma para continuar" / "Select your language to continue" |
| Modal de contacto | `src/components/ContactModal.tsx` | "Formulario", placeholders (nombre, empresa, teléfono, mensaje), "Enviar mensaje", textos del checkbox de privacidad, etc. |
| Footer | `src/components/FooterSection.tsx` | "Contáctanos" / "Contact us" (botón principal), "Política de privacidad" |
| Historias de impacto | `src/components/ImpactStoriesSection.tsx` | "Casos de éxito" / "Case Study", "Proyecto" / "Project", "Resultados" / "Results" |
| Servicios (algunos ítems) | `src/components/ServicesSection.tsx` | Títulos/descripciones de servicios extra (IT & Digital Recruitment, AI Training, etc.) y títulos de sección |
| Sobre nosotros (algunas tarjetas) | `src/components/AboutSection.tsx` | Descripciones alternativas en algunas cards |
| Equipo | `src/components/TeamSection.tsx` | "Ver más" / "View more", "Cerrar" / "Close" |
| Metodología (versión nueva) | `src/components/MethodologySection_new.tsx` | Varios párrafos largos por paso (es/en inline) |
| Política de privacidad | `src/components/PrivacyPolicyPage.tsx` | Toda la página: título, párrafos, listas, etc. (objeto `content` con `es` y `en` dentro del mismo archivo) |

Para **modificar textos en inglés** de esta tabla: abre el archivo, busca el ternario `language === 'es' ? '...' : '...'` (o el objeto `content` en `PrivacyPolicyPage.tsx`) y cambia la parte correspondiente al inglés.

---

## 5. Mapa rápido: sección del brochure → dónde editar

| Sección en la web | Archivo de traducciones / componente |
|-------------------|--------------------------------------|
| Hero (titular + botón) | `translations.ts` → `hero` + textos en `HeroSection.tsx` |
| ¿Qué hacemos? | `translations.ts` → `whatWeDo` |
| Servicios | `translations.ts` → `services` + overrides en `ServicesSection.tsx` |
| Sobre nosotros | `translations.ts` → `about` + overrides en `AboutSection.tsx` |
| Estadísticas | `translations.ts` → `metrics` |
| Ecosistema Digital / Metodología | `translations.ts` → `methodology` + `MethodologySection_new.tsx` si se usa |
| Proceso de selección | `translations.ts` → `funnel` |
| Clientes | `translations.ts` → `clients` |
| Historias de impacto | `translations.ts` → `stories` + labels en `ImpactStoriesSection.tsx` |
| Equipo | `translations.ts` → `team` + "Ver más"/"Cerrar" en `TeamSection.tsx` |
| Footer | `translations.ts` → `footer` + botón "Contáctanos" y "Política de privacidad" en `FooterSection.tsx` |
| Menús (navbar + lateral) | `Navbar.tsx`, `SideNavigation.tsx` |
| Splash / idioma | `SplashScreen.tsx` |
| Formulario de contacto | `ContactModal.tsx` |
| Política de privacidad | `PrivacyPolicyPage.tsx` (objeto `content` con `es` y `en`) |

---

## 6. Resumen para el futuro

- **Cambiar solo inglés:**  
  - Si el texto está en `translations.ts` → editar solo el bloque **`en`** en la sección correspondiente.  
  - Si está en un componente → editar en ese componente la parte que corresponde a inglés en el ternario o en `content.en`.

- **Cambiar solo español:**  
  - Mismo criterio: editar **`es`** en `translations.ts` o la parte en español en el componente.

- **Mantener ambos idiomas al día:**  
  - Cada vez que cambies un texto en un idioma, revisar y actualizar a mano el otro idioma en el **mismo lugar** (`translations.ts` o el mismo componente). No hay sincronización automática.

- **Recomendación:**  
  - Para nuevos textos, preferir añadirlos en `translations.ts` (en `es` y `en`) y usar `translations[language]....` en el componente, así todo queda en un solo archivo y es más fácil mantener español e inglés.
