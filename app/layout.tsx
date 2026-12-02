import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Higienização de Ar-Condicionado em Goiânia | Goiás Assistência',
  description:
    'Higienização de ar-condicionado em Goiânia com atendimento no mesmo dia. Limpeza bactericida de split e inverter, manutenção de ar-condicionado e conserto de geladeiras. Ligue (62) 98167-8149 ou chame no WhatsApp.',
  keywords: [
    'higienização de ar-condicionado em Goiânia',
    'higienização de ar condicionado Goiânia',
    'limpeza de ar-condicionado Goiânia',
    'manutenção de ar-condicionado Goiânia',
    'manutenção de geladeira Goiânia',
    'conserto de geladeira Goiânia',
  ],
  robots: 'index, follow',
  alternates: {
    canonical: 'https://goiasassistencia.com.br',
  },
  openGraph: {
    title: 'Higienização de Ar-Condicionado em Goiânia | Goiás Assistência',
    description:
      'Higienização de ar-condicionado em Goiânia com atendimento no mesmo dia. Limpeza bactericida de split e inverter, manutenção de ar-condicionado e conserto de geladeiras. Ligue (62) 98167-8149 ou chame no WhatsApp.',
    url: 'https://goiasassistencia.com.br',
    siteName: 'Goiás Assistência',
    locale: 'pt_BR',
    images: [
      {
        url: 'https://goiasassistencia.com.br/assets/aistudio/Gemini_Generated_Image_1987gs1987gs1987-Photoroom_aabb7a61.png',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Higienização de Ar-Condicionado em Goiânia | Goiás Assistência',
    description:
      'Higienização de ar-condicionado em Goiânia com atendimento no mesmo dia. Limpeza bactericida de split e inverter, manutenção de ar-condicionado e conserto de geladeiras. Ligue (62) 98167-8149 ou chame no WhatsApp.',
    images: [
      'https://goiasassistencia.com.br/assets/aistudio/Gemini_Generated_Image_1987gs1987gs1987-Photoroom_aabb7a61.png',
    ],
  },
  other: {
    'geo.region': 'BR-GO',
    'geo.placename': 'Goiânia',
  },
};

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    '@id': 'https://goiasassistencia.com.br/#empresa',
    name: 'Goiás Assistência - Higienização de Ar-Condicionado em Goiânia',
    url: 'https://goiasassistencia.com.br',
    image:
      'https://goiasassistencia.com.br/assets/aistudio/Gemini_Generated_Image_1987gs1987gs1987-Photoroom_aabb7a61.png',
    telephone: '+55-62-98167-8149',
    priceRange: '$$',
    description:
      'Higienização de ar-condicionado em Goiânia com atendimento no mesmo dia. Limpeza bactericida de split e inverter, manutenção de ar-condicionado e conserto de geladeiras. Ligue (62) 98167-8149 ou chame no WhatsApp.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Setor Marista',
      addressLocality: 'Goiânia',
      addressRegion: 'GO',
      postalCode: '74150-000',
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -16.7136,
      longitude: -49.255,
    },
    areaServed: [
      { '@type': 'City', name: 'Goiânia' },
      { '@type': 'City', name: 'Aparecida de Goiânia' },
      { '@type': 'City', name: 'Senador Canedo' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Higienização de Ar-Condicionado',
            areaServed: 'Goiânia',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Manutenção de Ar-Condicionado',
            areaServed: 'Goiânia',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Manutenção de Geladeiras',
            areaServed: 'Goiânia',
          },
        },
      ],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Quanto custa a higienização de ar-condicionado em Goiânia?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'O valor depende do tipo (split, inverter, cassete ou piso-teto), da potência em BTUs e da quantidade de aparelhos. Mande uma mensagem no WhatsApp com o modelo e a quantidade e enviamos o orçamento na hora, sem compromisso.',
        },
      },
      {
        '@type': 'Question',
        name: 'De quanto em quanto tempo devo higienizar o ar-condicionado?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Para uso residencial, recomendamos a higienização completa a cada 6 meses. Em ambientes com uso intenso, crianças, idosos ou pessoas alérgicas, o ideal é a cada 3 ou 4 meses. A limpeza dos filtros pode ser feita a cada 15 dias.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quanto tempo leva a higienização de um split?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Em média de 1 a 2 horas por aparelho, incluindo a limpeza da evaporadora, da bandeja e do dreno. Protegemos paredes e móveis e deixamos o ambiente limpo no final.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quais os sinais de que o ar-condicionado precisa de limpeza?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Mau cheiro ao ligar, água pingando da evaporadora, ar saindo menos gelado, aumento na conta de luz, barulho diferente e crises de rinite ou alergia na família são os sinais mais comuns.',
        },
      },
      {
        '@type': 'Question',
        name: 'Vocês fazem manutenção de geladeira também?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim. Consertamos geladeiras Frost Free, Inverter, Side by Side e French Door de todas as principais marcas: geladeira que não gela, troca de borracha, termostato e recarga de gás.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quais bairros de Goiânia vocês atendem?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Atendemos toda Goiânia, incluindo Setor Bueno, Marista, Oeste, Jardim Goiás, Alphaville, Aldeia do Vale, Jardins, Setor Sul, Nova Suíça, Park Lozandes e região, além de Aparecida de Goiânia e Senador Canedo.',
        },
      },
    ],
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-992242659"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-992242659');
              // Conversão só quando o visitante clica em Ligar ou WhatsApp (antes disparava em toda visita)
              document.addEventListener('click', function (e) {
                var a = e.target && e.target.closest && e.target.closest('a[href^="tel:"], a[href*="api.whatsapp.com"], a[href*="wa.me"]');
                if (a) gtag('event', 'conversion', { 'send_to': 'AW-992242659/XgdWCNfEp_4CEOPXkdkD' });
              }, true);
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-PFCR7CSG');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#f1fcf3] text-[#141e19] antialiased"
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PFCR7CSG"
            height="0"
            width="0"
            className="hidden invisible"
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
