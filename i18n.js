import * as Localization from "react-native-localize"
import en from './locales/en.json'
import es from './locales/es.json'
import fr from './locales/fr.json'
import hi from './locales/hi.json'
import i18next from "i18next"
import { initReactI18next } from "react-i18next"

const resource={
    en:{translation:en},
    es:{translation:es},
    fr:{translation:fr},
    hi:{translation:hi}
}

const languageDetector={
    type:'languageDetector',
    async:true,
    detect:(callBack)=>{
        const bestLanguage=Localization.findBestLanguageTag(
            Object.keys(resource)
        )
        callBack(bestLanguage?.languageTag || 'en')
    },

    init: ()=>{},

    cacheUserLanguage:()=>{}

}

i18next.use(languageDetector).use(initReactI18next).init({
    compatibilityJSON:'v3',
    fallbackLng:'en',
    resources: resource,
    interpolation:{
        escapeValue:false
    }
})

export default i18next;