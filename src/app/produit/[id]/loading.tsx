export default function Loading() {
  return (
    <section className="min-h-screen bg-ivoire pt-32 flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-or border-t-transparent rounded-full animate-spin mx-auto mb-6" />
        <p className="font-serif text-xl text-gris/60 font-light">Chargement...</p>
      </div>
    </section>
  )
}
