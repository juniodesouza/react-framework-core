# Campo File

O campo `file` permite upload de arquivos com suporte a preview de imagens, recorte e validação de tipos de arquivo.

## Configuração Básica

```ts
avatar: {
   label: 'Avatar',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: false,
      size: 6,
      placeholder: 'Selecione uma imagem',
      acceptedFiles: {
         'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
      }
   }
}
```

## Propriedades Disponíveis

### Propriedades Básicas (herdadas de FieldConfig)

- **`edit`** (obrigatório): Define se o campo é exibido no formulário
- **`list`** (obrigatório): Define se o campo é exibido na listagem
- **`filter`** (opcional): Define se o campo é exibido no filtro
- **`size`** (opcional): Define o tamanho do campo no formulário (1-12)
- **`disabled`** (opcional): Define se o campo está desabilitado

> **Nota**: Todas as propriedades de `FieldConfig` são herdadas pelo `FileConfig`, permitindo controle completo sobre a exibição e comportamento do campo em diferentes contextos da aplicação.

### Propriedades Específicas do File

- **`require`** (obrigatório): Define se o campo é obrigatório
- **`placeholder`** (opcional): Texto exibido quando nenhum arquivo está selecionado
- **`acceptedFiles`** (opcional): Define os tipos de arquivo aceitos
- **`crop`** (opcional): Configura o recorte de imagem antes do upload

### Tipos de Arquivo Aceitos

O `acceptedFiles` é um objeto onde a chave é o tipo MIME e o valor é um array de extensões:

```ts
acceptedFiles: {
   'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.ico', '.bmp', '.tiff'],
   'application/pdf': ['.pdf'],
   'text/plain': ['.txt'],
   'application/msword': ['.doc'],
   'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
}
```

## Exemplos Práticos

### Upload de Imagem com Recorte

```ts
profileImage: {
   label: 'Foto de Perfil',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: true,
      size: 6,
      placeholder: 'Selecione uma foto',
      acceptedFiles: {
         'image/*': ['.png', '.jpg', '.jpeg']
      },
      crop: {
         aspect: 'square'
      }
   }
}
```

### Upload de Documento PDF

```ts
document: {
   label: 'Documento',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: true,
      size: 8,
      placeholder: 'Selecione um documento PDF',
      acceptedFiles: {
         'application/pdf': ['.pdf']
      }
   }
}
```

### Upload de Múltiplos Tipos

```ts
attachment: {
   label: 'Anexo',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: false,
      size: 8,
      placeholder: 'Selecione um arquivo',
      acceptedFiles: {
         'image/*': ['.png', '.jpg', '.jpeg'],
         'application/pdf': ['.pdf'],
         'text/plain': ['.txt'],
         'application/msword': ['.doc'],
         'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
      }
   }
}
```

### Logo da Empresa

```ts
companyLogo: {
   label: 'Logo da Empresa',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: false,
      size: 4,
      placeholder: 'Selecione o logo',
      acceptedFiles: {
         'image/*': ['.png', '.jpg', '.jpeg', '.svg']
      },
      crop: {
         aspect: 'square'
      }
   }
}
```

### Certificado Digital

```ts
certificate: {
   label: 'Certificado Digital',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: true,
      size: 8,
      placeholder: 'Selecione o certificado',
      acceptedFiles: {
         'application/x-pkcs12': ['.p12', '.pfx'],
         'application/x-x509-ca-cert': ['.crt', '.cer']
      }
   }
}
```

### Arquivo de Configuração

```ts
configFile: {
   label: 'Arquivo de Configuração',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: false,
      size: 8,
      placeholder: 'Selecione o arquivo de configuração',
      acceptedFiles: {
         'application/json': ['.json'],
         'text/plain': ['.txt', '.conf', '.cfg'],
         'application/xml': ['.xml']
      }
   }
}
```

### Thumbnail de Vídeo (Portrait)

```ts
videoThumbnail: {
   label: 'Thumbnail do Vídeo',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: true,
      size: 6,
      placeholder: 'Selecione uma thumbnail',
      acceptedFiles: {
         'image/*': ['.png', '.jpg', '.jpeg']
      },
      crop: {
         aspect: 'portrait'
      }
   }
}
```

### Campo Desabilitado

```ts
readonlyDocument: {
   label: 'Documento (Somente Leitura)',
   type: 'file',
   config: {
      edit: true,
      list: true,
      require: false,
      size: 8,
      disabled: true,
      placeholder: 'Documento não pode ser alterado',
      acceptedFiles: {
         'application/pdf': ['.pdf']
      }
   }
}
```

### Campo com Filtro

```ts
searchableDocument: {
   label: 'Documento',
   type: 'file',
   config: {
      edit: true,
      list: true,
      filter: true,
      require: false,
      size: 8,
      placeholder: 'Selecione um documento',
      acceptedFiles: {
         'application/pdf': ['.pdf'],
         'application/msword': ['.doc'],
         'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
      }
   }
}
```

