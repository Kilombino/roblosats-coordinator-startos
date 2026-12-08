import { sdk } from '../sdk'
import { adminCredentials } from './adminCredentials'
import { bitcoinNode } from './bitcoinNode'

export const actions = sdk.Actions.of()
  .addAction(adminCredentials)
  .addAction(bitcoinNode)
