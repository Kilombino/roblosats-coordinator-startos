import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v0_8_8_27_1 } from './v0_8_8_27_1'
import { v0_8_8_29_0 } from './v0_8_8_29_0'
import { v0_8_8_30_0 } from './v0_8_8_30_0'
import { v0_9_0_0 } from './v0_9_0_0'
import { v0_9_10_0 } from './v0_9_10_0'
import { v0_9_11_0 } from './v0_9_11_0'
import { v0_9_11_1 } from './v0_9_11_1'
import { v0_9_12_0 } from './v0_9_12_0'
import { v0_9_14_0 } from './v0_9_14_0'
import { v0_9_15_0 } from './v0_9_15_0'
import { v0_9_16_0 } from './v0_9_16_0'
import { v0_9_17_0 } from './v0_9_17_0'
import { v0_9_17_1 } from './v0_9_17_1'
import { v0_9_17_2 } from './v0_9_17_2'
import { v0_9_17_3 } from './v0_9_17_3'
import { v0_9_17_4 } from './v0_9_17_4'
import { v0_9_19_0 } from './v0_9_19_0'
import { v0_9_19_1 } from './v0_9_19_1'
import { v0_9_21_1 } from './v0_9_21_1'
import { v0_9_7_0 } from './v0_9_7_0'
import { v0_9_7_1 } from './v0_9_7_1'
import { v0_9_8_0 } from './v0_9_8_0'
import { v0_9_9_0 } from './v0_9_9_0'
import { v0_9_9_1 } from './v0_9_9_1'

export const versionGraph = VersionGraph.of({
  current,
  other: [
    v0_9_21_1,
    v0_9_19_1,
    v0_9_19_0,
    v0_9_17_4,
    v0_9_17_3,
    v0_9_17_2,
    v0_9_17_1,
    v0_9_17_0,
    v0_9_16_0,
    v0_9_15_0,
    v0_9_14_0,
    v0_9_12_0,
    v0_9_11_1,
    v0_9_11_0,
    v0_9_10_0,
    v0_9_9_1,
    v0_9_9_0,
    v0_9_8_0,
    v0_9_7_1,
    v0_9_7_0,
    v0_9_0_0,
    v0_8_8_30_0,
    v0_8_8_29_0,
    v0_8_8_27_1,
  ],
})