## Funcionalidades Avançadas

### Recorte de Imagem

A propriedade `crop` permite configurar o recorte de imagem antes do upload. Quando definida, o campo abre um dialog de recorte após a seleção da imagem:

```ts
bannerImage: {
   label: 'Imagem do Banner',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: true,
      size: 8,
      acceptedFiles: {
         'image/*': ['.png', '.jpg', '.jpeg']
      },
      crop: {
         aspect: 'landscape' // Define a proporção do recorte
      }
   }
}
```

#### Opções de Aspect Ratio

A propriedade `crop.aspect` define a proporção do recorte:

- **`'square'`**: Proporção 1:1 (quadrado)
- **`'landscape'`**: Proporção 16:9 (paisagem)
- **`'portrait'`**: Proporção 9:16 (retrato)
- **`'circular'`**: Recorte circular

```ts
// Exemplo com diferentes aspect ratios
avatar: {
   label: 'Avatar',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: true,
      size: 4,
      acceptedFiles: {
         'image/*': ['.png', '.jpg', '.jpeg']
      },
      crop: {
         aspect: 'circular' // Avatar circular
      }
   }
}

banner: {
   label: 'Banner',
   type: 'file',
   config: {
      edit: true,
      list: false,
      require: true,
      size: 8,
      acceptedFiles: {
         'image/*': ['.png', '.jpg', '.jpeg']
      },
      crop: {
         aspect: 'landscape' // Banner em paisagem
      }
   }
}
```

### Preview Automático

Para imagens, o preview é exibido automaticamente após o upload:

- **Imagens**: Preview com opção de remoção
- **Outros arquivos**: Nome do arquivo com ícone do tipo

### Drag & Drop

O campo suporta arrastar e soltar arquivos diretamente na área do campo.

## Comportamentos Especiais

### Validação de Tipo

- Apenas arquivos dos tipos especificados em `acceptedFiles` são aceitos
- A validação é feita tanto pela extensão quanto pelo tipo MIME

### Tamanho de Arquivo

- O framework pode ser configurado com limites de tamanho
- Arquivos muito grandes são rejeitados automaticamente

### Upload Automático

- O upload é feito automaticamente após a seleção/recorte
- O progresso do upload é exibido visualmente
- Em caso de erro, uma mensagem é exibida

### Remoção de Arquivo

- Botão para remover arquivo selecionado
- Confirmação antes da remoção

## Tipos MIME Comuns

### Imagens

```ts
'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.ico', '.bmp', '.tiff']
```

### Documentos

```ts
'application/pdf': ['.pdf']
'application/msword': ['.doc']
'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
'application/vnd.ms-excel': ['.xls']
'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
'application/vnd.ms-powerpoint': ['.ppt']
'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx']
```

### Texto

```ts
'text/plain': ['.txt']
'text/csv': ['.csv']
'application/json': ['.json']
'application/xml': ['.xml']
```

### Arquivos de Sistema

```ts
'application/zip': ['.zip']
'application/x-rar-compressed': ['.rar']
'application/x-7z-compressed': ['.7z']
```

### Certificados

```ts
'application/x-pkcs12': ['.p12', '.pfx']
'application/x-x509-ca-cert': ['.crt', '.cer']
'application/pkix-cert': ['.crt']
```

## Dicas de Uso

### Organização de Arquivos

- Use nomes descritivos para os campos
- Defina tipos de arquivo específicos para cada uso
- Considere o tamanho máximo dos arquivos

### Experiência do Usuário

- Sempre defina um `placeholder` descritivo
- Use `crop` com `aspect` apropriado para imagens que precisam de dimensões específicas
- Configure `size` adequado para o contexto do formulário
- Use `disabled: true` para campos somente leitura
- Configure `filter: true` para campos que precisam ser pesquisáveis na listagem
- Forneça feedback visual durante o upload

### Segurança

- Valide tipos de arquivo no backend também
- Implemente verificação de vírus para uploads
- Limite o tamanho dos arquivos

### Performance

- Comprima imagens automaticamente se necessário
- Use CDN para servir arquivos estáticos
- Implemente cache para previews

## Integração com APIs

O campo retorna a URL do arquivo após o upload bem-sucedido. Para exibir o arquivo na listagem, use formatadores:

```tsx
// No componente de listagem
setFieldFormatter('avatar', (value) => {
   if (!value) return <span className="text-gray-400">Sem foto</span>

   return (
      <img
         src={value}
         alt="Avatar"
         className="h-8 w-8 rounded-full object-cover"
      />
   )
})
```

## Tratamento de Erros

O campo trata automaticamente os seguintes erros:

- **Tipo de arquivo inválido**: Exibe mensagem de erro
- **Arquivo muito grande**: Rejeita o upload
- **Erro de rede**: Permite nova tentativa
- **Formato de imagem inválido**: Para campos com `crop: true`
