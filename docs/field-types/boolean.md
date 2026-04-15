# Campo Boolean

O campo `boolean` é usado para valores verdadeiro/falso com interface de switch ou checkbox.

## Configuração Básica

```ts
isActive: {
   label: 'Ativo',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: true
   }
}
```

## Propriedades Disponíveis

### Propriedades Básicas

- **`require`** (opcional): Define se o campo é obrigatório
- **`default`** (obrigatório): Valor padrão do campo
- **`labelTrue`**: Texto exibido quando o valor é `true`
- **`labelFalse`**: Texto exibido quando o valor é `false`

## Exemplos Práticos

### Campo de Status Ativo

```ts
isActive: {
   label: 'Ativo',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: true,
      labelTrue: 'Ativo',
      labelFalse: 'Inativo'
   }
}
```

### Campo de Notificações

```ts
notificationsEnabled: {
   label: 'Notificações',
   type: 'boolean',
   config: {
      edit: true,
      list: false,
      require: false,
      default: true,
      labelTrue: 'Habilitadas',
      labelFalse: 'Desabilitadas'
   }
}
```

### Campo de Privacidade

```ts
isPublic: {
   label: 'Público',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Público',
      labelFalse: 'Privado'
   }
}
```

### Campo de Assinatura

```ts
isSigned: {
   label: 'Assinado',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Sim',
      labelFalse: 'Não'
   }
}
```

### Campo de Verificação

```ts
isVerified: {
   label: 'Verificado',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Verificado',
      labelFalse: 'Não verificado'
   }
}
```

### Campo de Destaque

```ts
isFeatured: {
   label: 'Destaque',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Em destaque',
      labelFalse: 'Normal'
   }
}
```

## Comportamentos Especiais

### Interface Visual

- **Switch**: Interface moderna com toggle
- **Checkbox**: Interface tradicional com checkbox
- **Labels personalizados**: Textos customizados para cada estado

### Valores Padrão

- **`default: true`**: Campo inicia marcado
- **`default: false`**: Campo inicia desmarcado
- Valor padrão é aplicado na criação de novos registros

### Labels Personalizados

```ts
// Exemplo com labels personalizados
isPremium: {
   label: 'Plano Premium',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Premium',
      labelFalse: 'Básico'
   }
}
```

## Validações Automáticas

### Validação de Obrigatoriedade

```ts
// Campo obrigatório
mustAgree: {
   label: 'Aceito os termos',
   type: 'boolean',
   config: {
      edit: true,
      list: false,
      require: true, // Obrigatório
      default: false
   }
}
```

### Validação de Estado

```ts
// Exemplo com validação de estado
isApproved: {
   label: 'Aprovado',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Aprovado',
      labelFalse: 'Pendente'
   }
}
```

## Casos de Uso Comuns

### Configurações de Usuário

```ts
// Preferências do usuário
emailNotifications: {
   label: 'Notificações por E-mail',
   type: 'boolean',
   config: {
      edit: true,
      list: false,
      require: false,
      default: true,
      labelTrue: 'Habilitado',
      labelFalse: 'Desabilitado'
   }
},

smsNotifications: {
   label: 'Notificações por SMS',
   type: 'boolean',
   config: {
      edit: true,
      list: false,
      require: false,
      default: false,
      labelTrue: 'Habilitado',
      labelFalse: 'Desabilitado'
   }
}
```

### Status de Entidades

```ts
// Status de produtos
isAvailable: {
   label: 'Disponível',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: true,
      labelTrue: 'Disponível',
      labelFalse: 'Indisponível'
   }
},

isFeatured: {
   label: 'Destaque',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Em destaque',
      labelFalse: 'Normal'
   }
}
```

### Controle de Acesso

```ts
// Permissões
canEdit: {
   label: 'Pode Editar',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Sim',
      labelFalse: 'Não'
   }
},

canDelete: {
   label: 'Pode Excluir',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Sim',
      labelFalse: 'Não'
   }
}
```

### Configurações de Sistema

```ts
// Configurações gerais
maintenanceMode: {
   label: 'Modo de Manutenção',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Ativo',
      labelFalse: 'Inativo'
   }
},

debugMode: {
   label: 'Modo Debug',
   type: 'boolean',
   config: {
      edit: true,
      list: true,
      require: false,
      default: false,
      labelTrue: 'Ativo',
      labelFalse: 'Inativo'
   }
}
```

## Integração com APIs

O campo retorna um valor booleano. Para exibir com formatação na listagem:

```tsx
// Formatador para exibir com badges coloridos
setFieldFormatter('isActive', (value) => {
   return (
      <Badge variant={value ? 'default' : 'secondary'}>
         {value ? 'Ativo' : 'Inativo'}
      </Badge>
   )
})

// Formatador para exibir com ícones
setFieldFormatter('isVerified', (value) => {
   return value ? (
      <CheckCircle className="h-5 w-5 text-green-600" />
   ) : (
      <XCircle className="h-5 w-5 text-red-600" />
   )
})

// Formatador para exibir com texto colorido
setFieldFormatter('isPremium', (value) => {
   return (
      <span
         className={value ? 'font-semibold text-yellow-600' : 'text-gray-600'}
      >
         {value ? 'Premium' : 'Básico'}
      </span>
   )
})

// Formatador para exibir com switch visual
setFieldFormatter('notificationsEnabled', (value) => {
   return (
      <div className="flex items-center gap-2">
         <div
            className={`h-3 w-3 rounded-full ${value ? 'bg-green-500' : 'bg-gray-300'}`}
         />
         <span>{value ? 'Habilitado' : 'Desabilitado'}</span>
      </div>
   )
})
```

## Dicas de Uso

### Definição de Labels

- Use labels claros e descritivos
- Considere o contexto de uso
- Mantenha consistência na nomenclatura

### Experiência do Usuário

- Use valores padrão apropriados
- Forneça feedback visual claro
- Considere agrupamento de campos relacionados

### Performance

- Campos boolean são muito eficientes
- Use para filtros rápidos
- Considere indexação no banco de dados

## Limitações

- Apenas valores verdadeiro/falso
- Para múltiplas opções, use o campo `select`
- Para valores numéricos, use o campo `number`
- Para texto, use o campo `string`

## Exemplo Completo

```ts
// Modelo com múltiplos campos boolean
export const UserModel = defineModel<User>({
   label: 'Usuários',
   route: 'users',
   settings: { create: true, edit: true, delete: true },
   fields: {
      name: {
         label: 'Nome',
         type: 'string',
         config: {
            edit: true,
            list: true,
            require: true,
            size: 8,
         },
      },
      email: {
         label: 'E-mail',
         type: 'string',
         config: {
            edit: true,
            list: true,
            require: true,
            size: 4,
            inputType: 'email',
         },
      },
      isActive: {
         label: 'Ativo',
         type: 'boolean',
         config: {
            edit: true,
            list: true,
            require: false,
            default: true,
            labelTrue: 'Ativo',
            labelFalse: 'Inativo',
         },
      },
      isVerified: {
         label: 'Verificado',
         type: 'boolean',
         config: {
            edit: true,
            list: true,
            require: false,
            default: false,
            labelTrue: 'Verificado',
            labelFalse: 'Não verificado',
         },
      },
      emailNotifications: {
         label: 'Notificações por E-mail',
         type: 'boolean',
         config: {
            edit: true,
            list: false,
            require: false,
            default: true,
            labelTrue: 'Habilitado',
            labelFalse: 'Desabilitado',
         },
      },
   },
})
```
