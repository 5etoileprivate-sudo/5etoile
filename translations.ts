export type Language = "fr" | "es" | "ca" | "en";

export interface TranslationSchema {
  header: {
    whyUs: string;
    plans: string;
    nfcAi: string;
    faq: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    subtitle: string;
    ctaPlans: string;
    ctaNfc: string;
    trustTitle: string;
    trustScore: string;
    nfcDevice: string;
    nfcTitle: string;
    nfcSubtitle: string;
    nfcGoogle: string;
    nfcSecure: string;
    reviewsTitle: string;
    reviewsStat: string;
    locationBadge: string;
  };
  whyUs: {
    badge: string;
    title: string;
    subtitle: string;
    learnMore: string;
    feature1Title: string;
    feature1Desc: string;
    feature2Title: string;
    feature2Desc: string;
    feature3Title: string;
    feature3Desc: string;
    feature4Title: string;
    feature4Desc: string;
  };
  pricing: {
    badge: string;
    title: string;
    compareAll: string;
    minimumEngagement: string;
    recommendation: string;
    months: string;
    selectBtn: string;
    popular: string;
    soldOut: string;
    plans: {
      basic: {
        name: string;
        monthlyAvis: string;
        features: string[];
      };
      starter: {
        name: string;
        monthlyAvis: string;
        features: string[];
      };
      growth: {
        name: string;
        monthlyAvis: string;
        features: string[];
      };
      premium: {
        name: string;
        monthlyAvis: string;
        features: string[];
      };
    };
    securePaymentTitle: string;
    securePaymentDesc: string;
  };
  products: {
    badge: string;
    title: string;
    subtitle: string;
    exploreTech: string;
    nfcTitle: string;
    nfcSubtitle: string;
    nfcDesc: string;
    nfcUnitLabel: string;
    nfcUnitTitle: string;
    nfcUnitDesc: string;
    nfcPackLabel: string;
    nfcPackTitle: string;
    nfcPackDesc: string;
    nfcPackBadge: string;
    nfcFooterFreeShipping: string;
    nfcFooterNoSub: string;
    aiLabel: string;
    aiTitle: string;
    aiOneTime: string;
    aiDesc: string;
    aiFeat1Title: string;
    aiFeat1Desc: string;
    aiFeat2Title: string;
    aiFeat2Desc: string;
    aiFeat3Title: string;
    aiFeat3Desc: string;
    aiCta: string;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    viewAll: string;
    items: { q: string; a: string }[];
  };
  ctaBanner: {
    title: string;
    subtitle: string;
    btn: string;
    guarantee: string;
  };
  footer: {
    bio: string;
    solutions: string;
    support: string;
    contact: string;
    plansLink: string;
    nfcLink: string;
    aiLink: string;
    faqLink: string;
    termsLink: string;
    privacyLink: string;
    emailLabel: string;
    perimeter: string;
    whatsappSupport: string;
    rights: string;
  };
  checkout: {
    title: string;
    summaryTitle: string;
    emptyCart: string;
    recomended: string;
    addAiTitle: string;
    addAiDesc: string;
    addAiBtn: string;
    addNfcTitle: string;
    addNfcDesc: string;
    addNfcBtn: string;
    monthlySub: string;
    setupFee: string;
    totalToday: string;
    formTitle: string;
    companyLabel: string;
    companyPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    agreeLabel: string;
    submitBtn: string;
    secureLabel: string;
    successTitle: string;
    successDesc1: string;
    successDesc2: string;
    closeBtn: string;
    errors: {
      name: string;
      email: string;
      phone: string;
      company: string;
      agree: string;
    };
  };
  onboarding: {
    title: string;
    subtitle: string;
    orderLabel: string;
    urlLabel: string;
    urlPlaceholder: string;
    submitBtn: string;
    loadingBtn: string;
    successTitle: string;
    successDesc: string;
    errorTitle: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  fr: {
    header: {
      whyUs: "Pourquoi nous ?",
      plans: "Nos Forfaits",
      nfcAi: "Plaques NFC & IA",
      faq: "FAQ",
      cta: "Voir nos forfaits",
    },
    hero: {
      badge: "N°1 de l'E-réputation locale en magasin",
      titleStart: "Propulsez votre fiche",
      titleAccent: "Google Maps",
      titleEnd: "et doublez vos clients.",
      subtitle: "Plaques NFC intelligentes en magasin + Stratégie d'acquisition d'avis automatisée. Ciblez le sommet des recherches locales.",
      ctaPlans: "Voir nos forfaits",
      ctaNfc: "Découvrir les Plaques NFC",
      trustTitle: "+500 commerces propulsés",
      trustScore: "★ Score moyen SEO local : +87% de visibilité",
      nfcDevice: "NFC SMART DEVICE",
      nfcTitle: "Laissez-nous un Avis",
      nfcSubtitle: "Approchez votre smartphone de la plaque",
      nfcGoogle: "Google My Business",
      nfcSecure: "100% SECURE & CONTACTLESS",
      reviewsTitle: "Avis récoltés",
      reviewsStat: "+150 en 1 mois",
      locationBadge: "SEO Local Optimisé",
    },
    whyUs: {
      learnMore: "En savoir plus sur notre méthodologie →",
      badge: "Arguments de Confiance",
      title: "Pourquoi faire confiance à 5 Estrelles ?",
      subtitle: "Nous construisons votre présence en ligne sur des bases solides, sécurisées et orientées vers le retour sur investissement rapide.",
      feature1Title: "Avis géolocalisés",
      feature1Desc: "Les avis proviennent de profils réels situés dans votre zone de chalandise pour un effet naturel et positif sur l'algorithme Google.",
      feature2Title: "TVA Déductible",
      feature2Desc: "Toutes nos offres s'accompagnent de factures professionnelles pour déduire les frais en charge marketing et récupérer la TVA (20%).",
      feature3Title: "Rapports mensuels",
      feature3Desc: "Suivez votre croissance grâce à un rapport complet détaillé envoyé chaque mois (évolution des avis, portée Google Maps, clics vers le site).",
      feature4Title: "Confidentialité garantie",
      feature4Desc: "Vos données de facturation et d'accès sont cryptées. Nos méthodes sont 100% sécurisées pour votre fiche établissement Google.",
    },
    pricing: {
      compareAll: "Comparer tous les forfaits en détail →",
      badge: "Plans Tarifaires",
      title: "Nos Forfaits Mensuels",
      minimumEngagement: "Engagement de 3 mois minimum",
      recommendation: "Recommandé pour un référencement naturel et durable sans alerte des filtres Google.",
      months: "/ mois",
      selectBtn: "Choisir",
      popular: "★ POPULAIRE",
      soldOut: "COMPLET",
      plans: {
        basic: {
          name: "Plan Basic",
          monthlyAvis: "10 avis mensuels",
          features: [
            "10 avis Google 5 étoiles par mois",
            "Avis 100% géolocalisés en France",
            "Facture mensuelle (TVA déductible)",
            "Support client par email",
          ],
        },
        starter: {
          name: "Plan Starter",
          monthlyAvis: "20 avis mensuels",
          features: [
            "20 avis Google 5 étoiles par mois",
            "Avis 100% géolocalisés en France",
            "Facture mensuelle (TVA déductible)",
            "Rapports de résultats trimestriels",
            "Option Plaque NFC disponible (+20€)",
            "Support client prioritaire",
          ],
        },
        growth: {
          name: "Plan Growth",
          monthlyAvis: "50 avis mensuels",
          features: [
            "50 avis Google 5 étoiles par mois",
            "Avis 100% géolocalisés en France",
            "Facture mensuelle (TVA déductible)",
            "Rapports de résultats mensuels",
            "Option Plaque NFC disponible (+20€)",
            "Garantie de discrétion absolue",
            "Support dédié par WhatsApp",
          ],
        },
        premium: {
          name: "Plan Premium",
          monthlyAvis: "100 avis mensuels",
          features: [
            "100 avis Google 5 étoiles par mois",
            "Avis 100% géolocalisés en France",
            "Plaques NFC intelligentes INCLUSES (x2)",
            "Automatisation des réponses IA OFFERTE",
            "Rapports mensuels détaillés + audit",
            "Garantie de discrétion absolue",
            "Support VIP 7j/7 direct",
          ],
        },
      },
      securePaymentTitle: "Paiement 100% Sécurisé",
      securePaymentDesc: "Toutes les transactions sont chiffrées SSL. Sans engagement long terme au-delà du forfait sélectionné. Facturation marketing TVA déductible.",
    },
    products: {
      exploreTech: "Découvrir nos technologies NFC & IA →",
      badge: "Équipements & Solutions IA",
      title: "Boosters de Vente Directe",
      subtitle: "Commandez vos plaques NFC physiques ou activez notre solution d'intelligence artificielle pour vos réponses clients.",
      nfcTitle: "Matériel NFC en Magasin",
      nfcSubtitle: "Plaques & Affiches intelligentes sans contact",
      nfcDesc: "Le moyen le plus efficace d'inciter vos clients physiques à laisser un avis avant de quitter votre commerce. Sans contact, instantané et compatible avec tous les smartphones récents (iOS et Android).",
      nfcUnitLabel: "OFFRE UNITAIRE",
      nfcUnitTitle: "1 Plaque NFC",
      nfcUnitDesc: "Idéal pour démarrer ou pour un seul guichet.",
      nfcPackLabel: "PACK DE 3",
      nfcPackTitle: "2 Achetées = 1 Offerte",
      nfcPackDesc: "Recommandé pour équiper plusieurs comptoirs ou vitrines.",
      nfcPackBadge: "SPÉCIAL",
      nfcFooterFreeShipping: "Livraison 48h gratuite",
      nfcFooterNoSub: "Sans abonnement requis",
      aiLabel: "Innovation IA",
      aiTitle: "Automatisation IA",
      aiOneTime: "Activation unique",
      aiDesc: "Notre système d'Intelligence Artificielle de pointe se connecte à votre compte Google My Business et répond automatiquement à tous vos avis (positifs comme négatifs) en moins de 2 minutes.",
      aiFeat1Title: "Boost SEO Local Majeur",
      aiFeat1Desc: "Google récompense les fiches qui répondent rapidement en augmentant leur classement.",
      aiFeat2Title: "Zéro Effort & Gain de Temps",
      aiFeat2Desc: "Ne perdez plus des heures à rédiger des réponses. L'IA s'occupe de tout en toute autonomie.",
      aiFeat3Title: "Filtre anti-mauvais avis",
      aiFeat3Desc: "Les avis négatifs reçoivent des réponses diplomates pour désamorcer les conflits.",
      aiCta: "Activer l'option Automatisation IA",
    },
    faq: {
      viewAll: "Consulter la FAQ complète →",
      badge: "FAQ",
      title: "Questions Fréquentes",
      subtitle: "Tout ce que vous devez savoir pour booster vos avis Google sereinement.",
      items: [
        {
          q: "Comment fonctionnent les plaques NFC 5 Estrelles ?",
          a: "Nos plaques et affiches intègrent une puce NFC et un QR code unique. En magasin, vos clients approchent simplement leur smartphone (sans installer d'application) ou scannent le QR code. Ils sont redirigés instantanément sur votre page d'avis Google My Business pour vous laisser une note 5 étoiles en moins de 5 secondes.",
        },
        {
          q: "Les avis proviennent-ils de vrais comptes ?",
          a: "Oui, absolument. Nous mettons en œuvre une stratégie d'acquisition via vos clients réels à l'aide des supports NFC et d'outils digitaux. Pour nos abonnements de boost d'avis, les contributions proviennent d'utilisateurs réels et actifs, géolocalisés dans votre région, afin de respecter les algorithmes de Google et garantir une discrétion totale.",
        },
        {
          q: "L'engagement de 3 mois est-il obligatoire ?",
          a: "Oui. Pour que le référencement local Google (SEO Local) soit naturel et durable, les avis doivent être injectés de façon progressive. Une montée en puissance sur 3 mois minimum permet d'ancrer votre fiche dans les premiers résultats de recherche locale de manière pérenne sans éveiller les soupçons des algorithmes Google.",
        },
        {
          q: "Comment fonctionne l'Upsell 'Automatisation IA' ?",
          a: "Notre IA est directement connectée à votre fiche Google My Business. Dès qu'un client dépose un avis (positif ou négatif), notre système rédige et publie une réponse personnalisée et optimisée pour le SEO local dans la minute. Cela montre à Google que vous êtes très réactif, améliore votre score de référencement, et vous libère un temps précieux.",
        },
        {
          q: "Puis-je déduire ces abonnements de mes charges ?",
          a: "Tout à fait. À chaque prélèvement, nous vous fournissons une facture d'honoraires de conseil et marketing avec TVA. Vous pouvez déduire l'intégralité du montant de vos charges d'entreprise et récupérer la TVA.",
        },
      ],
    },
    ctaBanner: {
      title: "Prêt à booster votre image ?",
      subtitle: "Profitez de nos solutions clés en main d'acquisition d'avis 5 étoiles et hissez votre fiche Google My Business au sommet de votre ville.",
      btn: "Voir nos offres",
      guarantee: "★ Sans risque d'exclusion • Facturation TVA de conseil déductible",
    },
    footer: {
      bio: "Agence d'optimisation d'e-réputation locale. Propulsez votre commerce au sommet de la visibilité sur Google Maps.",
      solutions: "Solutions",
      support: "Support",
      contact: "Contact",
      plansLink: "Forfaits Mensuels",
      nfcLink: "Plaques NFC Physiques",
      aiLink: "Automatisation IA",
      faqLink: "FAQ",
      termsLink: "CGV / CGU",
      privacyLink: "Politique de confidentialité",
      emailLabel: "Email :",
      perimeter: "Périmètre : France métropolitaine, Belgique & Suisse.",
      whatsappSupport: "Support : WhatsApp 7j/7 pour partenaires Growth & Premium.",
      rights: "Tous droits réservés.",
    },
    checkout: {
      title: "Votre Configuration",
      summaryTitle: "Résumé de la commande",
      emptyCart: "Aucun forfait ou matériel sélectionné.",
      recomended: "RECOMMANDÉ",
      addAiTitle: "Ajouter l'Option Automatisation IA",
      addAiDesc: "L'IA répond automatiquement à 100% de vos avis.",
      addAiBtn: "Ajouter au panier (+69,95€)",
      addNfcTitle: "Ajouter la Plaque NFC en magasin",
      addNfcDesc: "Récoltez les avis directement au guichet/comptoir.",
      addNfcBtn: "Ajouter au panier (+20,00€)",
      monthlySub: "Abonnement mensuel (Engagement 3 mois) :",
      setupFee: "Frais initiaux (plaques / IA unique) :",
      totalToday: "Total estimé aujourd'hui :",
      formTitle: "Vos coordonnées professionnelles",
      companyLabel: "Nom de l'entreprise *",
      companyPlaceholder: "Boulangerie Durand, Cabinet XYZ...",
      nameLabel: "Nom complet du responsable *",
      namePlaceholder: "Jean Dupont",
      emailLabel: "Adresse e-mail professionnelle *",
      emailPlaceholder: "contact@entreprise.fr",
      phoneLabel: "Téléphone de contact *",
      phonePlaceholder: "06 12 34 56 78",
      agreeLabel: "J'accepte que l'équipe 5 Estrelles me contacte par téléphone pour activer mes services et valider l'adresse de livraison de mon matériel. *",
      submitBtn: "Confirmer ma demande",
      secureLabel: "Sécurisation SSL • Données cryptées",
      successTitle: "Demande Enregistrée !",
      successDesc1: "Merci pour votre intérêt pour 5 Estrelles.",
      successDesc2: "Un conseiller e-réputation va vous recontacter par téléphone sous 24h pour finaliser le raccordement technique de votre compte Google et la facturation.",
      closeBtn: "Fermer la fenêtre",
      errors: {
        name: "Le nom est obligatoire",
        email: "Un email valide est obligatoire",
        phone: "Le téléphone est obligatoire",
        company: "Le nom de l'entreprise est obligatoire",
        agree: "Vous devez accepter d'être recontacté",
      },
    },
    onboarding: {
      title: "Configuration de votre compte",
      subtitle: "Merci pour votre achat ! Veuillez saisir le lien de votre fiche Google Business pour commencer la configuration de vos outils.",
      orderLabel: "Numéro de Commande Shopify",
      urlLabel: "Lien de votre fiche Google Business",
      urlPlaceholder: "https://g.page/r/...",
      submitBtn: "Enregistrer ma fiche Google",
      loadingBtn: "Enregistrement en cours...",
      successTitle: "Configuration lancée !",
      successDesc: "Merci ! Votre fiche Google a été liée à votre commande. Nous préparons votre matériel et vos outils.",
      errorTitle: "Une erreur est survenue lors de la liaison. Veuillez réessayer."
    },
  },
  es: {
    header: {
      whyUs: "¿Por qué nosotros?",
      plans: "Nuestros Planes",
      nfcAi: "Placas NFC e IA",
      faq: "FAQ",
      cta: "Ver nuestros planes",
    },
    hero: {
      badge: "N°1 en E-reputación local en tiendas",
      titleStart: "Impulse su ficha de",
      titleAccent: "Google Maps",
      titleEnd: "y duplique sus clientes.",
      subtitle: "Placas NFC inteligentes en tienda + Estrategia de adquisición de reseñas automatizada. Apunte a la cima de las búsquedas locales.",
      ctaPlans: "Ver nuestros planes",
      ctaNfc: "Descubrir las Placas NFC",
      trustTitle: "+500 negocios impulsados",
      trustScore: "★ Puntuación media SEO local: +87% de visibilidad",
      nfcDevice: "DISPOSITIVO INTELIGENTE NFC",
      nfcTitle: "Déjenos una Reseña",
      nfcSubtitle: "Acerque su smartphone a la placa",
      nfcGoogle: "Google My Business",
      nfcSecure: "100% SEGURO Y SIN CONTACTO",
      reviewsTitle: "Reseñas obtenidas",
      reviewsStat: "+150 en 1 mes",
      locationBadge: "SEO Local Optimizado",
    },
    whyUs: {
      learnMore: "Saber más sobre nuestra metodología →",
      badge: "Argumentos de Confianza",
      title: "¿Por qué confiar en 5 Estrelles?",
      subtitle: "Construimos su presencia en línea sobre bases sólidas, seguras y orientadas a un rápido retorno de inversión.",
      feature1Title: "Reseñas geolocalizadas",
      feature1Desc: "Las reseñas provienen de perfiles reales ubicados en su área comercial para lograr un impacto natural y positivo en el algoritmo de Google.",
      feature2Title: "TVA Deducible",
      feature2Desc: "Todas nuestras ofertas incluyen facturas profesionales para deducir los gastos en marketing y recuperar el IVA (20%).",
      feature3Title: "Informes mensuales",
      feature3Desc: "Siga su crecimiento con un informe mensual detallado (evolución de reseñas, alcance en Google Maps, clics al sitio web).",
      feature4Title: "Confidencialidad garantizada",
      feature4Desc: "Sus datos de facturación y acceso están encriptados. Métodos 100% seguros para su perfil de negocio en Google.",
    },
    pricing: {
      compareAll: "Comparar todos los planes al detalle →",
      badge: "Planes de Precios",
      title: "Nuestros Planes Mensuales",
      minimumEngagement: "Compromiso mínimo de 3 meses",
      recommendation: "Recomendado para un posicionamiento natural y duradero sin alertas en los filtros de Google.",
      months: "/ mes",
      selectBtn: "Elegir",
      popular: "★ POPULAR",
      soldOut: "COMPLETO",
      plans: {
        basic: {
          name: "Plan Basic",
          monthlyAvis: "10 reseñas mensuales",
          features: [
            "10 reseñas Google de 5 estrellas al mes",
            "Reseñas 100% geolocalizadas en España",
            "Factura mensual (IVA deducible)",
            "Soporte al cliente por correo electrónico",
          ],
        },
        starter: {
          name: "Plan Starter",
          monthlyAvis: "20 reseñas mensuales",
          features: [
            "20 reseñas Google de 5 estrellas al mes",
            "Reseñas 100% geolocalizadas en España",
            "Factura mensual (IVA deducible)",
            "Informes de resultados trimestrales",
            "Opción de Placa NFC disponible (+20€)",
            "Soporte al cliente prioritario",
          ],
        },
        growth: {
          name: "Plan Growth",
          monthlyAvis: "50 reseñas mensuales",
          features: [
            "50 reseñas Google de 5 estrellas al mes",
            "Reseñas 100% geolocalizadas en España",
            "Factura mensual (IVA deducible)",
            "Informes de resultados mensuales",
            "Opción de Placa NFC disponible (+20€)",
            "Garantía de discreción absoluta",
            "Soporte dedicado por WhatsApp",
          ],
        },
        premium: {
          name: "Plan Premium",
          monthlyAvis: "100 reseñas mensuales",
          features: [
            "100 reseñas Google de 5 estrellas al mes",
            "Reseñas 100% geolocalizadas en España",
            "Placas NFC inteligentes INCLUIDAS (x2)",
            "Automatización de respuestas con IA GRATIS",
            "Informes mensuales detallados + auditoría",
            "Garantía de discreción absoluta",
            "Soporte VIP 7j/7 directo",
          ],
        },
      },
      securePaymentTitle: "Pago 100% Seguro",
      securePaymentDesc: "Todas las transacciones están cifradas con SSL. Sin compromiso a largo plazo más allá del plan seleccionado. Facturación de marketing con IVA deducible.",
    },
    products: {
      exploreTech: "Descubrir nuestras tecnologías NFC e IA →",
      badge: "Equipos y Soluciones de IA",
      title: "Impulsores de Venta Directa",
      subtitle: "Solicite sus placas NFC físicas o active nuestra solución de inteligencia artificial para responder a sus clientes.",
      nfcTitle: "Material NFC en Tienda",
      nfcSubtitle: "Placas y carteles inteligentes sin contacto",
      nfcDesc: "La forma más efectiva de incentivar a sus clientes físicos a dejar una reseña antes de salir de su negocio. Sin contacto, instantáneo y compatible con todos los smartphones recientes (iOS y Android).",
      nfcUnitLabel: "OFERTA UNITARIA",
      nfcUnitTitle: "1 Placa NFC",
      nfcUnitDesc: "Ideal para comenzar o para un único mostrador.",
      nfcPackLabel: "PACK DE 3",
      nfcPackTitle: "Compre 2 = Reciba 1 Gratis",
      nfcPackDesc: "Recomendado para equipar varios mostradores o escaparates.",
      nfcPackBadge: "ESPECIAL",
      nfcFooterFreeShipping: "Envío 48h gratis",
      nfcFooterNoSub: "Sin suscripción requerida",
      aiLabel: "Innovación IA",
      aiTitle: "Automatización con IA",
      aiOneTime: "Pago único de activación",
      aiDesc: "Nuestro sistema de Inteligencia Artificial de vanguardia se conecta a su cuenta de Google My Business y responde automáticamente a todas sus reseñas (positivas y negativas) en menos de 2 minutos.",
      aiFeat1Title: "Gran Impulso al SEO Local",
      aiFeat1Desc: "Google recompensa los perfiles que responden rápidamente subiéndolos de rango en las búsquedas.",
      aiFeat2Title: "Cero Esfuerzo y Ahorro de Tiempo",
      aiFeat2Desc: "No pierda más horas escribiendo respuestas. La IA se encarga de todo de manera autónoma.",
      aiFeat3Title: "Filtro Anti-Reseñas Negativas",
      aiFeat3Desc: "Las reseñas negativas reciben respuestas diplomáticas para desactivar los conflictos.",
      aiCta: "Activar opción de Automatización con IA",
    },
    faq: {
      viewAll: "Consultar la FAQ completa →",
      badge: "FAQ",
      title: "Preguntas Frecuentes",
      subtitle: "Todo lo que necesita saber para aumentar sus opiniones en Google con total tranquilidad.",
      items: [
        {
          q: "¿Cómo funcionan las placas NFC de 5 Estrelles?",
          a: "Nuestras placas y carteles integran un chip NFC y un código QR único. En la tienda, sus clientes simplemente acercan su smartphone (sin instalar ninguna aplicación) o escanean el código QR. Son redirigidos instantáneamente a su página de reseñas de Google para dejar una valoración de 5 estrellas en menos de 5 segundos.",
        },
        {
          q: "¿Las reseñas provienen de cuentas reales?",
          a: "Sí, absolutamente. Implementamos una estrategia de adquisición a través de sus clientes reales utilizando los soportes NFC y herramientas digitales. Para nuestros planes de aumento de opiniones, las contribuciones provienen de usuarios reales y activos, geolocalizados en su región, con el fin de respetar los algoritmos de Google y garantizar total discreción.",
        },
        {
          q: "¿Es obligatorio el compromiso de 3 meses?",
          a: "Sí. Para que el posicionamiento SEO local de Google sea natural y duradero, las reseñas deben incorporarse progresivamente. Un aumento gradual durante un mínimo de 3 meses permite consolidar su ficha en los primeros resultados de búsqueda local de forma permanente sin activar alertas en los algoritmos de Google.",
        },
        {
          q: "¿Cómo funciona la automatización con IA?",
          a: "Nuestra IA se conecta directamente a su ficha de Google My Business. Tan pronto como un cliente publica una reseña (ya sea positiva o negativa), nuestro sistema redacta y publica una respuesta personalizada y optimizada para el SEO local en menos de un minuto. Esto le demuestra a Google su reactividad, mejora su posicionamiento y le ahorra un tiempo valioso.",
        },
        {
          q: "¿Puedo deducir estas suscripciones de mis gastos?",
          a: "Por supuesto. Con cada cobro, le emitimos una factura profesional de servicios de consultoría y marketing con IVA deducible. Puede registrar el importe total como gasto de marketing de su empresa y recuperar el IVA.",
        },
      ],
    },
    ctaBanner: {
      title: "¿Listo para potenciar tu imagen?",
      subtitle: "Aproveche nuestras soluciones llave en mano de adquisición de reseñas de 5 estrellas y lleve su perfil de Google My Business a la cima de su ciudad.",
      btn: "Ver nuestras ofertas",
      guarantee: "★ Sin riesgo de exclusión • Facturación de consultoría con IVA deducible",
    },
    footer: {
      bio: "Agencia de optimización de reputación local en línea. Impulse su negocio a la cima de la visibilidad en Google Maps.",
      solutions: "Soluciones",
      support: "Soporte",
      contact: "Contacto",
      plansLink: "Planes Mensuales",
      nfcLink: "Placas NFC Físicas",
      aiLink: "Automatización con IA",
      faqLink: "FAQ",
      termsLink: "Condiciones Generales",
      privacyLink: "Política de privacidad",
      emailLabel: "Email:",
      perimeter: "Ámbito: España continental, Baleares, Canarias y Europa.",
      whatsappSupport: "Soporte: WhatsApp 7/7 para socios Growth y Premium.",
      rights: "Todos los derechos reservados.",
    },
    checkout: {
      title: "Su Configuración",
      summaryTitle: "Resumen del pedido",
      emptyCart: "No se ha seleccionado ningún plan o material.",
      recomended: "RECOMENDADO",
      addAiTitle: "Añadir Opción de Automatización con IA",
      addAiDesc: "La IA responde automáticamente al 100% de sus reseñas.",
      addAiBtn: "Añadir al carrito (+69,95€)",
      addNfcTitle: "Añadir Placa NFC de tienda",
      addNfcDesc: "Recopile opiniones directamente en el mostrador.",
      addNfcBtn: "Añadir al carrito (+20,00€)",
      monthlySub: "Suscripción mensual (Compromiso de 3 meses):",
      setupFee: "Gastos iniciales (placas / IA única):",
      totalToday: "Total estimado hoy:",
      formTitle: "Sus datos profesionales",
      companyLabel: "Nombre de la empresa *",
      companyPlaceholder: "Panadería Durand, Despacho XYZ...",
      nameLabel: "Nombre completo del responsable *",
      namePlaceholder: "Juan Pérez",
      emailLabel: "Dirección de correo profesional *",
      emailPlaceholder: "contacto@empresa.es",
      phoneLabel: "Teléfono de contacto *",
      phonePlaceholder: "612 34 56 78",
      agreeLabel: "Acepto que el equipo de 5 Estrelles se ponga en contacto conmigo por teléfono para activar los servicios y validar la dirección de envío del material. *",
      submitBtn: "Confirmar mi solicitud",
      secureLabel: "Seguridad SSL • Datos encriptados",
      successTitle: "¡Solicitud Registrada!",
      successDesc1: "Gracias por su interés en 5 Estrelles.",
      successDesc2: "Un asesor de reputación se pondrá en contacto con usted por teléfono en un plazo de 24 horas para finalizar el raccordamiento técnico de su cuenta de Google y la facturación.",
      closeBtn: "Cerrar ventana",
      errors: {
        name: "El nombre es obligatorio",
        email: "Se requiere un correo electrónico válido",
        phone: "El teléfono es obligatorio",
        company: "El nombre de la empresa es obligatorio",
        agree: "Debe aceptar ser contactado",
      },
    },
    onboarding: {
      title: "Configuración de tu cuenta",
      subtitle: "¡Gracias por tu compra! Por favor, introduce el enlace de tu ficha de Google Business para comenzar la configuración de tus herramientas.",
      orderLabel: "Número de Pedido Shopify",
      urlLabel: "Enlace de tu ficha de Google Business",
      urlPlaceholder: "https://g.page/r/...",
      submitBtn: "Registrar mi ficha de Google",
      loadingBtn: "Registrando...",
      successTitle: "¡Configuración iniciada!",
      successDesc: "¡Gracias! Tu ficha de Google ha sido vinculada a tu pedido. Estamos preparando tu material y herramientas.",
      errorTitle: "Ha ocurrido un error al vincular. Por favor, inténtalo de nuevo."
    },
  },
  ca: {
    header: {
      whyUs: "Per què nosaltres?",
      plans: "Els nostres Plans",
      nfcAi: "Plaques NFC i IA",
      faq: "FAQ",
      cta: "Veure els nostres plans",
    },
    hero: {
      badge: "N°1 en E-reputació local a botigues",
      titleStart: "Impulsi la seva fitxa de",
      titleAccent: "Google Maps",
      titleEnd: "i dupliqui els seus clients.",
      subtitle: "Plaques NFC intel·ligents a la botiga + Estratègia d'adquisició de ressenyes automatitzada. Apunti al capdamunt de les cerques locals.",
      ctaPlans: "Veure els nostres plans",
      ctaNfc: "Descobrir les Plaques NFC",
      trustTitle: "+500 negocis impulsats",
      trustScore: "★ Puntuació mitjana SEO local: +87% de visibilitat",
      nfcDevice: "DISPOSITIU INTEL·LIGENT NFC",
      nfcTitle: "Deixeu-nos una Ressenya",
      nfcSubtitle: "Apropeu el smartphone a la placa",
      nfcGoogle: "Google My Business",
      nfcSecure: "100% SEGUR I SENSE CONTACTE",
      reviewsTitle: "Ressenyes obtingudes",
      reviewsStat: "+150 en 1 mes",
      locationBadge: "SEO Local Optimitzat",
    },
    whyUs: {
      learnMore: "Saber més sobre la nostra metodologia →",
      badge: "Arguments de Confiança",
      title: "Per què confiar en 5 Estrelles?",
      subtitle: "Construïm la seva presència en línia sobre bases sòlides, segures i orientades a un ràpid retorn de la inversió.",
      feature1Title: "Ressenyes geolocalitzades",
      feature1Desc: "Les ressenyes provenen de perfils reals situats a la seva àrea comercial per aconseguir un impacte natural i positiu en l'algorisme de Google.",
      feature2Title: "TVA Deduïble",
      feature2Desc: "Totes les nostres ofertes inclouen factures professionals per deduir les despeses en màrqueting i recuperar l'IVA (20%).",
      feature3Title: "Informes mensuals",
      feature3Desc: "Segueixi el seu creixement amb un informe mensual detallat (evolució de ressenyes, abast a Google Maps, clics al lloc web).",
      feature4Title: "Confidencialitat garantida",
      feature4Desc: "Les seves dades de facturació i accés estan encriptades. Mètodes 100% segurs per al seu perfil de negoci a Google.",
    },
    pricing: {
      compareAll: "Comparar tots els plans al detall →",
      badge: "Plans de Preus",
      title: "Els nostres Plans Mensuals",
      minimumEngagement: "Compromís mínim de 3 mesos",
      recommendation: "Recomanat per a un posicionament natural i durador sense alertes als filtres de Google.",
      months: "/ mes",
      selectBtn: "Triar",
      popular: "★ POPULAR",
      soldOut: "COMPLET",
      plans: {
        basic: {
          name: "Plan Basic",
          monthlyAvis: "10 ressenyes mensuals",
          features: [
            "10 ressenyes Google de 5 estrelles al mes",
            "Ressenyes 100% geolocalitzades a Catalunya",
            "Factura mensual (IVA deduïble)",
            "Suport al client per correu electrònic",
          ],
        },
        starter: {
          name: "Plan Starter",
          monthlyAvis: "20 ressenyes mensuals",
          features: [
            "20 ressenyes Google de 5 estrelles al mes",
            "Ressenyes 100% geolocalitzades a Catalunya",
            "Factura mensual (IVA deduïble)",
            "Informes de resultats trimestrals",
            "Opció de Placa NFC disponible (+20€)",
            "Suport al client prioritari",
          ],
        },
        growth: {
          name: "Plan Growth",
          monthlyAvis: "50 ressenyes mensuals",
          features: [
            "50 ressenyes Google de 5 estrelles al mes",
            "Ressenyes 100% geolocalitzades a Catalunya",
            "Factura mensual (IVA deduïble)",
            "Informes de resultats mensuals",
            "Opció de Placa NFC disponible (+20€)",
            "Garantia de discreció absoluta",
            "Suport dedicat per WhatsApp",
          ],
        },
        premium: {
          name: "Plan Premium",
          monthlyAvis: "100 ressenyes mensuals",
          features: [
            "100 ressenyes Google de 5 estrelles al mes",
            "Ressenyes 100% geolocalitzades a Catalunya",
            "Plaques NFC intel·ligents INCLOSES (x2)",
            "Automatització de respostes amb IA GRATIS",
            "Informes mensuals detallats + auditoria",
            "Garantia de discreció absoluta",
            "Suport VIP 7j/7 directe",
          ],
        },
      },
      securePaymentTitle: "Pagament 100% Segur",
      securePaymentDesc: "Totes les transaccions estan xifrades amb SSL. Sense compromis a llarg termini més enllà del pla seleccionat. Facturació de màrqueting amb IVA deduïble.",
    },
    products: {
      exploreTech: "Descobrir les nostres tecnologies NFC i IA →",
      badge: "Equips i Solucions de IA",
      title: "Impulsors de Venda Directa",
      subtitle: "Sol·liciti les seves plaques NFC físiques o activi la nostra solució d'intel·ligència artificial per respondre als seus clients.",
      nfcTitle: "Material NFC a la Botiga",
      nfcSubtitle: "Plaques i cartells intel·ligents sense contacte",
      nfcDesc: "La manera més efectiva d'incentivar els seus clients físics a deixar una ressenya abans de sortir del seu negoci. Sense contacte, instantani i compatible amb tots els smartphones recents (iOS i Android).",
      nfcUnitLabel: "OFERTA UNITÀRIA",
      nfcUnitTitle: "1 Placa NFC",
      nfcUnitDesc: "Ideal per començar o per a un únic taulell.",
      nfcPackLabel: "PACK DE 3",
      nfcPackTitle: "Compri 2 = Rebi 1 Gratuïta",
      nfcPackDesc: "Recomanat per equipar diversos taulells o aparadors.",
      nfcPackBadge: "ESPECIAL",
      nfcFooterFreeShipping: "Enviament 48h gratis",
      nfcFooterNoSub: "Sense subscripció requerida",
      aiLabel: "Innovació IA",
      aiTitle: "Automatització amb IA",
      aiOneTime: "Pagament únic d'activació",
      aiDesc: "El nostre sistema d'Intel·ligència Artificial d'avantguarda es connecta al seu compte de Google My Business i respon automàticament a totes les ressenyes (positives i negatives) en menys de 2 minuts.",
      aiFeat1Title: "Gran Impuls al SEO Local",
      aiFeat1Desc: "Google recompensa els perfils que responen ràpidament pujant-los de rang a les cerques.",
      aiFeat2Title: "Zero Esforç i Estalvi de Temps",
      aiFeat2Desc: "No perdi més hores escrivint respostes. La IA s'encarrega de tot de manera autònoma.",
      aiFeat3Title: "Filtre Anti-Ressenyes Negatives",
      aiFeat3Desc: "Les ressenyes negatives reben respostes diplomàtiques per desactivar els conflictes.",
      aiCta: "Activar opció d'Automatització amb IA",
    },
    faq: {
      viewAll: "Consultar les PMF completes →",
      badge: "FAQ",
      title: "Preguntes Freqüents",
      subtitle: "Tot el que necessita saber per augmentar les opinions a Google amb total tranquil·litat.",
      items: [
        {
          q: "Com funcionen les plaques NFC de 5 Estrelles?",
          a: "Les nostres plaques i cartells integren un xip NFC i un codi QR únic. A la botiga, els seus clients simplement apropen el seu smartphone (sense instal·lar cap aplicació) o escanegen el codi QR. Són redirigits a l'instant a la seva pàgina de ressenyes de Google per deixar una valoració de 5 estrelles en menys de 5 segons.",
        },
        {
          q: "Les ressenyes provenen de comptes reals?",
          a: "Sí, absolutament. Implementem una estratègia d'adquisició a través dels seus clients reals utilitzant els suports NFC i eines digitals. Per als nostres plans d'augment d'opinions, les contribucions provenen d'usuaris reals i actius, geolocalitzats a la seva regió, per tal de respectar els algorismes de Google i garantir total discreció.",
        },
        {
          q: "És obligatori el compromís de 3 mesos?",
          a: "Sí. Perquè el posicionament SEO local de Google sigui natural i durador, les ressenyes s'han d'incorporar de manera progressiva. Un augment gradual durant un mínim de 3 mesos permet consolidar la seva fitxa als primers resultats de cerca local de manera permanent sense activar alertes als algorismes de Google.",
        },
        {
          q: "Com funciona l'automatització amb IA?",
          a: "La nostra IA es connecta directament a la seva fitxa de Google My Business. Tan bon punt un client publica una ressenya (ja sigui positiva o negativa), el nostre sistema redacta i publica una resposta personalitzada i optimitzada per al SEO local en menys d'un minut. Això demostra a Google la seva reactivitat, millora el posicionament i li estalvia un temps valuós.",
        },
        {
          q: "Puc deduir aquestes subscripcions de les meves despeses?",
          a: "I tant. Amb cada cobrament, li emetem una factura professional de serveis de consultoria i màrqueting amb IVA deduïble. Pot registrar l'import total com a despesa de màrqueting de la seva empresa i recuperar l'IVA.",
        },
      ],
    },
    ctaBanner: {
      title: "Llest per potenciar la teva imatge?",
      subtitle: "Aprofiti les nostres solucions clau en mà d'adquisició de ressenyes de 5 estrelles i porti el seu perfil de Google My Business al capdamunt de la seva ciutat.",
      btn: "Veure les nostres ofertes",
      guarantee: "★ Sense risc d'exclusió • Facturació de consultoria amb IVA deduïble",
    },
    footer: {
      bio: "Agència d'optimització de reputació local en línia. Impulsi el seu negoci al capdamunt de la visibilitat a Google Maps.",
      solutions: "Solucions",
      support: "Suport",
      contact: "Contacte",
      plansLink: "Plans Mensuals",
      nfcLink: "Plaques NFC Físiques",
      aiLink: "Automatització amb IA",
      faqLink: "FAQ",
      termsLink: "Condicions Generals",
      privacyLink: "Política de privacitat",
      emailLabel: "Email:",
      perimeter: "Àmbit: Catalunya, Illes Balears, País Valencià i Europa.",
      whatsappSupport: "Suport: WhatsApp 7/7 per a socis Growth i Premium.",
      rights: "Tots els drets reservats.",
    },
    checkout: {
      title: "La seva Configuració",
      summaryTitle: "Resum de la comanda",
      emptyCart: "No s'ha seleccionat cap pla o material.",
      recomended: "RECOMANAT",
      addAiTitle: "Afegir Opció d'Automatisation amb IA",
      addAiDesc: "La IA respon automàticament al 100% de les seves ressenyes.",
      addAiBtn: "Afegir al carret (+69,95€)",
      addNfcTitle: "Afegir Placa NFC de botiga",
      addNfcDesc: "Recopili opinions directament al taulell.",
      addNfcBtn: "Afegir al carret (+20,00€)",
      monthlySub: "Subscripció mensual (Compromís de 3 mesos):",
      setupFee: "Despeses inicials (plaques / IA única):",
      totalToday: "Total estimat avui:",
      formTitle: "Les seves dades professionals",
      companyLabel: "Nom de l'empresa *",
      companyPlaceholder: "Forn de pa Durand, Despatx XYZ...",
      nameLabel: "Nom complet del responsable *",
      namePlaceholder: "Joan Pagès",
      emailLabel: "Adreça de correu professional *",
      emailPlaceholder: "contacte@empresa.cat",
      phoneLabel: "Telèfon de contacte *",
      phonePlaceholder: "612 34 56 78",
      agreeLabel: "Accepto que l'equip de 5 Estrelles es posi en contacte amb mi per telèfon per activar els serveis i validar l'adreça d'enviament del material. *",
      submitBtn: "Confirmar la meva sol·licitud",
      secureLabel: "Seguretat SSL • Dades encriptades",
      successTitle: "¡Sol·licitud Registrada!",
      successDesc1: "Gràcies pel seu interès en 5 Estrelles.",
      successDesc2: "Un assessor de reputació es posarà en contacte amb vostè per telèfon en un termini de 24 hores per finalitzar el raccordament tècnic del seu compte de Google i la facturació.",
      closeBtn: "Tancar finestra",
      errors: {
        name: "El nom és obligatori",
        email: "Es requereix un correu electrònic vàlid",
        phone: "El telèfon és obligatori",
        company: "El nom de l'empresa és obligatori",
        agree: "Ha d'acceptar ser contactat",
      },
    },
    onboarding: {
      title: "Configuració del teu compte",
      subtitle: "Gràcies per la teva compra! Si us plau, introdueix l'enllaç de la teva fitxa de Google Business per començar la configuració de les teves eines.",
      orderLabel: "Número de Comanda Shopify",
      urlLabel: "Enllaç de la teva fitxa de Google Business",
      urlPlaceholder: "https://g.page/r/...",
      submitBtn: "Registrar la meva fitxa de Google",
      loadingBtn: "Registrant...",
      successTitle: "Configuració iniciada!",
      successDesc: "Gràcies! La teva fitxa de Google ha estat vinculada a la teva comanda. Estem preparant el teu material i eines.",
      errorTitle: "S'ha produït un error en vincular. Si us plau, torna-ho a intentar."
    },
  },
  en: {
    header: {
      whyUs: "Why Us?",
      plans: "Our Plans",
      nfcAi: "NFC Plates & AI",
      faq: "FAQ",
      cta: "See our plans",
    },
    hero: {
      badge: "N°1 for Local E-Reputation in Stores",
      titleStart: "Propel your",
      titleAccent: "Google Maps",
      titleEnd: "listing & double your customers.",
      subtitle: "Smart NFC plates in-store + Automated review acquisition strategy. Target the summit of local searches.",
      ctaPlans: "See our plans",
      ctaNfc: "Discover NFC Plates",
      trustTitle: "+500 businesses propelled",
      trustScore: "★ Avg Local SEO Score: +87% visibility",
      nfcDevice: "NFC SMART DEVICE",
      nfcTitle: "Leave us a Review",
      nfcSubtitle: "Hold your smartphone close to the plate",
      nfcGoogle: "Google My Business",
      nfcSecure: "100% SECURE & CONTACTLESS",
      reviewsTitle: "Reviews collected",
      reviewsStat: "+150 in 1 month",
      locationBadge: "Optimized Local SEO",
    },
    whyUs: {
      learnMore: "Learn more about our methodology →",
      badge: "Trust Factors",
      title: "Why Trust 5 Estrelles?",
      subtitle: "We build your online presence on solid, secure foundations oriented toward fast return on investment.",
      feature1Title: "Geolocated Reviews",
      feature1Desc: "Reviews come from real profiles located in your business area for a natural and positive impact on the Google algorithm.",
      feature2Title: "Deductible Expenses",
      feature2Desc: "All our offers come with professional invoices to deduct marketing expenses and recover VAT (20%).",
      feature3Title: "Monthly Reports",
      feature3Desc: "Track your growth with a detailed monthly report (review evolution, Google Maps reach, website clicks).",
      feature4Title: "Guaranteed Discretion",
      feature4Desc: "Your billing and access details are encrypted. 100% secure methods for your Google Business Profile.",
    },
    pricing: {
      compareAll: "Compare all plans in detail →",
      badge: "Pricing Plans",
      title: "Our Monthly Plans",
      minimumEngagement: "Minimum 3-month commitment",
      recommendation: "Recommended for natural and sustainable SEO without triggering Google filters.",
      months: "/ month",
      selectBtn: "Choose",
      popular: "★ POPULAR",
      soldOut: "FULL",
      plans: {
        basic: {
          name: "Basic Plan",
          monthlyAvis: "10 monthly reviews",
          features: [
            "10 5-star Google reviews per month",
            "150% geolocated real local profiles",
            "Monthly invoicing (VAT deductible)",
            "Email client support",
          ],
        },
        starter: {
          name: "Starter Plan",
          monthlyAvis: "20 monthly reviews",
          features: [
            "20 5-star Google reviews per month",
            "150% geolocated real local profiles",
            "Monthly invoicing (VAT deductible)",
            "Quarterly result reports",
            "NFC Plate option available (+20€)",
            "Priority client support",
          ],
        },
        growth: {
          name: "Growth Plan",
          monthlyAvis: "50 monthly reviews",
          features: [
            "50 5-star Google reviews per month",
            "150% geolocated real local profiles",
            "Monthly invoicing (VAT deductible)",
            "Monthly result reports",
            "NFC Plate option available (+20€)",
            "Absolute discretion guarantee",
            "Dedicated WhatsApp support",
          ],
        },
        premium: {
          name: "Premium Plan",
          monthlyAvis: "100 monthly reviews",
          features: [
            "100 5-star Google reviews per month",
            "150% geolocated real local profiles",
            "Smart NFC plates INCLUDED (x2)",
            "FREE AI response automation",
            "Detailed monthly reports + audit",
            "Absolute discretion guarantee",
            "VIP 24/7 direct support",
          ],
        },
      },
      securePaymentTitle: "100% Secure Payment",
      securePaymentDesc: "All transactions are SSL-encrypted. No long-term commitment beyond the selected plan. Marketing invoicing with deductible VAT.",
    },
    products: {
      exploreTech: "Discover our NFC & AI technologies →",
      badge: "Equipment & AI Solutions",
      title: "Direct Sales Boosters",
      subtitle: "Order physical NFC plates or activate our AI solution for customer review responses.",
      nfcTitle: "In-Store NFC Hardware",
      nfcSubtitle: "Contactless smart plates & signs",
      nfcDesc: "The most efficient way to prompt physical customers to leave a review before leaving your store. Contactless, instant, and compatible with all recent smartphones (iOS and Android).",
      nfcUnitLabel: "SINGLE OFFER",
      nfcUnitTitle: "1 NFC Plate",
      nfcUnitDesc: "Ideal to get started or for a single counter.",
      nfcPackLabel: "PACK OF 3",
      nfcPackTitle: "Buy 2 = Get 1 Free",
      nfcPackDesc: "Recommended for equipping multiple counters or storefronts.",
      nfcPackBadge: "SPECIAL",
      nfcFooterFreeShipping: "Free 48h shipping",
      nfcFooterNoSub: "No subscription required",
      aiLabel: "AI Innovation",
      aiTitle: "AI Automation",
      aiOneTime: "One-time activation",
      aiDesc: "Our cutting-edge Artificial Intelligence system connects to your Google My Business account and automatically responds to all reviews (positive and negative) in under 2 minutes.",
      aiFeat1Title: "Major Local SEO Boost",
      aiFeat1Desc: "Google rewards businesses that reply quickly by increasing their local search ranking.",
      aiFeat2Title: "Zero Effort & Time Saver",
      aiFeat2Desc: "Never waste hours drafting replies. The AI handles everything autonomously.",
      aiFeat3Title: "Negative Review Filter",
      aiFeat3Desc: "Negative reviews receive diplomatic answers to defuse conflicts.",
      aiCta: "Activate AI Automation Option",
    },
    faq: {
      viewAll: "Read the full FAQ →",
      badge: "FAQ",
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know to boost your Google reviews safely.",
      items: [
        {
          q: "How do 5 Estrelles NFC plates work?",
          a: "Our plates and signs embed an NFC chip and a unique QR code. In-store, your customers simply hold their smartphone close (no app install needed) or scan the QR code. They are instantly redirected to your Google My Business review page to leave a 5-star rating in under 5 seconds.",
        },
        {
          q: "Do reviews come from real accounts?",
          a: "Yes, absolutely. We deploy an acquisition strategy using your real customers via the NFC plates and digital tools. For our review boost plans, contributions come from active, real users geolocalized in your region, complying with Google's algorithms to guarantee total discretion.",
        },
        {
          q: "Is the 3-month commitment mandatory?",
          a: "Yes. For Google local search ranking (Local SEO) to remain natural and permanent, reviews must be drip-fed progressively. A gradual ramp-up over a minimum of 3 months anchors your listing in the top local search results sustainably without raising algorithm alerts.",
        },
        {
          q: "How does the 'AI Automation' Upsell work?",
          a: "Our AI is directly linked to your Google Business Profile. As soon as a client posts a review (positive or negative), our system drafts and publishes a personalized, local SEO-optimized response in under a minute. This signals responsiveness to Google, improves ranking, and frees up your valuable time.",
        },
        {
          q: "Can I deduct these subscriptions as business expenses?",
          a: "Absolutely. With every charge, we issue a professional consulting and marketing invoice with deductible VAT. You can write off the full amount under business marketing expenses and recover the VAT.",
        },
      ],
    },
    ctaBanner: {
      title: "Ready to boost your image?",
      subtitle: "Take advantage of our turnkey 5-star review acquisition solutions and elevate your Google Business Profile to the top of your city.",
      btn: "View our offers",
      guarantee: "★ Zero exclusion risk • Invoicing with deductible VAT",
    },
    footer: {
      bio: "Local online reputation optimization agency. Propel your store to the summit of Google Maps visibility.",
      solutions: "Solutions",
      support: "Support",
      contact: "Contact",
      plansLink: "Monthly Plans",
      nfcLink: "Physical NFC Plates",
      aiLink: "AI Automation",
      faqLink: "FAQ",
      termsLink: "Terms & Conditions",
      privacyLink: "Privacy Policy",
      emailLabel: "Email:",
      perimeter: "Scope: European Union, United Kingdom, and international.",
      whatsappSupport: "Support: WhatsApp 7/7 for Growth & Premium partners.",
      rights: "All rights reserved.",
    },
    checkout: {
      title: "Your Configuration",
      summaryTitle: "Order Summary",
      emptyCart: "No plan or equipment selected.",
      recomended: "RECOMMENDED",
      addAiTitle: "Add AI Automation Option",
      addAiDesc: "AI automatically replies to 100% of your reviews.",
      addAiBtn: "Add to cart (+69.95€)",
      addNfcTitle: "Add In-Store NFC Plate",
      addNfcDesc: "Collect reviews directly at the checkout/counter.",
      addNfcBtn: "Add to cart (+20.00€)",
      monthlySub: "Monthly Subscription (3-month commitment):",
      setupFee: "Setup Fee (plates / one-time AI):",
      totalToday: "Estimated total today:",
      formTitle: "Your Professional Information",
      companyLabel: "Company Name *",
      companyPlaceholder: "Durand Bakery, XYZ Firm...",
      nameLabel: "Contact Full Name *",
      namePlaceholder: "John Doe",
      emailLabel: "Professional Email Address *",
      emailPlaceholder: "contact@company.com",
      phoneLabel: "Contact Phone Number *",
      phonePlaceholder: "+33 6 12 34 56 78",
      agreeLabel: "I agree to be contacted by phone by the 5 Estrelles team to activate my services and validate my hardware delivery address. *",
      submitBtn: "Confirm My Request",
      secureLabel: "SSL Secured • Encrypted Data",
      successTitle: "Request Registered!",
      successDesc1: "Thank you for your interest in 5 Estrelles.",
      successDesc2: "A reputation advisor will contact you by phone within 24 hours to finalize technical setup of your Google account and billing details.",
      closeBtn: "Close Window",
      errors: {
        name: "Name is required",
        email: "A valid email is required",
        phone: "Phone number is required",
        company: "Company name is required",
        agree: "You must agree to be contacted",
      },
    },
    onboarding: {
      title: "Account Setup",
      subtitle: "Thank you for your purchase! Please enter your Google Business page link to start setting up your tools.",
      orderLabel: "Shopify Order Number",
      urlLabel: "Your Google Business link",
      urlPlaceholder: "https://g.page/r/...",
      submitBtn: "Register my Google Profile",
      loadingBtn: "Saving...",
      successTitle: "Setup Started!",
      successDesc: "Thank you! Your Google profile has been linked to your order. We are preparing your hardware and tools.",
      errorTitle: "An error occurred while linking. Please try again."
    },
  },
};
