import { Button } from '@/components/ui/button'
import {
   Dialog,
   DialogClose,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog'
import {
   ImageCrop,
   ImageCropApply,
   ImageCropContent,
} from '@/components/ui/image-crop'

interface ImageCropDialogProps {
   open: boolean
   file: File | null
   onCrop: (file: File) => void
   setOpen: (open: boolean) => void
   aspect?: 'square' | 'landscape' | 'portrait' | 'circular' | number
   locked?: boolean
   maxImageSize?: number
}

export const ImageCropDialog = ({
   open,
   setOpen,
   file,
   onCrop,
   aspect,
   locked,
   maxImageSize,
}: ImageCropDialogProps) => {
   if (!file) return null

   const onCropFile = async (croppedImage: string) => {
      const blobImage = await fetch(croppedImage).then((res) => res.blob())
      onCrop(new File([blobImage], file.name, { type: blobImage.type }))
   }

   const getAspect = () => {
      if (typeof aspect === 'number') return aspect
      if (aspect === 'square') return 1
      if (aspect === 'landscape') return 16 / 9
      if (aspect === 'portrait') return 9 / 16
      if (aspect === 'circular') return 1
      return undefined
   }

   return (
      <Dialog open={open} onOpenChange={setOpen}>
         <DialogContent className="max-w-2xl">
            <ImageCrop
               file={file}
               onCrop={onCropFile}
               aspect={getAspect()}
               circularCrop={aspect === 'circular'}
               locked={locked}
               maxImageSize={maxImageSize}
               minHeight={32}
               minWidth={32}
               keepSelection
            >
               <DialogHeader>
                  <DialogTitle>Cortar imagem</DialogTitle>
                  <DialogDescription>
                     Selecione a área da imagem que você deseja cortar.
                  </DialogDescription>
               </DialogHeader>
               <div className="flex w-full justify-center bg-muted">
                  <ImageCropContent />
               </div>
               <DialogFooter>
                  <DialogClose asChild>
                     <Button variant="outline">Cancelar</Button>
                  </DialogClose>
                  <ImageCropApply asChild>
                     <Button>Salvar</Button>
                  </ImageCropApply>
               </DialogFooter>
            </ImageCrop>
         </DialogContent>
      </Dialog>
   )
}
