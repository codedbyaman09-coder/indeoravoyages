export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <main id="main-content">
        <section className="page-hero">
          <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane">
            <a href="/">Accueil</a>
            <span>/</span>
            <span>Festivals en Inde — inspirations de voyage</span>
          </nav>
          <img src="/varanasi-opt-1600.webp" alt="L’Inde se vit aussi  au rythme de ses fêtes. " width="1936" height="1288" decoding="async" fetchPriority="high" srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w" sizes="100vw" />
          <div>
            <p className="eyebrow">INSPIRATIONS DE VOYAGE EN INDE</p>
            <h1>L’Inde se vit aussi
              <br />
              <em>au rythme de ses fêtes.</em>
            </h1>
            <p>Des couleurs du printemps aux lumières de l’automne : trouvez une émotion, nous imaginons le voyage autour.</p>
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
        <section className="festival-intro section" aria-label="Comprendre les fêtes indiennes">
          <div className="fi-left">
            <p className="eyebrow">{"FESTIVALS DE L'INDE · HISTOIRE ET VIE LOCALE"}</p>
            <h2>{"Comprendre une fête, c'est"}<br />{"entrer dans une culture."}</h2>
            <p>{"En Inde, une fête peut réunir plusieurs histoires : un récit religieux, le retour d'une saison, un moment de l'histoire d'une communauté et les habitudes d'une famille. Les lumières de Diwali, les fleurs d'Onam ou les couleurs de Holi sont des signes visibles. Derrière eux, il y a des préparatifs, des savoir-faire, des repas et des gestes transmis. Les comprendre rend le voyage plus intéressant que la seule recherche d'une belle photographie."}</p>
            <p>{"Nos guides présentent dix célébrations, avec leur nom, leur sens, leurs origines et leurs façons d'être vécues. Ils distinguent les récits traditionnels des événements historiques et les pratiques religieuses des manifestations organisées. Les régions ne célèbrent pas toutes une fête de la même manière : choisir une ville, un quartier ou une rencontre familiale change l'expérience."}</p>
          </div>
          <div className="fi-right">
            <div className="fi-item">
              <h3>{"Les saisons et les récoltes"}</h3>
              <p>{"Uttarayan, Baisakhi et Onam relient la fête aux cycles de la nature et à la vie agricole. Le calendrier, la cuisine et les retrouvailles permettent de lire ces liens, même lors d'une célébration en ville."}</p>
            </div>
            <div className="fi-item">
              <h3>{"Les récits et la foi"}</h3>
              <p>{"Holi, Diwali, Durga Puja et Buddha Purnima donnent une place aux récits et à la dévotion. Les temples, les maisons et les lieux de pèlerinage proposent des expériences différentes, avec leurs règles propres."}</p>
            </div>
            <div className="fi-item">
              <h3>{"Les arts et les rencontres"}</h3>
              <p>{"Le Festival du désert, la foire de Pushkar et la Journée du yoga font découvrir des pratiques dans des cadres très différents. Un événement culturel, une foire et une journée internationale n'ont pas la même origine."}</p>
            </div>
          </div>
          <style>{`
            .festival-intro {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 8vw;
              padding-top: 100px;
              padding-bottom: 80px;
              background: #fff;
              color: #242727;
              max-width: 1400px;
              margin: 0 auto;
              padding-left: 5vw;
              padding-right: 5vw;
            }
            .festival-intro .eyebrow {
              color: #c6a86d;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              margin-bottom: 24px;
              text-transform: uppercase;
            }
            .festival-intro h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              line-height: 1.15;
              letter-spacing: -1px;
              margin-bottom: 32px;
              color: #242727;
            }
            .festival-intro .fi-left p {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              margin-bottom: 24px;
            }
            .festival-intro .fi-right {
              display: flex;
              flex-direction: column;
            }
            .festival-intro .fi-item {
              padding: 30px 0;
              border-bottom: 1px solid #e3e3da;
            }
            .festival-intro .fi-item:first-child {
              padding-top: 0;
            }
            .festival-intro .fi-item:last-child {
              border-bottom: none;
              padding-bottom: 0;
            }
            .festival-intro .fi-item h3 {
              font-family: "Playfair Display", serif;
              font-size: 24px;
              font-weight: 400;
              color: #242727;
              margin-bottom: 16px;
            }
            .festival-intro .fi-item p {
              font-size: 15px;
              line-height: 1.7;
              color: #555d55;
              margin: 0;
            }
            @media (max-width: 900px) {
              .festival-intro {
                grid-template-columns: 1fr;
                gap: 60px;
                padding-top: 60px;
                padding-bottom: 40px;
              }
              .festival-intro h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </section>
        <nav className="season-nav" aria-label="Choisir une saison">
          <a href="#janvier">Janvier à mars</a>
          <a href="#avril">Avril à juin</a>
          <a href="#juillet">Juillet à septembre</a>
          <a href="#octobre">Octobre à décembre</a>
        </nav>
        <section className="section festival-season" id="janvier">
          <p className="eyebrow">JANVIER</p>
          <h2>L’année commence en couleurs.</h2>
          <div className="page-cards">
            <article className="festival-journal-row">
              <a href="/holi">
                <img src="/holi-opt-960.webp" alt="Holi, le printemps en couleurs" loading="lazy" width="1920" height="1280" decoding="async" srcSet="/holi-opt-480.webp 480w, /holi-opt-960.webp 960w, /holi-opt-1600.webp 1600w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" />
              </a>
              <div>
                <p className="eyebrow">{"Février–mars · Rajasthan & Inde du Nord"}</p>
                <h3>Holi, le printemps en couleurs</h3>
                <p>La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations.</p>
                <a className="text-link" href="/holi">Découvrir cette inspiration</a>
              </div>
            </article>
            <article className="festival-journal-row">
              <a href="/cerfs-volants">
                <img src="/detail-rhythm.jpg" alt="Ahmedabad, le ciel en fête" loading="lazy" width="582" height="414" decoding="async" />
              </a>
              <div>
                <p className="eyebrow">Janvier · Gujarat</p>
                <h3>Ahmedabad, le ciel en fête</h3>
                <p>Les cerfs-volants transforment le ciel d’Ahmedabad autour d’Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête.</p>
                <a className="text-link" href="/cerfs-volants">Découvrir cette inspiration</a>
              </div>
            </article>
            <article className="festival-journal-row">
              <a href="/desert-festival">
                <img src="/jaipur-opt-960.webp" alt="Le désert se met à chanter" loading="lazy" width="4032" height="3024" decoding="async" srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" />
              </a>
              <div>
                <p className="eyebrow">{"Hiver · Jaisalmer & Rajasthan"}</p>
                <h3>Le désert se met à chanter</h3>
                <p>La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle.</p>
                <a className="text-link" href="/desert-festival">Découvrir cette inspiration</a>
              </div>
            </article>
          </div>
        </section>
        <section className="section festival-season" id="avril">
          <p className="eyebrow">AVRIL</p>
          <h2>Le temps des traditions vivantes.</h2>
          <div className="page-cards">
            <article className="festival-journal-row">
              <a href="/baisakhi">
                <img src="/artisan-reference-opt-946.webp" alt="Baisakhi, le Punjab en fête" loading="lazy" width="946" height="570" decoding="async" srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" />
              </a>
              <div>
                <p className="eyebrow">Avril · Punjab</p>
                <h3>Baisakhi, le Punjab en fête</h3>
                <p>Une fête liée aux récoltes et à l’histoire sikhe, qui invite à découvrir le Punjab et Amritsar avec un regard attentif.</p>
                <a className="text-link" href="/baisakhi">Découvrir cette inspiration</a>
              </div>
            </article>
            <article className="festival-journal-row">
              <a href="/buddha-purnima">
                <img src="/varanasi-opt-960.webp" alt="Bodhgaya, au temps du Bouddha" loading="lazy" width="1936" height="1288" decoding="async" srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" />
              </a>
              <div>
                <p className="eyebrow">{"Avril–mai · Bihar & Sarnath"}</p>
                <h3>Bodhgaya, au temps du Bouddha</h3>
                <p>Buddha Purnima rassemble les pratiquants autour de lieux essentiels de la tradition bouddhique. Le voyage invite à comprendre et à observer.</p>
                <a className="text-link" href="/buddha-purnima">Découvrir cette inspiration</a>
              </div>
            </article>
            <article className="festival-journal-row">
              <a href="/yoga-day">
                <img src="/rishikesh-source-opt-960.webp" alt="Pratique du yoga face au Gange à Rishikesh" loading="lazy" width="1200" height="600" decoding="async" srcSet="/rishikesh-source-opt-480.webp 480w, /rishikesh-source-opt-960.webp 960w, /rishikesh-source-opt-1200.webp 1200w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" />
              </a>
              <div>
                <p className="eyebrow">Juin · Rishikesh</p>
                <h3>Le yoga au bord du Gange</h3>
                <p>Un temps pour découvrir la pratique du yoga dans son contexte indien, au-delà d’une simple séance.</p>
                <a className="text-link" href="/yoga-day">Découvrir cette inspiration</a>
              </div>
            </article>
          </div>
        </section>
        <section className="section festival-season" id="juillet">
          <p className="eyebrow">JUILLET</p>
          <h2>La nature et les cultures en fête.</h2>
          <div className="page-cards">
            <article className="festival-journal-row">
              <a href="/onam">
                <img src="/kerala-opt-960.webp" alt="Onam, le Kerala en partage" loading="lazy" width="4032" height="2688" decoding="async" srcSet="/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" />
              </a>
              <div>
                <p className="eyebrow">Août–septembre · Kerala</p>
                <h3>Onam, le Kerala en partage</h3>
                <p>Au Kerala, Onam réunit traditions, décors floraux et repas de fête. Une découverte de la culture locale à travers ses gestes et ses saveurs.</p>
                <a className="text-link" href="/onam">Découvrir cette inspiration</a>
              </div>
            </article>
          </div>
        </section>
        <section className="section festival-season" id="octobre">
          <p className="eyebrow">OCTOBRE</p>
          <h2>La saison des lumières.</h2>
          <div className="page-cards">
            <article className="festival-journal-row">
              <a href="/durga-puja">
                <img src="/artisan-reference-opt-946.webp" alt="Kolkata, l’énergie de Durga Puja" loading="lazy" width="946" height="570" decoding="async" srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" />
              </a>
              <div>
                <p className="eyebrow">Septembre–octobre · Bengale</p>
                <h3>Kolkata, l’énergie de Durga Puja</h3>
                <p>Les créations éphémères, les quartiers et la vie collective donnent à Kolkata une atmosphère particulière pendant Durga Puja.</p>
                <a className="text-link" href="/durga-puja">Découvrir cette inspiration</a>
              </div>
            </article>
            <article className="festival-journal-row">
              <a href="/diwali">
                <img src="/varanasi-opt-960.webp" alt="Diwali, une Inde de lumière" loading="lazy" width="1936" height="1288" decoding="async" srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" />
              </a>
              <div>
                <p className="eyebrow">Octobre–novembre · Plusieurs régions de l’Inde</p>
                <h3>Diwali, une Inde de lumière</h3>
                <p>La fête des lumières se déploie dans les maisons, les rues et les lieux de pratique. Ses traditions varient selon les régions.</p>
                <a className="text-link" href="/diwali">Découvrir cette inspiration</a>
              </div>
            </article>
            <article className="festival-journal-row">
              <a href="/pushkar">
                <img src="/jaipur-opt-960.webp" alt="Pushkar, le Rajasthan se rassemble" loading="lazy" width="4032" height="3024" decoding="async" srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" />
              </a>
              <div>
                <p className="eyebrow">{"Automne · Pushkar & Rajasthan"}</p>
                <h3>Pushkar, le Rajasthan se rassemble</h3>
                <p>La foire et le pèlerinage de Pushkar réunissent plusieurs facettes du Rajasthan. Le voyage demande de distinguer les manifestations et les temps religieux.</p>
                <a className="text-link" href="/pushkar">Découvrir cette inspiration</a>
              </div>
            </article>
          </div>
        </section>
        <section className="calendar-section section">
          <p className="eyebrow">CHOISIR SA PÉRIODE</p>
          <h2>Le calendrier : un repère, pas une date unique.</h2>
          <p>Plusieurs fêtes suivent un calendrier lunaire ou régional : elles changent de date dans notre calendrier d&apos;une année à l&apos;autre. Une célébration peut aussi commencer avant le jour férié et se poursuivre après. Les périodes ci-dessous servent à préparer un projet ; elles ne remplacent pas le programme officiel de votre année.</p>

          <div className="calendar-table-container">
            <table className="calendar-table">
              <caption className="table-caption">Périodes habituelles des dix célébrations présentées</caption>
              <thead>
                <tr>
                  <th>Fête ou événement</th>
                  <th>Période</th>
                  <th>Où la découvrir</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><a href="/holi">Holi</a></td>
                  <td>Février–mars</td>
                  <td>Rajasthan, Braj et Inde du Nord</td>
                </tr>
                <tr>
                  <td><a href="/cerfs-volants">Uttarayan</a></td>
                  <td>Autour du 14 janvier</td>
                  <td>Ahmedabad et Gujarat</td>
                </tr>
                <tr>
                  <td><a href="/desert-festival">Le Festival du désert de Jaisalmer</a></td>
                  <td>Janvier–février, selon l&apos;édition</td>
                  <td>Jaisalmer et dunes de Sam</td>
                </tr>
                <tr>
                  <td><a href="/baisakhi">Baisakhi / Vaisakhi</a></td>
                  <td>Autour du 13–14 avril</td>
                  <td>Punjab - Amritsar, Anandpur Sahib, Talwandi Sabo</td>
                </tr>
                <tr>
                  <td><a href="/buddha-purnima">Buddha Purnima</a></td>
                  <td>Avril–mai, selon la pleine lune</td>
                  <td>Bodhgaya, Sarnath et lieux bouddhiques</td>
                </tr>
                <tr>
                  <td><a href="/yoga-day">La Journée internationale du yoga</a></td>
                  <td>21 juin, chaque année</td>
                  <td>Rishikesh et de nombreuses villes de l&apos;Inde</td>
                </tr>
                <tr>
                  <td><a href="/onam">Onam</a></td>
                  <td>Août–septembre · mois de Chingam</td>
                  <td>Kerala</td>
                </tr>
                <tr>
                  <td><a href="/durga-puja">Durga Puja</a></td>
                  <td>Septembre–octobre</td>
                  <td>Kolkata et Bengale occidental</td>
                </tr>
                <tr>
                  <td><a href="/diwali">Diwali / Deepavali</a></td>
                  <td>Octobre–novembre</td>
                  <td>Plusieurs régions de l&apos;Inde</td>
                </tr>
                <tr>
                  <td><a href="/pushkar">La foire de Pushkar</a></td>
                  <td>Octobre–novembre · période de Kartik Purnima</td>
                  <td>Pushkar, près d&apos;Ajmer au Rajasthan</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="calendar-note">
            Uttarayan est généralement lié à la mi-janvier ; la Journée internationale du yoga a lieu le 21 juin. Pour les autres rendez-vous, vérifiez la date religieuse et, séparément, celle des manifestations publiques. Les courses de bateaux, les concerts ou la présence des animaux à Pushkar peuvent avoir un calendrier différent du temps fort de la fête.
          </p>
          <style>{`
            .calendar-section {
              max-width: 1200px;
              margin: 0 auto;
              padding: 80px 5vw;
              background: #fff;
            }
            .calendar-section .eyebrow {
              color: #c6a86d;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              margin-bottom: 24px;
              text-transform: uppercase;
            }
            .calendar-section h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              line-height: 1.15;
              letter-spacing: -1px;
              margin-bottom: 24px;
              color: #242727;
            }
            .calendar-section > p {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              margin-bottom: 40px;
              max-width: 1000px;
            }
            .calendar-table-container {
              margin-bottom: 40px;
            }
            .table-caption {
              text-align: center;
              color: #767676;
              font-size: 14px;
              padding-bottom: 16px;
              white-space: nowrap;
            }
            .calendar-table {
              width: 100%;
              border-collapse: collapse;
              text-align: left;
            }
            .calendar-table th, .calendar-table td {
              padding: 20px 24px;
              border-bottom: 1px solid #e3e3da;
              font-size: 15px;
              color: #555d55;
            }
            .calendar-table td:first-child, .calendar-table td:first-child a {
              color: #80612f;
              text-decoration: none;
            }
            .calendar-table td:first-child a:hover {
              text-decoration: underline;
            }
            .calendar-table th {
              background-color: #f7f7f3;
              font-weight: 600;
              color: #242727;
            }
            .calendar-note {
              font-size: 14px;
              line-height: 1.7;
              color: #767676;
              max-width: 1000px;
            }
            @media (max-width: 900px) {
              .calendar-section {
                padding: 60px 5vw;
              }
              .calendar-section h2 {
                font-size: 34px;
              }
              .table-caption {
                white-space: normal;
              }
              .calendar-table th, .calendar-table td {
                padding: 16px 12px;
                font-size: 14px;
              }
            }
          `}</style>
        </section>
        <section className="practical-advice-section section">
          <div className="pa-header">
            <p className="eyebrow">ASSISTER, COMPRENDRE, PARTICIPER</p>
            <h2>Choisir la rencontre qui vous ressemble.</h2>
          </div>

          <div className="pa-grid">
            <div className="pa-item">
              <h3>Une cérémonie, une foule ou un moment en petit comité ?</h3>
              <p>La réponse change le programme. Pour écouter des récits et poser des questions, une rencontre préparée ou un parcours avec un guide local est souvent plus adapté qu&apos;un grand rassemblement. Pour découvrir l&apos;énergie d&apos;une ville en fête, choisissez un quartier et un horaire précis, avec du temps pour sortir de la foule. Il est possible de regarder sans participer à un rite.</p>
            </div>
            <div className="pa-item">
              <h3>Combien de temps prévoir ?</h3>
              <p>Gardez une marge autour du jour principal. Les préparatifs, un atelier ou un marché peuvent être aussi intéressants que la cérémonie elle-même. Les déplacements prennent parfois plus de temps et les hébergements les mieux situés se remplissent. Évitez d&apos;arriver juste avant un rendez-vous important ou de réserver un transfert serré immédiatement après.</p>
            </div>
            <div className="pa-item">
              <h3>Photographier et partager avec respect</h3>
              <p>Demandez l&apos;accord des personnes, notamment dans les ateliers, les maisons et près des espaces de prière. Un accès public ne signifie pas que chaque geste peut être photographié. Ne bloquez pas les passages pour obtenir une image et respectez les consignes sur les chaussures, la tenue, le flash ou les appareils. Les captions de nos guides précisent quand une photo représente un lieu ou une tradition plutôt qu&apos;une édition précise du festival.</p>
            </div>
            <div className="pa-item">
              <h3>Avec des enfants ou un besoin de calme</h3>
              <p>Privilégiez une sortie courte, un point de retour simple et un espace où se reposer. Précisez les besoins de mobilité, les allergies et la sensibilité au bruit avant de choisir l&apos;événement. Un repas de fête, une démonstration artisanale ou une petite rencontre permettent aussi de découvrir la culture sans passer une journée entière dans une foule.</p>
            </div>
          </div>

          <div className="pa-footer-item">
            <h3>Vérifier les programmes à la source</h3>
            <p>Les pages ci-dessous expliquent le sens des célébrations. Pour les horaires, les accès et les dates de l&apos;édition, consultez aussi les organismes officiels. Les traditions locales et les programmes évoluent ; un concert, une procession ou une invitation ne doit être considéré comme confirmé qu&apos;après vérification.</p>
          </div>

          <div className="pa-links-container">
            <a href="#">Indian Culture · Festivals of India</a>
            <a href="#">Incredible India · fêtes et événements</a>
            <a href="#">Rajasthan Tourism · Pushkar</a>
          </div>

          <style>{`
            .practical-advice-section {
              max-width: 1200px;
              margin: 0 auto;
              padding: 80px 5vw;
              background: #fff;
            }
            .pa-header {
              margin-bottom: 40px;
            }
            .practical-advice-section .eyebrow {
              color: #c6a86d;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              margin-bottom: 24px;
              text-transform: uppercase;
            }
            .practical-advice-section h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              line-height: 1.15;
              letter-spacing: -1px;
              color: #242727;
              margin-bottom: 0;
            }
            .pa-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 0 60px;
            }
            .pa-item {
              padding: 30px 0;
              border-top: 1px solid #e3e3da;
            }
            .pa-footer-item {
              padding: 30px 0;
              border-top: 1px solid #e3e3da;
            }
            .practical-advice-section h3 {
              font-family: "Playfair Display", serif;
              font-size: 20px;
              font-weight: 400;
              color: #242727;
              margin-bottom: 16px;
            }
            .practical-advice-section p {
              font-size: 15px;
              line-height: 1.7;
              color: #555d55;
              margin: 0;
            }
            .pa-links-container {
              padding-top: 20px;
              border-top: 1px solid #e3e3da;
              display: flex;
              flex-wrap: wrap;
              gap: 24px;
            }
            .pa-links-container a {
              font-size: 14px;
              color: #80612f;
              text-decoration: none;
            }
            .pa-links-container a:hover {
              text-decoration: underline;
            }
            @media (max-width: 900px) {
              .practical-advice-section {
                padding: 60px 5vw;
              }
              .pa-grid {
                grid-template-columns: 1fr;
                gap: 0;
              }
              .practical-advice-section h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </section>
        <section className="bon-moment-section section">
          <div className="bm-container">
            <h2>Choisir le bon moment.</h2>
            <div className="bm-text">
              <p>Vous souhaitez voyager pendant Holi, Diwali ou une fête régionale ? Dites-nous ce qui vous attire : une célébration intime, un événement public, la photographie ou une rencontre culturelle.</p>
              <p>La période, les dates officielles et le niveau d&apos;affluence guideront notre proposition. Nous gardons de la souplesse pour que la fête trouve sa juste place dans votre voyage.</p>
            </div>
          </div>
          <style>{`
            .bon-moment-section {
              background-color: #fff;
              padding: 80px 5vw;
            }
            .bm-container {
              max-width: 1200px;
              margin: 0 auto;
              display: flex;
              gap: 8vw;
              align-items: flex-start;
            }
            .bm-container h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              color: #242727;
              flex: 0 0 40%;
              margin: 0;
            }
            .bm-text {
              flex: 1;
            }
            .bm-text p {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              margin-top: 0;
              margin-bottom: 24px;
            }
            .bm-text p:last-child {
              margin-bottom: 0;
            }
            @media (max-width: 900px) {
              .bon-moment-section {
                padding: 60px 5vw;
              }
              .bm-container {
                flex-direction: column;
                gap: 30px;
              }
              .bm-container h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </section>
        <section className="page-cta section" style={{ borderTop: "1px solid #80612f" }}>
          <p className="eyebrow">LA SUITE S’ÉCRIT AVEC VOUS</p>
          <h2>Et si nous en parlions ?</h2>
          <p>Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.</p>
          <a className="button gold" href="/creer-mon-voyage?envie=Un%20voyage%20autour%20des%20festivals">Créons votre voyage</a>
        </section>
        <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora">
          <div className="why-heading">
            <div>
              <p className="eyebrow">L’ATTENTION INDEORA</p>
              <h2>Pourquoi voyager
                <em>avec Indeora ?</em>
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
