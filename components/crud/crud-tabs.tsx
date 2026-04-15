import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useState } from 'react'

type Tabs = Record<
   string,
   {
      label: string
      component: React.ReactElement
      disabled?: boolean
      hidden?: boolean
   }
>

interface CrudTabsProps {
   tabs: Tabs
}

const CrudTabs = ({ tabs }: CrudTabsProps) => {
   const firstTab = Object.keys(tabs)[0]

   const [mountedTabs, setMountedTabs] = useState<Set<string>>(
      new Set([firstTab])
   )
   const [currentTab, setCurrentTab] = useState<string>(firstTab)

   const handleTabChange = (value: string) => {
      setMountedTabs((prev) => {
         const updated = new Set(prev)
         updated.add(value)
         return updated
      })

      setCurrentTab(value)
   }

   return (
      <Tabs value={currentTab} onValueChange={handleTabChange}>
         <TabsList className=" h-auto w-full flex-wrap justify-start gap-y-1">
            {Object.keys(tabs).map((key, idx) => {
               return (
                  !tabs[key].hidden && (
                     <TabsTrigger
                        disabled={tabs[key].disabled}
                        key={idx}
                        className="px-4"
                        value={key}
                     >
                        {tabs[key].label}
                     </TabsTrigger>
                  )
               )
            })}
         </TabsList>
         {Object.keys(tabs).map((key, idx) => (
            <TabsContent
               forceMount={mountedTabs.has(key) ? true : undefined}
               className="mt-1 data-[state=inactive]:hidden"
               key={idx}
               value={key}
            >
               <Card className="rounded-md">
                  <CardContent className="pt-6">
                     {!tabs[key].disabled &&
                        !tabs[key].hidden &&
                        tabs[key].component}
                  </CardContent>
               </Card>
            </TabsContent>
         ))}
      </Tabs>
   )
}

export { CrudTabs }
export type { Tabs }
