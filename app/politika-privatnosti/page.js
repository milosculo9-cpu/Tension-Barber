export const metadata = {
  title: 'Politika privatnosti | Tension Barber',
  description: 'Kako Tension Barber prikuplja, koristi i čuva podatke o ličnosti.',
}

const AZURIRANO = '8. novembar 2026.'

function Odeljak({ naslov, children }) {
  return (
    <section className="mb-10">
      <h2 className="text-lg font-medium tracking-wide mb-3 text-white">{naslov}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-gray-400">{children}</div>
    </section>
  )
}

export default function PolitikaPrivatnosti() {
  return (
    <main className="min-h-screen bg-black text-white px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <a href="/" className="text-gray-500 text-sm underline underline-offset-4 hover:text-white">← Nazad na sajt</a>
        <h1 className="text-2xl md:text-3xl font-light tracking-[0.15em] mt-8 mb-2">POLITIKA PRIVATNOSTI</h1>
        <p className="text-gray-600 text-xs mb-12">Poslednje ažuriranje: {AZURIRANO}</p>

        <Odeljak naslov="1. Ko obrađuje Vaše podatke">
          <p>
            Rukovalac podacima je <b className="text-white">Tension Barber</b>, sa salonima na adresama Bulevar kralja Petra I 85
            i Bulevar patrijarha Pavla 117, Novi Sad. Za sva pitanja o podacima o ličnosti možete nas kontaktirati na{' '}
            <a href="mailto:info@tension-barber.rs" className="underline">info@tension-barber.rs</a> ili na telefon{' '}
            <a href="tel:0659741038" className="underline">065 9741 038</a>.
          </p>
        </Odeljak>

        <Odeljak naslov="2. Koje podatke prikupljamo">
          <p>Kada zakažete termin, preko sajta ili u salonu, obrađujemo:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>ime i prezime, broj telefona i adresu e-pošte;</li>
            <li>datum rođenja, ako ga upišete (nije obavezan, koristi se za rođendanski popust);</li>
            <li>izabranu uslugu, berbera, lokal, datum, vreme i cenu;</li>
            <li>istoriju termina: da li ste došli, otkazali ili se niste pojavili.</li>
          </ul>
          <p>
            Ako se prijavite na listu čekanja, obrađujemo i dan, berbera i vreme koje Vam odgovara. Na crnu listu upisujemo
            ime, broj telefona i podatke o propuštenom terminu klijenata koji se nisu pojavili.
          </p>
        </Odeljak>

        <Odeljak naslov="3. Zašto obrađujemo podatke i po kom osnovu">
          <ul className="list-disc pl-5 space-y-1">
            <li><b className="text-white">Zakazivanje i izvršenje usluge:</b> vođenje termina, potvrda rezervacije mejlom i link za otkazivanje.</li>
            <li><b className="text-white">Legitimni interes salona:</b> evidencija dolazaka, organizacija rada, obračun i crna lista zbog nedolazaka.</li>
            <li><b className="text-white">Pristanak:</b> obaveštenja sa liste čekanja i datum rođenja. Pristanak možete povući u svakom trenutku.</li>
          </ul>
          <p>Podatke ne prodajemo i ne koristimo ih za automatsko odlučivanje ni profilisanje.</p>
        </Odeljak>

        <Odeljak naslov="4. Ko još ima pristup podacima">
          <p>Podacima pristupaju zaposleni u salonu, u meri potrebnoj za rad. Koristimo i pružaoce usluga koji podatke obrađuju po našem nalogu:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><b className="text-white">Supabase:</b> baza podataka (server u Irskoj, EU);</li>
            <li><b className="text-white">Vercel:</b> hosting sajta;</li>
            <li><b className="text-white">Resend:</b> slanje potvrda i obaveštenja mejlom.</li>
          </ul>
          <p>Neki od ovih pružalaca su kompanije iz SAD, pa podaci mogu biti preneti van Srbije i EU, uz mere zaštite koje ti pružaoci primenjuju.</p>
        </Odeljak>

        <Odeljak naslov="5. Koliko dugo čuvamo podatke">
          <p>
            Podatke o terminima i klijentima čuvamo najduže 24 meseca od Vašeg poslednjeg dolaska, osim ako zakon ne propisuje
            duži rok. Prijava na listu čekanja prestaje da važi kada prođe dan za koji ste se prijavili.
          </p>
        </Odeljak>

        <Odeljak naslov="6. Kolačići i podaci u pregledaču">
          <p>
            Sajt ne koristi kolačiće za reklame ni analitiku. Vaše ime, telefon, mejl i datum rođenja pamte se u Vašem pregledaču,
            da ne biste morali ponovo da ih kucate, i možete ih obrisati brisanjem podataka sajta. Panel za zaposlene koristi
            kolačiće neophodne za prijavu.
          </p>
        </Odeljak>

        <Odeljak naslov="7. Vaša prava">
          <p>
            Imate pravo na pristup podacima, ispravku, brisanje, ograničenje obrade, prenosivost, prigovor na obradu i povlačenje
            pristanka. Zahtev pošaljite na kontakt iz tačke 1. Sa liste čekanja možete se odjaviti i preko linka u mejlu.
          </p>
          <p>
            Pritužbu možete podneti Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti,{' '}
            <a href="https://www.poverenik.rs" target="_blank" rel="noopener noreferrer" className="underline">www.poverenik.rs</a>.
          </p>
        </Odeljak>

        <Odeljak naslov="8. Izmene">
          <p>Ovu politiku možemo povremeno da izmenimo. Važeća verzija je uvek objavljena na ovoj stranici.</p>
        </Odeljak>
      </div>
    </main>
  )
}
