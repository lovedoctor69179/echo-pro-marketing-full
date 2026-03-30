/**
 * Bilingual Label System (EN/ES)
 * Centralized localization for all UI strings
 */

export const labels = {
  // Navigation
  nav: {
    dashboard: { en: 'Dashboard', es: 'Panel de Control' },
    chat: { en: 'Chat', es: 'Chat' },
    gallery: { en: 'Gallery', es: 'Galería' },
    reports: { en: 'Reports', es: 'Reportes' },
    settings: { en: 'Settings', es: 'Configuración' },
    logout: { en: 'Logout', es: 'Cerrar Sesión' },
  },

  // Authentication
  auth: {
    login: { en: 'Login', es: 'Iniciar Sesión' },
    signup: { en: 'Sign Up', es: 'Registrarse' },
    email: { en: 'Email', es: 'Correo Electrónico' },
    password: { en: 'Password', es: 'Contraseña' },
    forgotPassword: { en: 'Forgot Password?', es: '¿Olvidó su contraseña?' },
    noAccount: { en: "Don't have an account?", es: '¿No tiene una cuenta?' },
    haveAccount: { en: 'Already have an account?', es: '¿Ya tiene una cuenta?' },
  },

  // Persona Engine
  persona: {
    platform: { en: 'Platform', es: 'Plataforma' },
    agentMode: { en: 'Agent Mode', es: 'Modo de Agente' },
    brandVoice: { en: 'Brand Voice', es: 'Voz de Marca' },
    selectPlatform: { en: 'Select a platform', es: 'Seleccione una plataforma' },
    selectMode: { en: 'Select an agent mode', es: 'Seleccione un modo de agente' },
    enterVoice: { en: 'Describe your brand voice', es: 'Describa su voz de marca' },
  },

  // Platforms
  platforms: {
    youtube: { en: 'YouTube', es: 'YouTube' },
    instagram: { en: 'Instagram', es: 'Instagram' },
    tiktok: { en: 'TikTok', es: 'TikTok' },
    linkedin: { en: 'LinkedIn', es: 'LinkedIn' },
    twitter: { en: 'Twitter', es: 'Twitter' },
    twitch: { en: 'Twitch', es: 'Twitch' },
  },

  // Agent Modes
  modes: {
    strategist: { en: 'Marketing Strategist', es: 'Estratega de Marketing' },
    scriptWriter: { en: 'Script Writer', es: 'Escritor de Guiones' },
    seoSpecialist: { en: 'SEO Specialist', es: 'Especialista en SEO' },
  },

  // Chat
  chat: {
    placeholder: { en: 'Ask your strategist...', es: 'Pregúntale a tu estratega...' },
    send: { en: 'Send', es: 'Enviar' },
    generating: { en: 'Generating...', es: 'Generando...' },
    error: { en: 'Error generating response', es: 'Error al generar respuesta' },
    noMessages: { en: 'No messages yet', es: 'Sin mensajes aún' },
  },

  // Image Generation
  image: {
    generate: { en: 'Generate Image', es: 'Generar Imagen' },
    prompt: { en: 'Image prompt', es: 'Descripción de imagen' },
    generating: { en: 'Creating image...', es: 'Creando imagen...' },
    error: { en: 'Error generating image', es: 'Error al generar imagen' },
    download: { en: 'Download', es: 'Descargar' },
  },

  // Credits & Billing
  credits: {
    balance: { en: 'Credit Balance', es: 'Saldo de Créditos' },
    used: { en: 'Used', es: 'Usado' },
    remaining: { en: 'Remaining', es: 'Restante' },
    tier: { en: 'Tier', es: 'Plan' },
    buyCredits: { en: 'Buy Credits', es: 'Comprar Créditos' },
    upgrade: { en: 'Upgrade Plan', es: 'Mejorar Plan' },
  },

  // Tiers
  tiers: {
    starter: { en: 'Starter', es: 'Inicial' },
    pro: { en: 'Pro', es: 'Pro' },
    enterprise: { en: 'Enterprise', es: 'Empresarial' },
  },

  // Reports & Export
  reports: {
    export: { en: 'Export Report', es: 'Exportar Reporte' },
    markdown: { en: 'Markdown', es: 'Markdown' },
    pdf: { en: 'PDF', es: 'PDF' },
    exportSuccess: { en: 'Report exported successfully', es: 'Reporte exportado exitosamente' },
    exportError: { en: 'Error exporting report', es: 'Error al exportar reporte' },
  },

  // Fiscal
  fiscal: {
    cost: { en: 'Cost', es: 'Costo' },
    tokens: { en: 'Tokens', es: 'Tokens' },
    inputTokens: { en: 'Input Tokens', es: 'Tokens de Entrada' },
    outputTokens: { en: 'Output Tokens', es: 'Tokens de Salida' },
    estimatedCost: { en: 'Estimated Cost', es: 'Costo Estimado' },
    totalCost: { en: 'Total Cost', es: 'Costo Total' },
  },

  // Settings
  settings: {
    language: { en: 'Language', es: 'Idioma' },
    theme: { en: 'Theme', es: 'Tema' },
    notifications: { en: 'Notifications', es: 'Notificaciones' },
    privacy: { en: 'Privacy', es: 'Privacidad' },
    save: { en: 'Save', es: 'Guardar' },
    saved: { en: 'Saved successfully', es: 'Guardado exitosamente' },
  },

  // Errors
  errors: {
    unauthorized: { en: 'Unauthorized', es: 'No autorizado' },
    notFound: { en: 'Not found', es: 'No encontrado' },
    serverError: { en: 'Server error', es: 'Error del servidor' },
    networkError: { en: 'Network error', es: 'Error de red' },
    insufficientCredits: { en: 'Insufficient credits', es: 'Créditos insuficientes' },
  },

  // Success Messages
  success: {
    saved: { en: 'Saved successfully', es: 'Guardado exitosamente' },
    created: { en: 'Created successfully', es: 'Creado exitosamente' },
    deleted: { en: 'Deleted successfully', es: 'Eliminado exitosamente' },
    updated: { en: 'Updated successfully', es: 'Actualizado exitosamente' },
  },
}

export type Labels = typeof labels
export type Language = 'en' | 'es'
