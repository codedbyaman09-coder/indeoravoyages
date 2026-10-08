export default function Page() {
    return (
        <>
            <a className="skip-link" href="#main-content">
                {"Aller au contenu"}
            </a>

            <main id="main-content">
                <section className="page-hero">
                    <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane">
                        <a href="/">{"Accueil"}</a>
                        <span>{"/"}</span>
                        <span>
                            {"Voyage Tamil Nadu · Kerala · Karnataka — circuit privé sur mesure"}
                        </span>
                    </nav>

                    <img
                        src="/kerala-opt-1600.webp"
                        alt="L’Inde des eaux  et des temples. "
                        width="4032"
                        height="2688"
                        decoding="async"
                        fetchPriority="high"
                        srcSet="/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w"
                        sizes="100vw"
                    />

                    <div>
                        <p className="eyebrow">
                            {"DESTINATION · Tamil Nadu · Kerala · Karnataka"}
                        </p>

                        <h1>
                            {"L’Inde des eaux"}
                            <br />
                            <em>{"et des temples."}</em>
                        </h1>

                        <p>
                            {"Au Sud, les cultures et les paysages changent d’une étape à l’autre. Temples vivants, maisons de caractère, collines et backwaters invitent à varier les découvertes."}
                        </p>
                    </div>
                </section>

                <section className="postage-strip" aria-label="Notre signature">
                    <div className="postage-copy">
                        <p className="eyebrow">{"VOYAGER AUTREMENT"}</p>

                        <h2>
                            {"L’Inde commence là où les itinéraires s’arrêtent."}
                        </h2>

                        <p>
                            {"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
                        </p>
                    </div>

                    <div
                        className="postage-seal original-indeora-stamp"
                        aria-hidden="true"
                    ></div>
                </section>

                <section className="page-text section" id="lecture-1">
                    <h2>{"Prendre le temps de découvrir."}</h2>

                    <div>
                        <p>
                            {"Au Sud, les cultures et les paysages changent d’une étape à l’autre. Temples vivants, maisons de caractère, collines et backwaters invitent à varier les découvertes."}
                        </p>

                        <p>
                            {"Votre itinéraire se construit à partir de vos dates, de la durée du séjour et des distances entre les étapes. Nous vous aidons à choisir une région ou à en associer plusieurs lorsque le rythme le permet."}
                        </p>
                    </div>
                </section>

                <section className="section">
                    <div className="page-cards">
                        <a className="page-card" href="/parfums-du-sud">
                            <img
                                src="/kerala-opt-960.webp"
                                alt="Du Tamil Nadu au Kerala"
                                loading="lazy"
                                width="4032"
                                height="2688"
                                decoding="async"
                                srcSet="/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w"
                                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
                            />

                            <div>
                                <p className="eyebrow">{"12 jours suggérés"}</p>
                                <h3>{"Du Tamil Nadu au Kerala"}</h3>

                                <p>
                                    {"Des temples aux backwaters, entre culture et douceur."}
                                </p>

                                <span className="text-link">
                                    {"Découvrir ce voyage"}
                                </span>
                            </div>
                        </a>

                        <a className="page-card" href="/karnataka">
                            <img
                                src="/artisan-reference-opt-946.webp"
                                alt="Le Karnataka, terres de royaumes"
                                loading="lazy"
                                width="946"
                                height="570"
                                decoding="async"
                                srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
                                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
                            />

                            <div>
                                <p className="eyebrow">{"Voyage à personnaliser"}</p>
                                <h3>{"Le Karnataka, terres de royaumes"}</h3>
                                <p>{"Mysore, Coorg et Hampi, avant Goa."}</p>

                                <span className="text-link">
                                    {"Découvrir ce voyage"}
                                </span>
                            </div>
                        </a>
                    </div>
                </section>

                <section className="page-text section" id="lecture-2">
                    <h2>{"Une organisation à votre mesure."}</h2>

                    <div>
                        <p>
                            {"Les hébergements, les visites et les transports sont précisés dans une proposition écrite. Nous pouvons prévoir un chauffeur privé et des guides francophones selon le parcours et les disponibilités."}
                        </p>

                        <p>
                            {"Le meilleur moment dépend des étapes choisies et de ce que vous souhaitez vivre. Nous vérifions les conditions locales avant de confirmer votre voyage."}
                        </p>
                    </div>
                </section>

                <section className="page-cta section">
                    <p className="eyebrow">{"LA SUITE S’ÉCRIT AVEC VOUS"}</p>
                    <h2>{"Et si nous en parlions ?"}</h2>

                    <p>
                        {"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}
                    </p>

                    <a
                        className="button gold"
                        href="/creer-mon-voyage?envie=Tamil%20Nadu%20%C2%B7%20Kerala%20%C2%B7%20Karnataka"
                    >
                        {"Créons votre voyage"}
                    </a>
                </section>

                <section
                    className="why-indeora section"
                    aria-label="Pourquoi voyager avec Indeora"
                >
                    <div className="why-heading">
                        <div>
                            <p className="eyebrow">{"L’ATTENTION INDEORA"}</p>

                            <h2>
                                {"Pourquoi voyager "}
                                <em>{"avec Indeora ?"}</em>
                            </h2>
                        </div>

                        <a className="text-link" href="/a-propos">
                            {"Rencontrer notre équipe →"}
                        </a>
                    </div>

                    <div className="why-grid">
                        <article>
                            <span
                                className="why-illustration why-illustration-1"
                                aria-hidden="true"
                            ></span>

                            <h3>{"Experts locaux"}</h3>

                            <p>
                                {"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
                            </p>
                        </article>

                        <article>
                            <span
                                className="why-illustration why-illustration-2"
                                aria-hidden="true"
                            ></span>

                            <h3>{"Voyages sur mesure"}</h3>

                            <p>
                                {"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
                            </p>
                        </article>

                        <article>
                            <span
                                className="why-illustration why-illustration-3"
                                aria-hidden="true"
                            ></span>

                            <h3>{"Guides privés"}</h3>

                            <p>
                                {"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
                            </p>
                        </article>

                        <article>
                            <span
                                className="why-illustration why-illustration-4"
                                aria-hidden="true"
                            ></span>

                            <h3>{"Assistance voyage 24h/24 et 7j/7"}</h3>

                            <p>
                                {"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."}
                            </p>
                        </article>
                    </div>
                </section>
            </main>
        </>
    );
}