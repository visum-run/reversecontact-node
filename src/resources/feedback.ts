import type { RequestOptions, Transport } from '../core/http'
import type { Body, Data, Result } from '../types'

export class Feedback {
  constructor(private readonly transport: Transport) {}

  submit(
    params: Body<'submitFeedback'>,
    options?: RequestOptions
  ): Promise<Result<Data<'submitFeedback'>>> {
    return this.transport.request<Data<'submitFeedback'>>('POST', '/v2/feedback', params, options)
  }
}
