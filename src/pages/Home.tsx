import Hero from '../components/Hero'
import Steps from '../components/Steps'
import Booth from '../components/Booth'
import Events from '../components/Events'
import Economics from '../components/Economics'
import Schemes from '../components/Schemes'
import Contact from '../components/Contact'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta()

  return (
    <>
      <Hero />
      <Steps />
      <Booth />
      <Events />
      <Economics />
      <Schemes />
      <Contact />
    </>
  )
}
