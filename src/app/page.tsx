'use client'

import { useLanguage } from '@/hooks/useNexusLabels'
import { useState } from 'react'

export default function Home() {
  const { language, toggleLanguage, t } = useLanguage()
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">EP</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Echo Pro</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition-colors"
            >
              🌐 {language.toUpperCase()}
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            >
              {t('auth.login')}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            {language === 'en' 
              ? 'AI-Powered Marketing Strategy Platform'
              : 'Plataforma de Estrategia de Marketing Impulsada por IA'
            }
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Generate high-converting content strategies, scripts, and visuals with our bilingual AI agents.'
              : 'Genera estrategias de contenido, guiones y elementos visuales con nuestros agentes de IA bilingües.'
            }
          </p>
          <button
            onClick={() => setIsLoading(true)}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
          >
            {t('auth.signup')}
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: '🌐',
              title: language === 'en' ? 'Bilingual AI' : 'IA Bilingüe',
              desc: language === 'en' 
                ? 'English and Spanish personas with distinct tones'
                : 'Personas en inglés y español con tonos distintos'
            },
            {
              icon: '🎨',
              title: language === 'en' ? 'Image Generation' : 'Generación de Imágenes',
              desc: language === 'en'
                ? 'Create thumbnails and graphics with DALL-E 3'
                : 'Crea miniaturas y gráficos con DALL-E 3'
            },
            {
              icon: '💰',
              title: language === 'en' ? 'Credit System' : 'Sistema de Créditos',
              desc: language === 'en'
                ? 'Transparent pricing with flexible subscription tiers'
                : 'Precios transparentes con planes de suscripción flexibles'
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg bg-slate-800 border border-slate-700 hover:border-blue-500 transition-colors"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center p-12 rounded-lg bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30">
          <h3 className="text-2xl font-bold text-white mb-4">
            {language === 'en' ? 'Ready to transform your marketing?' : '¿Listo para transformar tu marketing?'}
          </h3>
          <p className="text-slate-300 mb-6">
            {language === 'en'
              ? 'Join thousands of creators and marketers using Echo Pro.'
              : 'Únete a miles de creadores y especialistas en marketing que usan Echo Pro.'
            }
          </p>
          <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
            {t('auth.signup')}
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-slate-400">
          <p>&copy; 2026 Echo Pro Marketing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
