import { FormControl } from '@/components/ui/form'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldFile } from '../../types'
import { FileRejection, useDropzone } from 'react-dropzone'
import { Loader2, Trash2Icon, Upload } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUploadFile } from '../../hooks/use-upload-file'
import { Button } from '@/components/ui/button'
import Environment from '@/config/env'
import { useToast } from '@/hooks/use-toast'
import { ImageCropDialog } from '../image-crop-dialog'
import { useState } from 'react'
import { PhotoProvider, PhotoView } from 'react-photo-view'
import 'react-photo-view/dist/react-photo-view.css'
import { useCrudForm } from '../crud/crud-form.context'

interface InputFileProps {
   field: FieldFile
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   route: string
   name: string
   container?: string
}

const InputFile = ({ field, props, route, name, container }: InputFileProps) => {
   const config = field.config
   const { value, onChange } = props

   const { uploadFile, isUploading } = useUploadFile(container ?? route)
   const { toast } = useToast()
   const { language } = useCrudForm()

   const [isCropping, setIsCropping] = useState(false)
   const [croppedFile, setCroppedFile] = useState<File | null>(null)

   const persistUpload = (response: string | null) => {
      if (!config.multilanguage) {
         onChange(response)
         return
      }

      let translations: Record<string, string | null> = {}

      try {
         if (value) {
            translations = JSON.parse(value)
         }
      } catch (error) {
         if (value) {
            translations = { [language]: value }
         }
      }

      const newTranslations: Record<string, string | null> = {
         ...translations,
         [language]: response?.trim() === '' ? null : response,
      }

      onChange(JSON.stringify(newTranslations))
   }

   const onDrop = async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) {
         toast({
            title: 'Erro ao fazer upload do arquivo.',
            description: 'Por favor, selecione um arquivo válido.',
            variant: 'danger',
         })
         return
      }
      if (config.crop) {
         setIsCropping(true)
         setCroppedFile(acceptedFiles[0])
         return
      }
      const response = await uploadFile(acceptedFiles[0])
      persistUpload(response)
   }

   const onCrop = async (croppedImageFile: File) => {
      setIsCropping(false)
      const response = await uploadFile(croppedImageFile)
      persistUpload(response)
   }

   const handleRemove = () => {
      if (!config.multilanguage || !value) {
         onChange(null)
         return
      }

      try {
         const parsedValue = JSON.parse(value)
         delete parsedValue[language]
         onChange(JSON.stringify(parsedValue))
      } catch (error) {
         onChange(null)
      }
   }

   const getInputPlaceholder = () => {
      if (isDragActive) {
         return 'Solte o arquivo aqui para fazer upload'
      }
      if (isUploading) {
         return 'Fazendo upload do arquivo, aguarde...'
      }
      return config.placeholder ?? 'Selecione um arquivo'
   }

   const getPlainValue = () => {
      const fieldIsMultilanguage = field.config.multilanguage
      if (!value || !fieldIsMultilanguage) return value

      try {
         const returnValue = JSON.parse(value)
         return returnValue[language] ?? null
      } catch (_error) {
         return value
      }
   }

   const plainValue = getPlainValue()

   const onDropRejected = (rejections: FileRejection[]) => {
      const tooLarge = rejections.some((rejection) =>
         rejection.errors.some((error) => error.code === 'file-too-large')
      )
      if (tooLarge && config.maxSize) {
         toast({
            title: 'Arquivo muito grande',
            description: `O arquivo excede o tamanho máximo de ${Math.round(config.maxSize / 1024 / 1024)}MB.`,
            variant: 'danger',
         })
      }
   }

   const { getRootProps, getInputProps, isDragActive } = useDropzone({
      onDrop,
      onDropRejected,
      multiple: false,
      disabled: config.disabled || isUploading || plainValue !== null,
      accept: {
         ...config.acceptedFiles,
      },
      maxSize: config.maxSize,
   })

   const isPreviewImage =
      plainValue?.includes('.png') ||
      plainValue?.includes('.jpg') ||
      plainValue?.includes('.jpeg') ||
      plainValue?.includes('.gif') ||
      plainValue?.includes('.webp') ||
      plainValue?.includes('.svg') ||
      plainValue?.includes('.ico') ||
      plainValue?.includes('.bmp') ||
      plainValue?.includes('.tiff') ||
      plainValue?.includes('.avif')

   const previewSrc =
      isPreviewImage && plainValue
         ? `${Environment.VITE_STORAGE_URL}/${container ?? route}/${plainValue}`
         : null

   return (
      <>
         <ImageCropDialog
            open={isCropping}
            setOpen={setIsCropping}
            file={croppedFile}
            onCrop={onCrop}
            maxImageSize={config.maxSize}
            {...config.crop}
         />
         <div {...getRootProps()}>
            {previewSrc && (
               <PhotoProvider>
                  <div className="flex h-40 w-full items-center justify-center rounded-t-md border-l border-r border-t border-gray-200 p-1">
                     <PhotoView src={previewSrc}>
                        <img
                           className="max-h-full max-w-full cursor-zoom-in rounded-sm"
                           src={previewSrc}
                           alt=""
                        />
                     </PhotoView>
                  </div>
               </PhotoProvider>
            )}
            <div
               className={cn(
                  'relative flex h-9 w-full min-w-0 cursor-pointer items-center rounded-md border border-input bg-transparent px-3 py-1 pr-10 text-base shadow-sm md:text-sm',
                  !plainValue && 'text-muted-foreground',
                  config.disabled && 'bg-neutral-50',
                  isDragActive
                     ? 'border-2 border-dashed border-blue-500 bg-blue-50'
                     : plainValue
                       ? 'bg-gray-50'
                       : 'hover:bg-neutral-50'
               )}
               data-testid={`form-input-${name}`}
            >
               <span className="truncate">{plainValue ?? getInputPlaceholder()}</span>
               <div className="top-0.3 absolute right-0.5 h-8 w-8">
                  {isUploading && (
                     <div className="flex h-full items-center justify-center ">
                        <Loader2 className="w-5 animate-spin" />
                     </div>
                  )}

                  {!isUploading && !isCropping && !plainValue && (
                     <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-none bg-transparent shadow-none"
                     >
                        <Upload />
                     </Button>
                  )}

                  {!isUploading && !isCropping && plainValue && !config.disabled && (
                     <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-none bg-transparent shadow-none"
                        onClick={(event) => {
                           event.preventDefault()
                           event.stopPropagation()
                           handleRemove()
                        }}
                     >
                        <Trash2Icon />
                     </Button>
                  )}
               </div>
            </div>
            <FormControl>
               <input {...getInputProps()} />
            </FormControl>
         </div>
      </>
   )
}

InputFile.displayName = 'InputFile'

export { InputFile }
