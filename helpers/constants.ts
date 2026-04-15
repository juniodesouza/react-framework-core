export const apiErrorCodes: Record<
   string,
   { title: string; description: string }
> = {
   USER_NOT_FOUND: {
      title: 'Usuário não encontrado',
      description: 'O usuário solicitado não foi encontrado',
   },
   USER_EMAIL_EXISTS: {
      title: 'E-mail já cadastrado',
      description: 'Este e-mail já está cadastrado no sistema',
   },
   CANNOT_DELETE_OWN_ACCOUNT: {
      title: 'Não é possível deletar',
      description: 'Não é possível deletar a conta do usuário',
   },
   PERMISSION_DENIED: {
      title: 'Permissão negada',
      description: 'Você não tem permissão para realizar esta ação',
   },
   RESPONSE_NOT_FOUND: {
      title: 'Resposta não encontrada',
      description: 'A resposta solicitada não foi encontrada',
   },
   UNIQUE_CONSTRAINT_VIOLATION: {
      title: 'Informação já cadastrada',
      description:
         'Já existe um cadastro com a mesma informação. Verifique os dados informados.',
   },
   FOREIGN_KEY_CONSTRAINT_FAILED: {
      title: 'Não foi possível concluir a exclusão',
      description:
         'Este item está relacionado a outros dados do sistema e, por isso, não pode ser excluído.',
   },
}

export const apiErrorMessages: Record<number | string, string> = {
   default: 'Ocorreu um erro inesperado.',
   400: 'Algo deu errado com a sua solicitação.',
   401: 'Você precisa estar logado para acessar esta funcionalidade.',
   403: 'Você não tem permissão para acessar esta área.',
   404: 'Não encontramos o que você está procurando.',
   408: 'A solicitação demorou muito para responder.',
   409: 'Conflito de informações.',
   429: 'Muitas tentativas em pouco tempo.',
   500: 'Tivemos um problema interno.',
   502: 'Nosso serviço está temporariamente fora do ar.',
   503: 'Estamos passando por uma instabilidade.',
   504: 'O servidor demorou muito para responder.',
   ERR_NETWORK: 'Algo deu errado.',
}
