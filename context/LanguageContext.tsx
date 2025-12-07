'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { dictionary, Language, Dictionary } from '@/lib/dictionary'

interface LanguageContextType {
    language: Language
    dict: Dictionary
    toggleLanguage: () => void
    setLanguage: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>('ar')

    useEffect(() => {
        // Check localStorage or default to 'ar'
        const savedLang = localStorage.getItem('language') as Language
        if (savedLang) {
            setLanguageState(savedLang)
        }
    }, [])

    useEffect(() => {
        // Update document dir and lang attributes
        document.documentElement.lang = language
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
        localStorage.setItem('language', language)
    }, [language])

    const toggleLanguage = () => {
        setLanguageState((prev) => (prev === 'ar' ? 'en' : 'ar'))
    }

    const setLanguage = (lang: Language) => {
        setLanguageState(lang)
    }

    return (
        <LanguageContext.Provider
            value={{
                language,
                dict: dictionary[language],
                toggleLanguage,
                setLanguage,
            }}
        >
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}
