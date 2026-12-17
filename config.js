/* Conexión con la nube (Supabase). La clave «publishable» es pública por diseño:
   las reglas de la base de datos hacen que cada persona solo vea sus propios datos. */
window.MAPETITO_CLOUD = {
  url: 'https://hhcbuparhntgkiajhere.supabase.co',
  key: 'sb_publishable_ySwRIfjUq5I29QPOvwfLow_cmiSiMka',
  providers: ['apple', 'google'],  // botones de acceso con Apple y Google
  appleClientId: 'com.anxelacf.bocado',  // bundle id de la app de iPhone
  appRedirect: 'mapetito://login',  // vuelta a la app tras entrar con Google
  shareUrl: 'https://anxelacf.github.io/bocado/',  // enlace al compartir un sitio
  appStoreUrl: '',  // poner aquí el enlace de la App Store cuando esté publicada
  appleMapsToken: '',  // token de Apple Maps (MapKit JS) de developer.apple.com: el mapa de fondo, gratis
  gmapsKey: 'AIzaSyCWjsdf4-b_xYdVGXPNooNtp9MhKu8FD1s',  // clave de Google para los datos de los locales (fotos, horarios, reseñas); ya no pinta el mapa
};
