'use client'

import { useState } from 'react'
import { ConceptGuide } from './concept-guide'
import { MainMenu } from './main-menu'
import { MiniChallenge } from './mini-challenge'
import { SimulationRoom } from './simulation-room'

export type Layar = 'menu' | 'simulasi' | 'panduan' | 'tantangan'

export function EigenQuestGame() {
  const [layar, setLayar] = useState<Layar>('menu')
  const keMenu = () => setLayar('menu')

  if (layar === 'simulasi') return <SimulationRoom onKembali={keMenu} />
  if (layar === 'panduan') return <ConceptGuide onKembali={keMenu} onMulai={() => setLayar('simulasi')} />
  if (layar === 'tantangan') return <MiniChallenge onKembali={keMenu} />
  return <MainMenu onPilih={setLayar} />
}
