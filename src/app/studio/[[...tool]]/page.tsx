export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

import { NextStudio } from 'next-sanity/studio'
import config from '../../../../sanity.config' // verify this path is correct

export default function StudioPage() {
  return <NextStudio config={config} />
}
export const dynamic = 'force-dynamic'
import { client } from '@/sanity/lib/client'
import Image from 'next/image'

async function getProducts() {
  const query = `*[_type == "product"]{
    "title": title.en,
    "arTitle": title.ar,
    "slug": slug.current,
    "image": mainImage.asset->url,
    "viscosity": viscosity
  }`
  return await client.fetch(query)
}

export default async function HomePage() {
  const products = await getProducts()

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <header className="mb-12 border-b border-slate-800 pb-6">
        <h1 className="text-4xl font-bold tracking-tighter">TEXLUBE <span className="text-red-600">PREMIUM</span></h1>
        <p className="text-slate-400">High-Performance Lubricants & Greases</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product: any) => (
          <div key={product.slug} className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden hover:border-red-600 transition-all group">
            <div className="relative h-64 w-full bg-white">
               <img src={product.image} alt={product.title} className="object-contain w-full h-full p-4" />
            </div>
            <div className="p-6">
              <span className="text-xs font-bold text-red-500 uppercase">{product.viscosity}</span>
              <h2 className="text-xl font-bold mt-2">{product.title}</h2>
              <p className="text-right text-sm text-slate-500 font-arabic mt-1">{product.arTitle}</p>
              <button className="mt-6 w-full py-2 bg-white text-black font-bold hover:bg-red-600 hover:text-white transition-colors">
                VIEW SPECIFICATIONS
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}