import React from 'react';
import { StaticImage } from 'gatsby-plugin-image';

// Order page in the owner's SumUp account; payment and codes are handled there
const ORDER_URL = 'https://giftcards.sumup.com/order/MD6F5TJH';

const OrderLink = () => (
  <a
    href={ORDER_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block bg-white hover:bg-gray-50 text-vat-purple border-2 border-vat-purple hover:border-vat-subtext py-3 px-6 rounded-lg font-vat text-lg transition-all duration-300 transform hover:scale-105"
  >
    Bestel een cadeaubon
  </a>
);

// Card in the contact section, in the same style as the newsletter card
export const GiftCardContact = () => (
  <div className="bg-white p-8 rounded-xl shadow-sm">
    <h3 className="text-2xl font-vat text-vat-purple mb-4">Cadeaubon</h3>
    <p className="font-vat_smalltext text-vat-smalltext text-lg leading-relaxed mb-6">
      Geef een workshop of etentje cadeau! Je kiest zelf het bedrag, betaalt online en krijgt de bon via e-mail.
      Liever een gedrukte bon? Stuur me een berichtje.
    </p>
    <OrderLink />
  </div>
);

// Block on the activity pages
const GiftCard = () => (
  <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden grid md:grid-cols-5 items-center">
    <div className="md:col-span-2 p-6 pb-0 md:pb-6 md:pr-0">
      <StaticImage
        src="../data/images/cadeaubon.png"
        alt="Getekend cadeau vol groenten, met een strik"
        width={674}
        placeholder="blurred"
        quality={90}
        className="rounded-lg"
      />
    </div>
    <div className="md:col-span-3 p-6 md:p-8">
      <h2 className="text-2xl md:text-3xl font-vat text-vat-purple mb-4">Geef het cadeau</h2>
      <p className="font-vat_smalltext text-vat-smalltext text-lg leading-relaxed mb-4">
        Met een cadeaubon verras je iemand met een workshop, Open Resto, diner aan huis of diner in neon. Je kiest zelf
        het bedrag, betaalt online en krijgt de bon met een unieke code via e-mail.
      </p>
      <p className="font-vat_smalltext text-vat-smalltext leading-relaxed mb-6">
        De bon is één jaar geldig. Liever een gedrukte bon?{' '}
        <a href="/#contact" className="text-vat-linktext underline hover:text-vat-subtext">
          Laat het me weten
        </a>
        .
      </p>
      <OrderLink />
    </div>
  </div>
);

export default GiftCard;
