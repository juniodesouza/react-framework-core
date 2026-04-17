import axios from 'axios'

/**
 * Generic CEP lookup result. Provider-agnostic so the provider (e.g. ViaCEP) can be swapped without breaking consumers.
 */
export interface CepLookupResult {
   cep: string
   street: string
   complement: string
   neighborhood: string
   city: string
   state: string
   stateName: string
}

interface ViaCepResponse {
   cep: string
   logradouro: string
   complemento: string
   bairro: string
   localidade: string
   uf: string
   estado: string
   erro?: boolean
}

interface AwesomeCepResponse {
   cep: string
   address_type?: string
   address_name?: string
   address?: string
   state?: string
   district?: string
   city?: string
   city_ibge?: string
   ddd?: string
}

function mapAwesomeToCepInfo(data: AwesomeCepResponse) {
   const digits = data.cep.replace(/\D/g, '')
   const cepFormatted =
      digits.length === 8
         ? `${digits.slice(0, 5)}-${digits.slice(5)}`
         : data.cep
   const street =
      data.address?.trim() ||
      [data.address_type, data.address_name].join(' ').trim()

   return {
      cep: cepFormatted,
      street,
      complement: '',
      neighborhood: data.district ?? '',
      city: data.city ?? '',
      state: data.state ?? '',
      stateName: '',
   }
}

export class CepService {
   static async getCepInfo(cep: string): Promise<CepLookupResult | null> {
      if (cep.length < 8) return null
      try {
         const response = await axios.get<ViaCepResponse>(
            `https://viacep.com.br/ws/${cep}/json/`,
            { timeout: 5000 }
         )
         const data = response.data
         if (data.erro) return null
         return {
            cep: data.cep ?? '',
            street: data.logradouro ?? '',
            complement: data.complemento ?? '',
            neighborhood: data.bairro ?? '',
            city: data.localidade ?? '',
            state: data.uf ?? '',
            stateName: data.estado ?? '',
         }
      } catch (error) {
         if (axios.isAxiosError(error) && error.response?.status === 404) {
            return null
         }
      }

      try {
         const response = await axios.get<AwesomeCepResponse>(
            `https://cep.awesomeapi.com.br/json/${cep}`,
            { timeout: 5000 }
         )
         return mapAwesomeToCepInfo(response.data)
      } catch (error) {
         if (
            axios.isAxiosError(error) &&
            (error.response?.status === 400 || error.response?.status === 404)
         ) {
            return null
         }
         throw error
      }
   }
}
