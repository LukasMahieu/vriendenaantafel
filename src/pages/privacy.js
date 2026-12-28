import React from 'react';
import Footer from '../components/layout/Footer';
import SEO from '../components/SEO';

export default function Privacy({ location }) {
    return (
        <main>
            <SEO
              pathname={location.pathname}
              title="Privacyverklaring"
              description="Lees hoe Aan Tafel omgaat met uw persoonlijke gegevens en privacy. Transparante informatie over gegevensbescherming."
              keywords="privacy, gegevensbescherming, GDPR, persoonsgegevens"
            />
            <div className="font-vat_smalltext text-vat-smalltext bg-vat-background">
                <div className="container mx-auto text-center pt-10 font-vat text-3xl">
                    PRIVACYVERKLARING
                </div>
                <div className="container mx-auto px-10 pt-10">
                    <p>
                        <h1 className="font-vat">PERSOONSGEGEVENS DIE WORDEN VERWERKT</h1>

                        Aan Tafel kan persoonsgegevens over u verwerken, doordat u gebruik maakt van de diensten van Aan Tafel, en/of omdat u deze zelf bij het invullen van een contactformulier op de website aan Aan Tafel verstrekt. Aan Tafel kan de volgende persoonsgegevens verwerken:
                        <br/>
                        <ul>
                            <li>- Uw voor- en achternaam</li>
                            <li>- Uw e-mailadres</li>
                            <li>- Uw IP-adres</li>
                        </ul>
                    </p>
                    <p className="pt-10">
                        <h1 className="font-vat">WAAROM AAN TAFEL GEGEVENS NODIG HEEFT</h1>

                        Aan Tafel verwerkt uw persoonsgegevens om schriftelijk contact met u op te kunnen nemen als u daar om verzoekt.
                        <br/>

                        Daarnaast kan Aan Tafel uw persoonsgegevens gebruiken in het kader van het uitvoeren van een met u gesloten overeenkomst. 

                        <br/>

                        Als u zich inschrijft op de nieuwsbrief, gebruikt Aan Tafel uw naam en e-mailadres om u die te sturen. Dat gebeurt via Mailchimp, dat uw gegevens daarvoor verwerkt. U kunt zich op elk moment uitschrijven via de link onderaan elke nieuwsbrief.

                        <br/>
                    </p>
                    <p className="pt-10">
                        <h1 className="font-vat">HOE LANG AAN TAFEL GEGEVENS BEWAART</h1>
                        Aan Tafel bewaart uw persoonsgegevens niet langer dan strikt nodig is om de doelen te realiseren, waarvoor uw gegevens worden verzameld.  
                        <br/>

                        Uw gegevens worden niet langer dan een jaar bewaard indien er geen overeenkomst met u tot stand komt.

                        <br/>
                    </p>
                    <p className="pt-10">
                        <h1 className="font-vat">DELEN MET ANDEREN</h1>
                        Aan Tafel verstrekt uw persoonsgegevens alleen aan derden indien dit nodig is voor de uitvoering van een overeenkomst met u, of om te voldoen aan een wettelijke verplichting. 

                        <br/>
                    </p>
                    <p className="pt-10">
                        <h1 className="font-vat">IN KAART BRENGEN WEBSITEBEZOEK</h1>

                        Op de website van Aan Tafel worden algemene bezoekgegevens bijgehouden, waaronder het IP-adres van uw computer en het tijdstip van opvraging en gegevens die uw browser meestuurt. Deze gegevens worden gebruikt voor analyses van bezoek- en klikgedrag op de website. 
                        
                        <br/>
                        Aan Tafel gebruikt deze informatie om de werking van de website te verbeteren. Deze gegevens worden zo veel mogelijk geanonimiseerd en worden niet aan derden verstrekt. 

                        <br/>
                    </p>
                    <p className="pt-10">
                        <h1 className="font-vat">GEGEVENS INZIEN, AANPASSEN OF VERWIJDEREN</h1>

                        U heeft het recht om uw persoonsgegevens in te zien, te corrigeren of te verwijderen. U kunt een verzoek tot inzage, correctie of verwijdering sturen naar komaantafel@outlook.be. Aan Tafel zal zo snel mogelijk op uw verzoek reageren.      

                        <br/>
                    </p>
                    <p className="pt-10">
                        <h1 className="font-vat">BEVEILIGEN</h1>

                        Aan Tafel neemt de bescherming van uw gegevens serieus en neemt passende maatregelen om misbruik, verlies, onbevoegde toegang, ongewenste openbaarmaking en ongeoorloofde wijziging tegen te gaan. De website van Aan Tafel maakt gebruik van een betrouwbaar SSL Certificaat om te borgen dat uw persoonsgegevens niet in verkeerde handen vallen.    

                        <br/>

                        Als u de indruk heeft dat uw gegevens niet goed beveiligd zijn of er aanwijzingen zijn van misbruik, of indien u meer informatie wenst over de beveiliging van door Aan Tafel verzamelde persoonsgegevens, neem dan contact met Aan Tafel op via komaantafel@outlook.be. www.komaantafel.be is een website van Aan Tafel. Aan Tafel is als volgt te bereiken:

                        <br/>
                        <br/>
                        Line De Broeck (Aan Tafel)
                        <br/>
                        <br/>
                        Vestigingsadres: Schuttersvest 86 Mechelen
                        <br/>
                        <br/>
                        Ondernemingsnummer: 0793.216.708
                        <br/>
                        <br/>
                        Telefoon: 0477045366
                        <br/>
                        <br/>
                        E-mailadres: komaantafel@outlook.be
                        <br/>
                        <br/>
                    </p>
                </div>
            </div>
            <Footer/>
        </main>

        )
    };