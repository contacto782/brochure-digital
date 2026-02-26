# 🐛 Guía de Debugging - Botón de Idioma en Mobile

## ✅ Cambios Realizados

### 1. **contexts/LanguageContext.tsx**
- ✅ Agregados logs exhaustivos para rastrear cambios de idioma
- ✅ Separado `setLanguageState` interno del `setLanguage` expuesto
- ✅ Log de re-render del provider
- ✅ Detección automática de MOBILE vs DESKTOP

### 2. **components/Navbar.tsx**
- ✅ Agregado evento `onTouchEnd` además de `onClick` para mejor soporte mobile
- ✅ Agregados logs exhaustivos en `toggleLanguageMobile`
- ✅ Agregado `e.preventDefault()` y `e.stopPropagation()`
- ✅ Agregadas clases CSS específicas para mobile:
  - `touch-manipulation` - optimiza eventos táctiles
  - `WebkitTapHighlightColor` - feedback visual en iOS
  - `touchAction: 'manipulation'` - previene zoom en doble tap

### 3. **components/HeroSection.tsx**
- ✅ Agregado log para verificar re-render cuando cambia idioma

## 🔍 Cómo Debuguear en Mobile

### Opción 1: Chrome DevTools Remote (Android)

1. En tu Android, habilita "Depuración USB" en Opciones de Desarrollador
2. Conecta el celular por USB a tu computadora
3. En Chrome desktop, abre: `chrome://inspect/#devices`
4. Selecciona tu dispositivo y la página que quieres debuguear
5. Se abrirá DevTools con la consola del celular

### Opción 2: Safari Web Inspector (iOS)

1. En iPhone, ve a Ajustes → Safari → Avanzado → Activar "Inspector Web"
2. Conecta el iPhone por cable a tu Mac
3. En Safari de Mac, ve a Desarrollador → [Tu iPhone] → [Tu página]
4. Se abrirá el inspector con la consola del iPhone

### Opción 3: Usar eruda (consola móvil en pantalla)

Agrega temporalmente al inicio de `/App.tsx`:

```typescript
// Solo para debugging mobile
if (typeof window !== 'undefined' && /mobile/i.test(navigator.userAgent)) {
  import('eruda').then(eruda => eruda.default.init());
}
```

Esto mostrará una consola flotante en tu celular.

## 📋 Qué Buscar en los Logs

Cuando toques el botón de idioma en mobile, deberías ver en consola:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📱 [NAVBAR MOBILE] Button clicked!
🔍 Event type: click (o touchend)
📍 BEFORE - Current language: es
🎯 AFTER - Will change to: en
✅ setLanguage called successfully
🚪 Closing mobile menu...
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔄 [LanguageContext] LANGUAGE CHANGE REQUEST
📍 Current language: es
🎯 New language: en
📱 User Agent: MOBILE
⏰ Timestamp: [timestamp]
✅ Language state should be updated to: en
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🌍 [LanguageProvider] Re-rendering with language: en

🎬 [HeroSection] Rendering with language: en
```

## ⚠️ Problemas Posibles

### Problema 1: No ves los logs
**Causa**: La versión publicada no incluye los cambios recientes  
**Solución**: Necesitas hacer un nuevo deploy (ver sección siguiente)

### Problema 2: Ves los logs pero el idioma no cambia
**Causa**: Algún componente no está leyendo correctamente el contexto  
**Solución**: Verifica que todos los componentes usen `useLanguage()` y no tengan el idioma hardcodeado

### Problema 3: El botón no responde en mobile
**Causa**: Posible overlay bloqueando los eventos táctiles  
**Solución**: Verificar z-index y que no haya elementos con `pointer-events: all` encima

## 🚀 Cómo Publicar los Cambios

### Si usas Vercel:

```bash
# Opción 1: Deploy automático (si está conectado a GitHub)
git add .
git commit -m "Fix: Mejorado botón de idioma para mobile"
git push origin main

# Opción 2: Deploy manual
npx vercel --prod
```

### Si usas Netlify:

```bash
# Opción 1: Deploy automático (si está conectado a GitHub)
git add .
git commit -m "Fix: Mejorado botón de idioma para mobile"
git push origin main

# Opción 2: Deploy manual
npm run build
npx netlify deploy --prod
```

### Si usas otro hosting:

```bash
# Generar build de producción
npm run build

# Subir la carpeta dist/ o build/ a tu servidor
```

## ✅ Checklist Final

- [ ] Código modificado y guardado
- [ ] Build de producción generado (`npm run build`)
- [ ] Deploy realizado a producción
- [ ] Esperado 2-5 minutos para propagación de CDN
- [ ] Abierto en mobile con cache limpio (modo incógnito)
- [ ] DevTools mobile conectado para ver logs
- [ ] Botón de idioma presionado
- [ ] Logs aparecen en consola
- [ ] Textos cambian de ES a EN
- [ ] ✨ Todo funciona!

## 📞 Información de Contacto para Soporte

Si después de seguir esta guía el problema persiste, necesitaré saber:

1. ¿Qué logs ves en la consola mobile?
2. ¿El botón responde visualmente (escala, color) al tocarlo?
3. ¿Qué servicio de hosting estás usando?
4. ¿Cuánto tiempo pasó desde que hiciste el deploy?
5. ¿Estás probando en modo incógnito para evitar cache?
