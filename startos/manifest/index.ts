import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'orange-dots',
  title: 'Orange Dots',
  license: 'MIT',
  packageRepo: 'https://github.com/JorgeBTCX21/orange-dots-startos',
  upstreamRepo: 'https://github.com/JorgeBTCX21/orange-dots',
  marketingUrl: 'https://github.com/JorgeBTCX21/orange-dots',
  donationUrl: null,
  description: { short, long },
  volumes: ['main', 'startos'],
  images: {
    'orange-dots': {
      source: {
        dockerTag:
          'ghcr.io/jorgebtcx21/orange-dots:0.1.4@sha256:6b3feee0142fb7be256b4eff1a1c6a0e39ce25061eb807f85fdf90e21b71a3e0',
      },
      arch: ['x86_64', 'aarch64'],
      emulateMissing: false,
    },
  },
})
