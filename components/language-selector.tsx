import CustomTooltip from '@/components/ui/custom/custom-tooltip'
import { cn } from '@/lib/utils'
import { BR, ES, US } from 'country-flag-icons/react/3x2'
import { HTMLAttributes } from 'react'

export const languages = ['pt', 'en', 'es'] as const
export type Language = (typeof languages)[number]

interface LanguageSelectorProps
   extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
   language: Language
   setLanguage: (language: Language) => void
}

export function LanguageSelector({
   className,
   language,
   setLanguage,
   ...props
}: LanguageSelectorProps) {
   return (
      <div className={cn('flex items-center gap-3', className)} {...props}>
         <CustomTooltip title="Português">
            <div>
               <BR
                  className={cn('h-4 w-4 cursor-pointer transition-all', {
                     'scale-[1.5]': language === 'pt',
                     'opacity-30 hover:opacity-100': language !== 'pt',
                  })}
                  onClick={() => setLanguage('pt')}
               />
            </div>
         </CustomTooltip>

         <CustomTooltip title="Inglês">
            <div>
               <US
                  className={cn('h-4 w-4 cursor-pointer transition-all', {
                     'scale-[1.2]': language === 'en',
                     'opacity-30 hover:opacity-100': language !== 'en',
                  })}
                  onClick={() => setLanguage('en')}
               />
            </div>
         </CustomTooltip>

         <CustomTooltip title="Espanhol">
            <div>
               <ES
                  className={cn('h-4 w-4 cursor-pointer transition-all', {
                     'scale-[1.2]': language === 'es',
                     'opacity-30 hover:opacity-100': language !== 'es',
                  })}
                  onClick={() => setLanguage('es')}
               />
            </div>
         </CustomTooltip>
      </div>
   )
}
