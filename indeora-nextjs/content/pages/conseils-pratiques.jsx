export default function Page() {
  return (
  <>
    <a className="skip-link" href="#main-content">Aller au contenu</a>
    <main id="main-content">
      <section className="signature-hero">
        <img src="/detail-rhythm.jpg" alt="Les bons repères.  L’esprit libre. " width="582" height="414" decoding="async" fetchPriority="high" />
        <div>
          <p className="eyebrow">GUIDE PRATIQUE · VOYAGER EN INDE</p>
          <h1>Les bons repères.<br />
            <em>L’esprit libre.</em>
          </h1>
          <p>Visa, argent, communications et habitudes locales : des réponses concrètes pour préparer votre voyage, sans en perdre le plaisir.</p>
        </div>
      </section>
      <section className="postage-strip" aria-label="Notre signature">
        <div className="postage-copy">
          <p className="eyebrow">VOYAGER AUTREMENT</p>
          <h2>L’Inde commence là où les itinéraires s’arrêtent.</h2>
          <p>Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.</p>
        </div>
        <div className="postage-seal original-indeora-stamp" aria-hidden="true">
        </div>
      </section>
      <nav className="chapter-tabs" aria-label="Rubriques du guide">
        <a href="#documents">Avant de partir</a>
        <a href="#arrivee">Les premiers pas</a>
        <a href="#argent">Au quotidien</a>
        <a href="#communications">Rester en lien</a>
        <a href="#table">À la rencontre des saveurs</a>
        <a href="#culture">Les gestes qui ouvrent les portes</a>
      </nav>
      <section className="practical-chapter" id="documents">
        <div>
          <span className="chapter-number">01</span>
          <p className="eyebrow">Avant de partir</p>
          <h2>{"Visa, passeport & documents"}</h2>
        </div>
        <div>
          <details open>
            <summary>Vos formalités<span aria-hidden="true">+</span>
            </summary>
            <p>Consultez le portail officiel indianvisaonline.gov.in pour les conditions de visa correspondant à votre nationalité, votre passeport et la durée envisagée. L’obtention du visa et la validité des documents relèvent du voyageur.</p>
          </details>
          <details open>
            <summary>Le dossier à garder avec vous<span aria-hidden="true">+</span>
            </summary>
            <p>Conservez les coordonnées de notre équipe, le programme confirmé, vos réservations et les informations de votre assurance. Une copie accessible de vos documents peut faciliter les démarches en cas de besoin.</p>
          </details>
          <details open>
            <summary>Votre assurance<span aria-hidden="true">+</span>
            </summary>
            <p>Vérifiez ce que couvre votre contrat : assistance, hospitalisation, rapatriement et activités prévues. Les questions de santé et les besoins personnels se préparent avec des professionnels qualifiés.</p>
          </details>
        </div>
      </section>
      <section className="practical-chapter" id="arrivee">
        <div>
          <span className="chapter-number">02</span>
          <p className="eyebrow">Les premiers pas</p>
          <h2>Retrouver votre chauffeur</h2>
        </div>
        <div>
          <details open>
            <summary>Le transfert confirmé<span aria-hidden="true">+</span>
            </summary>
            <p>Votre document de voyage précise l’arrivée, le transfert prévu et les coordonnées utiles. Communiquez-nous les informations du vol pour que l’organisation corresponde à votre arrivée.</p>
          </details>
          <details open>
            <summary>Un changement de vol<span aria-hidden="true">+</span>
            </summary>
            <p>Prévenez l’équipe dès que possible en cas de modification ou de retard. Les ajustements sont organisés selon la situation et les prestations réservées.</p>
          </details>
          <details open>
            <summary>La première journée<span aria-hidden="true">+</span>
            </summary>
            <p>Nous préférons une arrivée qui laisse le temps de s’installer. Les visites se répartissent selon l’horaire du vol, votre fatigue et le trajet jusqu’à l’hébergement.</p>
          </details>
        </div>
      </section>
      <section className="practical-chapter" id="argent">
        <div>
          <span className="chapter-number">03</span>
          <p className="eyebrow">Au quotidien</p>
          <h2>{"Argent & budget"}</h2>
        </div>
        <div>
          <details open>
            <summary>Les dépenses sur place<span aria-hidden="true">+</span>
            </summary>
            <p>La monnaie est la roupie indienne. Votre devis distingue les prestations incluses des dépenses personnelles, des repas non compris et des activités facultatives.</p>
          </details>
          <details open>
            <summary>Espèces et cartes<span aria-hidden="true">+</span>
            </summary>
            <p>Prévoyez plusieurs moyens de paiement et vérifiez avec votre banque les frais et les conditions d’utilisation à l’étranger. Les petites dépenses peuvent demander des espèces.</p>
          </details>
          <details open>
            <summary>Pourboires<span aria-hidden="true">+</span>
            </summary>
            <p>Ils sont laissés à votre appréciation. Nous pouvons vous donner des repères selon les prestations du séjour et le nombre de voyageurs ; ils ne remplacent pas un paiement prévu au programme.</p>
          </details>
        </div>
      </section>
      <section className="practical-chapter" id="communications">
        <div>
          <span className="chapter-number">04</span>
          <p className="eyebrow">Rester en lien</p>
          <h2>{"SIM, eSIM & communications"}</h2>
        </div>
        <div>
          <details open>
            <summary>Avant le départ<span aria-hidden="true">+</span>
            </summary>
            <p>Vérifiez que votre téléphone est compatible avec la solution envisagée et regardez les conditions de votre opérateur pour l’Inde. Une eSIM dépend du téléphone et du fournisseur.</p>
          </details>
          <details open>
            <summary>Pendant le voyage<span aria-hidden="true">+</span>
            </summary>
            <p>La qualité du réseau varie selon les régions et les hébergements. En montagne ou dans certaines zones rurales, il faut prévoir des périodes avec une connexion limitée.</p>
          </details>
          <details open>
            <summary>Nos échanges<span aria-hidden="true">+</span>
            </summary>
            <p>Conservez nos coordonnées et celles des transferts confirmés. Nous discutons avec vous du moyen de communication le plus pratique pour votre séjour.</p>
          </details>
        </div>
      </section>
      <section className="practical-chapter" id="table">
        <div>
          <span className="chapter-number">05</span>
          <p className="eyebrow">À la rencontre des saveurs</p>
          <h2>{"Boire & manger"}</h2>
        </div>
        <div>
          <details open>
            <summary>Vos préférences<span aria-hidden="true">+</span>
            </summary>
            <p>Indiquez-nous les allergies, restrictions et habitudes alimentaires au moment de la préparation. Nous transmettons ces informations et vérifions les possibilités auprès des prestataires.</p>
          </details>
          <details open>
            <summary>La découverte culinaire<span aria-hidden="true">+</span>
            </summary>
            <p>Le niveau d’épices et les traditions changent selon les régions. Nous pouvons associer un repas, un marché ou une activité culinaire au programme, lorsqu’ils sont confirmés.</p>
          </details>
          <details open>
            <summary>Préparer les questions de santé<span aria-hidden="true">+</span>
            </summary>
            <p>Pour les recommandations liées à votre situation, à l’eau, à l’alimentation ou aux médicaments, consultez un professionnel de santé avant le départ. Le voyage ne remplace pas un avis personnalisé.</p>
          </details>
        </div>
      </section>
      <section className="practical-chapter" id="culture">
        <div>
          <span className="chapter-number">06</span>
          <p className="eyebrow">Les gestes qui ouvrent les portes</p>
          <h2>{"Langue & culture"}</h2>
        </div>
        <div>
          <details open>
            <summary>Quelques mots<span aria-hidden="true">+</span>
            </summary>
            <p>Namaste peut ouvrir une conversation ; dhanyavaad signifie merci en hindi. Les langues varient selon les régions : l’attention et le sourire comptent autant que les mots.</p>
          </details>
          <details open>
            <summary>Les lieux de pratique<span aria-hidden="true">+</span>
            </summary>
            <p>Une tenue adaptée, les consignes concernant les chaussures et les conditions de photographie se vérifient sur place. Votre accompagnateur vous aide à comprendre les usages.</p>
          </details>
          <details open>
            <summary>La photographie<span aria-hidden="true">+</span>
            </summary>
            <p>Demandez l’accord des personnes avant de les photographier. Certaines scènes et certains lieux demandent de rester en retrait ; nous privilégions un regard respectueux.</p>
          </details>
        </div>
      </section>
      <section className="practical-chapter" id="chapitre-7">
        <div>
          <span className="chapter-number">07</span>
          <p className="eyebrow">PRÉPARER EN TOUTE SÉRÉNITÉ</p>
          <h2>{"Bagages & confort"}</h2>
        </div>
        <div>
          <details open>
            <summary>Préparer une valise adaptée<span aria-hidden="true">+</span>
            </summary>
            <p>Privilégiez des vêtements légers, une couche pour les matinées fraîches et une tenue couvrante pour les lieux de culte. La montagne demande une préparation différente : nous précisons les besoins selon le parcours.</p>
          </details>
          <details open>
            <summary>Anticiper les trajets<span aria-hidden="true">+</span>
            </summary>
            <p>Gardez les documents, les médicaments habituels et les objets essentiels avec vous. Pour les vols intérieurs, vérifiez la franchise du billet retenu avant de préparer vos bagages.</p>
          </details>
        </div>
      </section>
      <section className="practical-chapter" id="chapitre-8">
        <div>
          <span className="chapter-number">08</span>
          <p className="eyebrow">PRÉPARER EN TOUTE SÉRÉNITÉ</p>
          <h2>{"Rythme, distances & journées libres"}</h2>
        </div>
        <div>
          <details open>
            <summary>Moins d’étapes, plus de présence<span aria-hidden="true">+</span>
            </summary>
            <p>Les kilomètres ne racontent pas tout : circulation, pauses et accès aux sites influencent les journées. Nous cherchons un équilibre entre routes, visites et temps libre.</p>
          </details>
          <details open>
            <summary>Adapter le séjour à chacun<span aria-hidden="true">+</span>
            </summary>
            <p>Signalez dès la préparation les besoins de mobilité, les habitudes de sommeil ou les contraintes alimentaires. Nous discutons ensemble des adaptations possibles avant de confirmer les prestations.</p>
          </details>
        </div>
      </section>
      <section className="practical-chapter" id="chapitre-9">
        <div>
          <span className="chapter-number">09</span>
          <p className="eyebrow">PRÉPARER EN TOUTE SÉRÉNITÉ</p>
          <h2>{"Avant le départ & pendant le séjour"}</h2>
        </div>
        <div>
          <details open>
            <summary>Relire votre proposition<span aria-hidden="true">+</span>
            </summary>
            <p>Vérifiez les dates, les étapes, les noms, les prestations incluses et les rendez-vous d’arrivée. Conservez les confirmations et les coordonnées utiles hors ligne.</p>
          </details>
          <details open>
            <summary>Poser les dernières questions<span aria-hidden="true">+</span>
            </summary>
            <p>Un horaire, un transfert ou une visite vous semble peu clair ? Écrivez à l’équipe avant le départ. Pendant le séjour, utilisez les coordonnées communiquées dans votre dossier de voyage.</p>
          </details>
        </div>
      </section>
      <section className="practical-next">
        <div>
          <p className="eyebrow">LES SOURCES ET LA SUITE</p>
          <h2>Les bonnes informations, <em>au bon moment.</em>
          </h2>
        </div>
        <div>
          <a href="https://indianvisaonline.gov.in/evisa/" target="_blank" rel="noopener">Le portail officiel e-Visa indien</a>
          <a href="/quand-partir-inde">Choisir votre période</a>
          <a href="/premier-voyage-inde">Un premier voyage en Inde</a>
          <a href="/faq">Les questions fréquentes</a>
          <a href="/creer-mon-voyage">Parler de votre projet</a>
        </div>
      </section>
      <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora">
        <div className="why-heading">
          <div>
            <p className="eyebrow">L’ATTENTION INDEORA</p>
            <h2>Pourquoi voyager <em>avec Indeora ?</em>
            </h2>
          </div>
          <a className="text-link" href="/a-propos">Rencontrer notre équipe →</a>
        </div>
        <div className="why-grid">
          <article>
            <span className="why-illustration why-illustration-1" aria-hidden="true">
            </span>
            <h3>Experts locaux</h3>
            <p>Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.</p>
          </article>
          <article>
            <span className="why-illustration why-illustration-2" aria-hidden="true">
            </span>
            <h3>Voyages sur mesure</h3>
            <p>Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.</p>
          </article>
          <article>
            <span className="why-illustration why-illustration-3" aria-hidden="true">
            </span>
            <h3>Guides privés</h3>
            <p>Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.</p>
          </article>
          <article>
            <span className="why-illustration why-illustration-4" aria-hidden="true">
            </span>
            <h3>Assistance voyage 24h/24 et 7j/7</h3>
            <p>Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.</p>
          </article>
        </div>
      </section>
    </main>
  </>
);
}
