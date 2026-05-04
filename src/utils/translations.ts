export type Language = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'pt';
export interface Translations {
  // Navigation
  nav: {
    home: string;
    browse: string;
    community: string;
    messages: string;
    dashboard: string;
    settings: string;
    login: string;
    signup: string;
    logout: string;
    saved: string;
    post: string;
    pricing: string;
    about: string;
    howItWorks: string;
    faq: string;
  };

  // Common
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    close: string;
    back: string;
    next: string;
    previous: string;
    loading: string;
    error: string;
    success: string;
    search: string;
    filter: string;
    apply: string;
    clear: string;
    submit: string;
    confirm: string;
    viewMore: string;
    viewLess: string;
    learnMore: string;
    getStarted: string;
    or: string;
    and: string;
  };

  // Accessibility
  accessibility: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    increaseFontSize: string;
    decreaseFontSize: string;
    highContrast: string;
    reducedMotion: string;
    screenReader: string;
    keyboardNavigation: string;
    closedCaptions: string;
  };

  // Landing page
  landing: {
    hero: {
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
    features: {
      artists: string;
      promoters: string;
      artistsDesc: string;
      promotersDesc: string;
    };
    howItWorks: {
      title: string;
      step1: string;
      step2: string;
      step3: string;
      step4: string;
    };
  };

  // Messages
  messages: {
    newMessage: string;
    sendMessage: string;
    typeMessage: string;
    attachFile: string;
    templates: string;
    readReceipt: string;
    typing: string;
    noMessages: string;
    searchMessages: string;
  };

  // Dashboard
  dashboard: {
    welcome: string;
    recentActivity: string;
    upcomingShows: string;
    applications: string;
    statistics: string;
    quickActions: string;
  };

  // Browse
  browse: {
    title: string;
    filterByGenre: string;
    filterByLocation: string;
    filterByDate: string;
    sortBy: string;
    noResults: string;
    showingResults: string;
  };

  // Applications
  applications: {
    apply: string;
    applied: string;
    pending: string;
    accepted: string;
    rejected: string;
    withdrawn: string;
    viewApplication: string;
    withdrawApplication: string;
  };

  // User types
  userTypes: {
    artist: string;
    promoter: string;
  };

  // Time
  time: {
    today: string;
    yesterday: string;
    tomorrow: string;
    daysAgo: string;
    hoursAgo: string;
    minutesAgo: string;
    justNow: string;
  };

  // Errors
  errors: {
    generic: string;
    networkError: string;
    notFound: string;
    unauthorized: string;
    validation: string;
  };
}
export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      browse: 'Browse',
      community: 'Community',
      messages: 'Messages',
      dashboard: 'Dashboard',
      settings: 'Settings',
      login: 'Log In',
      signup: 'Sign Up',
      logout: 'Log Out',
      saved: 'Saved',
      post: 'Post',
      pricing: 'Pricing',
      about: 'About',
      howItWorks: 'How It Works',
      faq: 'FAQ'
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      search: 'Search',
      filter: 'Filter',
      apply: 'Apply',
      clear: 'Clear',
      submit: 'Submit',
      confirm: 'Confirm',
      viewMore: 'View More',
      viewLess: 'View Less',
      learnMore: 'Learn More',
      getStarted: 'Get Started',
      or: 'or',
      and: 'and'
    },
    accessibility: {
      skipToContent: 'Skip to main content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      toggleTheme: 'Toggle dark mode',
      increaseFontSize: 'Increase font size',
      decreaseFontSize: 'Decrease font size',
      highContrast: 'High contrast mode',
      reducedMotion: 'Reduce motion',
      screenReader: 'Screen reader mode',
      keyboardNavigation: 'Keyboard navigation',
      closedCaptions: 'Closed captions'
    },
    landing: {
      hero: {
        title: 'Find Your Next Opening Act',
        subtitle: 'Connect directly with promoters and headliners. No agents, no middlemen—just professional opportunities for serious artists.',
        ctaPrimary: 'Find Openings',
        ctaSecondary: 'Post an Opening'
      },
      features: {
        artists: 'For Artists',
        promoters: 'For Promoters',
        artistsDesc: 'Find the perfect opening act for your show. We connect you with top-tier artists who are ready to perform.',
        promotersDesc: 'Promote your shows and reach a wider audience. We help you find the right opening acts for your events.'
      },
      howItWorks: {
        title: 'How It Works',
        step1: 'Create a profile and set your availability.',
        step2: 'Promote your show and get discovered by artists.',
        step3: 'Connect with artists and negotiate terms.',
        step4: 'Finalize the booking and get paid.'
      }
    },
    messages: {
      newMessage: 'New Message',
      sendMessage: 'Send Message',
      typeMessage: 'Type a message...',
      attachFile: 'Attach File',
      templates: 'Message Templates',
      readReceipt: 'Read',
      typing: 'is typing...',
      noMessages: 'No messages yet. Start a conversation!',
      searchMessages: 'Search messages...'
    },
    dashboard: {
      welcome: 'Welcome back!',
      recentActivity: 'Recent Activity',
      upcomingShows: 'Upcoming Shows',
      applications: 'Applications',
      statistics: 'Statistics',
      quickActions: 'Quick Actions'
    },
    browse: {
      title: 'Browse Artists',
      filterByGenre: 'Filter by Genre',
      filterByLocation: 'Filter by Location',
      filterByDate: 'Filter by Date',
      sortBy: 'Sort by',
      noResults: 'No artists found. Try adjusting your filters.',
      showingResults: 'Showing {count} results'
    },
    applications: {
      apply: 'Apply to this show',
      applied: 'Applied to this show',
      pending: 'Pending',
      accepted: 'Accepted',
      rejected: 'Rejected',
      withdrawn: 'Withdrawn',
      viewApplication: 'View Application',
      withdrawApplication: 'Withdraw Application'
    },
    userTypes: {
      artist: 'Artist',
      promoter: 'Promoter'
    },
    time: {
      today: 'Today',
      yesterday: 'Yesterday',
      tomorrow: 'Tomorrow',
      daysAgo: '{count} days ago',
      hoursAgo: '{count} hours ago',
      minutesAgo: '{count} minutes ago',
      justNow: 'Just now'
    },
    errors: {
      generic: 'Something went wrong.',
      networkError: 'Network error. Please check your connection.',
      notFound: 'Page not found.',
      unauthorized: 'Unauthorized access.',
      validation: 'Validation error.'
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      browse: 'Explorar',
      community: 'Comunidad',
      messages: 'Mensajes',
      dashboard: 'Panel',
      settings: 'Configuración',
      login: 'Iniciar Sesión',
      signup: 'Registrarse',
      logout: 'Cerrar Sesión',
      saved: 'Guardado',
      post: 'Publicar',
      pricing: 'Precios',
      about: 'Acerca de',
      howItWorks: 'Cómo Funciona',
      faq: 'Preguntas Frecuentes'
    },
    common: {
      save: 'Guardar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      edit: 'Editar',
      close: 'Cerrar',
      back: 'Atrás',
      next: 'Siguiente',
      previous: 'Anterior',
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      search: 'Buscar',
      filter: 'Filtrar',
      apply: 'Aplicar',
      clear: 'Limpiar',
      submit: 'Enviar',
      confirm: 'Confirmar',
      viewMore: 'Ver Más',
      viewLess: 'Ver Menos',
      learnMore: 'Aprende Más',
      getStarted: 'Comienza Ahora',
      or: 'o',
      and: 'y'
    },
    accessibility: {
      skipToContent: 'Saltar al contenido principal',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      toggleTheme: 'Cambiar modo oscuro',
      increaseFontSize: 'Aumentar tamaño de fuente',
      decreaseFontSize: 'Disminuir tamaño de fuente',
      highContrast: 'Modo de alto contraste',
      reducedMotion: 'Reducir movimiento',
      screenReader: 'Modo lector de pantalla',
      keyboardNavigation: 'Navegación por teclado',
      closedCaptions: 'Subtítulos'
    },
    landing: {
      hero: {
        title: 'Encuentra Tu Próximo Acto de Apertura',
        subtitle: 'Conéctate directamente con promotores y cabezas de cartel. Sin agentes, sin intermediarios—solo oportunidades profesionales para artistas serios.',
        ctaPrimary: 'Buscar Aperturas',
        ctaSecondary: 'Publicar una Apertura'
      },
      features: {
        artists: 'Para Artistas',
        promoters: 'Para Promotores',
        artistsDesc: 'Encuentra el perfecto acto de apertura para tu espectáculo. Nos conectamos contigo con artistas de élite listos para actuar.',
        promotersDesc: 'Promociona tus espectáculos y alcanza un público más amplio. Nos ayudamos a encontrar los actos de apertura adecuados para tus eventos.'
      },
      howItWorks: {
        title: 'Cómo Funciona',
        step1: 'Crea un perfil y establece tu disponibilidad.',
        step2: 'Promociona tu espectáculo y consigue descubrimiento de artistas.',
        step3: 'Conéctate con artistas y negocia los términos.',
        step4: 'Finaliza la reserva y recibe pago.'
      }
    },
    messages: {
      newMessage: 'Nuevo Mensaje',
      sendMessage: 'Enviar Mensaje',
      typeMessage: 'Escribe un mensaje...',
      attachFile: 'Adjuntar Archivo',
      templates: 'Plantillas de Mensajes',
      readReceipt: 'Leído',
      typing: 'está escribiendo...',
      noMessages: 'Aún no tienes mensajes. Comienza una conversación!',
      searchMessages: 'Buscar mensajes...'
    },
    dashboard: {
      welcome: '¡Bienvenido de nuevo!',
      recentActivity: 'Actividad Reciente',
      upcomingShows: 'Espectáculos Próximos',
      applications: 'Aplicaciones',
      statistics: 'Estadísticas',
      quickActions: 'Acciones Rápidas'
    },
    browse: {
      title: 'Explora Artistas',
      filterByGenre: 'Filtrar por Género',
      filterByLocation: 'Filtrar por Ubicación',
      filterByDate: 'Filtrar por Fecha',
      sortBy: 'Ordenar por',
      noResults: 'No se encontraron artistas. Prueba ajustando tus filtros.',
      showingResults: 'Mostrando {count} resultados'
    },
    applications: {
      apply: 'Aplicar a este espectáculo',
      applied: 'Aplicado a este espectáculo',
      pending: 'Pendiente',
      accepted: 'Aceptado',
      rejected: 'Rechazado',
      withdrawn: 'Retirado',
      viewApplication: 'Ver Aplicación',
      withdrawApplication: 'Retirar Aplicación'
    },
    userTypes: {
      artist: 'Artista',
      promoter: 'Promotor'
    },
    time: {
      today: 'Hoy',
      yesterday: 'Ayer',
      tomorrow: 'Mañana',
      daysAgo: '{count} días atrás',
      hoursAgo: '{count} horas atrás',
      minutesAgo: '{count} minutos atrás',
      justNow: 'Justo ahora'
    },
    errors: {
      generic: 'Algo salió mal.',
      networkError: 'Error de red. Por favor, revisa tu conexión.',
      notFound: 'Página no encontrada.',
      unauthorized: 'Acceso no autorizado.',
      validation: 'Error de validación.'
    }
  },
  fr: {
    nav: {
      home: 'Accueil',
      browse: 'Parcourir',
      community: 'Communauté',
      messages: 'Messages',
      dashboard: 'Tableau de bord',
      settings: 'Paramètres',
      login: 'Se connecter',
      signup: "S'inscrire",
      logout: 'Se déconnecter',
      saved: 'Sauvegardé',
      post: 'Poster',
      pricing: 'Prix',
      about: 'À propos',
      howItWorks: 'Comment ça marche',
      faq: 'FAQ'
    },
    common: {
      save: 'Enregistrer',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      close: 'Fermer',
      back: 'Retour',
      next: 'Suivant',
      previous: 'Précédent',
      loading: 'Chargement...',
      error: 'Erreur',
      success: 'Succès',
      search: 'Rechercher',
      filter: 'Filtrer',
      apply: 'Appliquer',
      clear: 'Effacer',
      submit: 'Soumettre',
      confirm: 'Confirmer',
      viewMore: 'Voir Plus',
      viewLess: 'Voir Moins',
      learnMore: 'Apprendre Plus',
      getStarted: 'Commencez Maintenant',
      or: 'ou',
      and: 'et'
    },
    accessibility: {
      skipToContent: 'Passer au contenu principal',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      toggleTheme: 'Basculer le mode sombre',
      increaseFontSize: 'Augmenter la taille de la police',
      decreaseFontSize: 'Diminuer la taille de la police',
      highContrast: 'Mode contraste élevé',
      reducedMotion: 'Réduire le mouvement',
      screenReader: "Mode lecteur d'écran",
      keyboardNavigation: 'Navigation au clavier',
      closedCaptions: 'Sous-titres'
    },
    landing: {
      hero: {
        title: 'Trouvez Votre Prochaine Première Partie',
        subtitle: "Connectez-vous directement avec les promoteurs et les têtes d'affiche. Pas d'agents, pas d'intermédiaires—juste des opportunités professionnelles pour les artistes sérieux.",
        ctaPrimary: 'Trouver des Ouvertures',
        ctaSecondary: 'Publier une Ouverture'
      },
      features: {
        artists: 'Pour les Artistes',
        promoters: 'Pour les Promoteurs',
        artistsDesc: "Trouvez le bon acte d'ouverture pour votre spectacle. Nous vous connectons avec des artistes de pointe prêts à performer.",
        promotersDesc: "Promouvez vos spectacles et atteignez un public plus large. Nous vous aidons à trouver les bons actes d'ouverture pour vos événements."
      },
      howItWorks: {
        title: 'Comment Ça Marche',
        step1: 'Créez un profil et définissez votre disponibilité.',
        step2: 'Promouvez votre spectacle et obtenez du découvert par des artistes.',
        step3: 'Conctez-vous avec des artistes et négociez les termes.',
        step4: 'Finalisez la réservation et recevez le paiement.'
      }
    },
    messages: {
      newMessage: 'Nouveau Message',
      sendMessage: 'Envoyer le Message',
      typeMessage: 'Tapez un message...',
      attachFile: 'Joindre un Fichier',
      templates: 'Modèles de Messages',
      readReceipt: 'Lu',
      typing: "est en train d'écrire...",
      noMessages: 'Aucun message encore. Commencez une conversation !',
      searchMessages: 'Rechercher des messages...'
    },
    dashboard: {
      welcome: 'Bienvenue de retour !',
      recentActivity: 'Activité Récente',
      upcomingShows: 'Spectacles Prochains',
      applications: 'Demandes',
      statistics: 'Statistiques',
      quickActions: 'Actions Rapides'
    },
    browse: {
      title: 'Explorer les Artistes',
      filterByGenre: 'Filtrer par Genre',
      filterByLocation: 'Filtrer par Localisation',
      filterByDate: 'Filtrer par Date',
      sortBy: 'Trier par',
      noResults: "Aucun artiste trouvé. Essayez d'ajuster vos filtres.",
      showingResults: 'Affichant {count} résultats'
    },
    applications: {
      apply: 'Postuler à ce spectacle',
      applied: 'Postulé à ce spectacle',
      pending: 'En attente',
      accepted: 'Accepté',
      rejected: 'Rejeté',
      withdrawn: 'Retiré',
      viewApplication: 'Voir la demande',
      withdrawApplication: 'Retirer la demande'
    },
    userTypes: {
      artist: 'Artiste',
      promoter: 'Promoteur'
    },
    time: {
      today: "Aujourd'hui",
      yesterday: 'Hier',
      tomorrow: 'Demain',
      daysAgo: '{count} jours avant',
      hoursAgo: '{count} heures avant',
      minutesAgo: '{count} minutes avant',
      justNow: 'Il y a tout juste'
    },
    errors: {
      generic: "Quelque chose s'est mal passé.",
      networkError: 'Erreur réseau. Veuillez vérifier votre connexion.',
      notFound: 'Page non trouvée.',
      unauthorized: 'Accès non autorisé.',
      validation: 'Erreur de validation.'
    }
  },
  de: {
    nav: {
      home: 'Startseite',
      browse: 'Durchsuchen',
      community: 'Community',
      messages: 'Nachrichten',
      dashboard: 'Dashboard',
      settings: 'Einstellungen',
      login: 'Anmelden',
      signup: 'Registrieren',
      logout: 'Abmelden',
      saved: 'Gespeichert',
      post: 'Posten',
      pricing: 'Preise',
      about: 'Über',
      howItWorks: 'Wie es funktioniert',
      faq: 'FAQ'
    },
    common: {
      save: 'Speichern',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      close: 'Schließen',
      back: 'Zurück',
      next: 'Weiter',
      previous: 'Vorherige',
      loading: 'Laden...',
      error: 'Fehler',
      success: 'Erfolg',
      search: 'Suchen',
      filter: 'Filtern',
      apply: 'Anwenden',
      clear: 'Löschen',
      submit: 'Absenden',
      confirm: 'Bestätigen',
      viewMore: 'Mehr anzeigen',
      viewLess: 'Weniger anzeigen',
      learnMore: 'Mehr erfahren',
      getStarted: 'Los gehts',
      or: 'oder',
      and: 'und'
    },
    accessibility: {
      skipToContent: 'Zum Hauptinhalt springen',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
      toggleTheme: 'Dunkelmodus umschalten',
      increaseFontSize: 'Schriftgröße erhöhen',
      decreaseFontSize: 'Schriftgröße verringern',
      highContrast: 'Hoher Kontrastmodus',
      reducedMotion: 'Bewegung reduzieren',
      screenReader: 'Bildschirmlesermodus',
      keyboardNavigation: 'Tastaturnavigation',
      closedCaptions: 'Untertitel'
    },
    landing: {
      hero: {
        title: 'Finden Sie Ihren Nächsten Vorakt',
        subtitle: 'Verbinden Sie sich direkt mit Promotern und Headlinern. Keine Agenten, keine Zwischenhändler—nur professionelle Möglichkeiten für ernsthafte Künstler.',
        ctaPrimary: 'Öffnungen Finden',
        ctaSecondary: 'Eine Öffnung Veröffentlichen'
      },
      features: {
        artists: 'Für Künstler',
        promoters: 'Für Promoter',
        artistsDesc: 'Finden Sie den perfekten Vorakt für Ihr Show. Wir verbinden Sie mit top-Künstlern, die bereit sind zu performen.',
        promotersDesc: 'Promotieren Sie Ihre Shows und erreichen Sie ein breiteres Publikum. Wir helfen Ihnen, die richtigen Vorakte für Ihre Veranstaltungen zu finden.'
      },
      howItWorks: {
        title: 'Wie Es Funktioniert',
        step1: 'Erstellen Sie ein Profil und setzen Sie Ihre Verfügbarkeit.',
        step2: 'Promotieren Sie Ihr Show und erhalten Sie Entdeckung durch Künstler.',
        step3: 'Verbinden Sie sich mit Künstlern und verhandeln Sie die Bedingungen.',
        step4: 'Finalisieren Sie die Buchung und erhalten Sie Zahlung.'
      }
    },
    messages: {
      newMessage: 'Neue Nachricht',
      sendMessage: 'Nachricht Senden',
      typeMessage: 'Nachricht eingeben...',
      attachFile: 'Datei Anhängen',
      templates: 'Nachrichtenvorlagen',
      readReceipt: 'Gelesen',
      typing: 'tippt...',
      noMessages: 'Keine Nachrichten noch. Starten Sie eine Konversation!',
      searchMessages: 'Nachrichten suchen...'
    },
    dashboard: {
      welcome: 'Willkommen zurück!',
      recentActivity: 'Aktuelle Aktivität',
      upcomingShows: 'Nächste Shows',
      applications: 'Anträge',
      statistics: 'Statistiken',
      quickActions: 'Schnellaktionen'
    },
    browse: {
      title: 'Artisten durchsuchen',
      filterByGenre: 'Nach Genre filtern',
      filterByLocation: 'Nach Ort filtern',
      filterByDate: 'Nach Datum filtern',
      sortBy: 'Sortieren nach',
      noResults: 'Keine Künstler gefunden. Versuchen Sie, Ihre Filter anzupassen.',
      showingResults: 'Zeigt {count} Ergebnisse an'
    },
    applications: {
      apply: 'Anträge auf diese Show',
      applied: 'Bewerbung für diese Show',
      pending: 'Ausstehend',
      accepted: 'Akzeptiert',
      rejected: 'Abgelehnt',
      withdrawn: 'Abgezogen',
      viewApplication: 'Antrag ansehen',
      withdrawApplication: 'Antrag abziehen'
    },
    userTypes: {
      artist: 'Künstler',
      promoter: 'Promoter'
    },
    time: {
      today: 'Heute',
      yesterday: 'Gestern',
      tomorrow: 'Morgen',
      daysAgo: '{count} Tage her',
      hoursAgo: '{count} Stunden her',
      minutesAgo: '{count} Minuten her',
      justNow: 'Gestern'
    },
    errors: {
      generic: 'Etwas ist schief gelaufen.',
      networkError: 'Netzwerkfehler. Bitte überprüfen Sie Ihre Verbindung.',
      notFound: 'Seite nicht gefunden.',
      unauthorized: 'Nicht autorisiert.',
      validation: 'Validierungsfehler.'
    }
  },
  ja: {
    nav: {
      home: 'ホーム',
      browse: '閲覧',
      community: 'コミュニティ',
      messages: 'メッセージ',
      dashboard: 'ダッシュボード',
      settings: '設定',
      login: 'ログイン',
      signup: '登録',
      logout: 'ログアウト',
      saved: '保存済み',
      post: '投稿',
      pricing: '価格',
      about: '概要',
      howItWorks: '仕組み',
      faq: 'よくある質問'
    },
    common: {
      save: '保存',
      cancel: 'キャンセル',
      delete: '削除',
      edit: '編集',
      close: '閉じる',
      back: '戻る',
      next: '次へ',
      previous: '前へ',
      loading: '読み込み中...',
      error: 'エラー',
      success: '成功',
      search: '検索',
      filter: 'フィルター',
      apply: '適用',
      clear: 'クリア',
      submit: '提出',
      confirm: '確認',
      viewMore: '詳細を見る',
      viewLess: '詳細を隠す',
      learnMore: 'もっと学ぶ',
      getStarted: '始めましょう',
      or: 'または',
      and: 'および'
    },
    accessibility: {
      skipToContent: 'メインコンテンツへスキップ',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      toggleTheme: 'ダークモード切り替え',
      increaseFontSize: 'フォントサイズを大きく',
      decreaseFontSize: 'フォントサイズを小さく',
      highContrast: 'ハイコントラストモード',
      reducedMotion: 'モーション削減',
      screenReader: 'スクリーンリーダーモード',
      keyboardNavigation: 'キーボードナビゲーション',
      closedCaptions: '字幕'
    },
    landing: {
      hero: {
        title: '次のオープニングアクトを見つける',
        subtitle: 'プロモーターやヘッドライナーと直接つながる。エージェントなし、仲介者なし—真剣なアーティストのためのプロフェッショナルな機会。',
        ctaPrimary: 'オープニングを探す',
        ctaSecondary: 'オープニングを投稿'
      },
      features: {
        artists: 'アーティスト向け',
        promoters: 'プロモーター向け',
        artistsDesc: '次のオープニングアクトを見つける。プロモーターやヘッドライナーと直接つながる。エージェントなし、仲介者なし—真剣なアーティストのためのプロフェッショナルな機会。',
        promotersDesc: 'プロモーターやヘッドライナーと直接つながる。エージェントなし、仲介者なし—真剣なアーティストのためのプロフェッショナルな機会。'
      },
      howItWorks: {
        title: '仕組み',
        step1: 'プロフィールを作成し、あなたの利用可能な日程を設定してください。',
        step2: 'あなたのショーをプロモートし、アーティストに発見されましょう。',
        step3: 'アーティストとつながり、条件を交渉してください。',
        step4: '予約を確定し、報酬を受領してください。'
      }
    },
    messages: {
      newMessage: '新しいメッセージ',
      sendMessage: 'メッセージを送信',
      typeMessage: 'メッセージを入力...',
      attachFile: 'ファイルを添付',
      templates: 'メッセージテンプレート',
      readReceipt: '既読',
      typing: '入力中...',
      noMessages: 'まだメッセージはありません。会話の開始を開始しましょう！',
      searchMessages: 'メッセージを検索...'
    },
    dashboard: {
      welcome: 'ようこそ戻ってきました！',
      recentActivity: '最近のアクティビティ',
      upcomingShows: '次に来るショー',
      applications: '応募',
      statistics: '統計',
      quickActions: '簡単なアクション'
    },
    browse: {
      title: 'アーティストを閲覧',
      filterByGenre: 'ジャンルでフィルタリング',
      filterByLocation: '場所でフィルタリング',
      filterByDate: '日付でフィルタリング',
      sortBy: '並べ替え',
      noResults: 'アーティストが見つかりません。フィルタを調整してみてください。',
      showingResults: '表示中: {count} 結果'
    },
    applications: {
      apply: 'このショーに応募',
      applied: 'このショーに応募済み',
      pending: '待機中',
      accepted: '承認済み',
      rejected: '拒否済み',
      withdrawn: '取り消し',
      viewApplication: '応募を確認',
      withdrawApplication: '応募を取り消す'
    },
    userTypes: {
      artist: 'アーティスト',
      promoter: 'プロモーター'
    },
    time: {
      today: '今日',
      yesterday: '昨日',
      tomorrow: '明日',
      daysAgo: '{count}日前',
      hoursAgo: '{count}時間前',
      minutesAgo: '{count}分前',
      justNow: '今'
    },
    errors: {
      generic: '何かがうまくいっていません。',
      networkError: 'ネットワークエラー。接続を確認してください。',
      notFound: 'ページが見つかりません。',
      unauthorized: '権限がありません。',
      validation: 'バリデーションエラー。'
    }
  },
  pt: {
    nav: {
      home: 'Início',
      browse: 'Navegar',
      community: 'Comunidade',
      messages: 'Mensagens',
      dashboard: 'Painel',
      settings: 'Configurações',
      login: 'Entrar',
      signup: 'Cadastrar',
      logout: 'Sair',
      saved: 'Salvo',
      post: 'Postar',
      pricing: 'Preços',
      about: 'Sobre',
      howItWorks: 'Como Funciona',
      faq: 'Perguntas Frequentes'
    },
    common: {
      save: 'Salvar',
      cancel: 'Cancelar',
      delete: 'Excluir',
      edit: 'Editar',
      close: 'Fechar',
      back: 'Voltar',
      next: 'Próximo',
      previous: 'Anterior',
      loading: 'Carregando...',
      error: 'Erro',
      success: 'Sucesso',
      search: 'Pesquisar',
      filter: 'Filtrar',
      apply: 'Aplicar',
      clear: 'Limpar',
      submit: 'Enviar',
      confirm: 'Confirmar',
      viewMore: 'Ver Mais',
      viewLess: 'Ver Menos',
      learnMore: 'Aprenda Mais',
      getStarted: 'Comece Agora',
      or: 'ou',
      and: 'e'
    },
    accessibility: {
      skipToContent: 'Pular para o conteúdo principal',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      toggleTheme: 'Alternar modo escuro',
      increaseFontSize: 'Aumentar tamanho da fonte',
      decreaseFontSize: 'Diminuir tamanho da fonte',
      highContrast: 'Modo de alto contraste',
      reducedMotion: 'Reduzir movimento',
      screenReader: 'Modo leitor de tela',
      keyboardNavigation: 'Navegação por teclado',
      closedCaptions: 'Legendas'
    },
    landing: {
      hero: {
        title: 'Encontre Seu Próximo Ato de Abertura',
        subtitle: 'Conecte-se diretamente com promotores e headliners. Sem agentes, sem intermediários—apenas oportunidades profissionais para artistas sérios.',
        ctaPrimary: 'Encontrar Aberturas',
        ctaSecondary: 'Publicar uma Abertura'
      },
      features: {
        artists: 'Para Artistas',
        promoters: 'Para Promotores',
        artistsDesc: 'Encontre o melhor ato de abertura para seu show. Conecte-se diretamente com promotores e headliners. Sem agentes, sem intermediários—apenas oportunidades profissionais para artistas sérios.',
        promotersDesc: 'Promova seus shows e alcance um público mais amplo. Conecte-se diretamente com promotores e headliners. Sem agentes, sem intermediários—apenas oportunidades profissionais para artistas sérios.'
      },
      howItWorks: {
        title: 'Como Funciona',
        step1: 'Crie um perfil e defina sua disponibilidade.',
        step2: 'Promova seu show e receba descoberta por artistas.',
        step3: 'Conecte-se com artistas e negocie os termos.',
        step4: 'Finalize a reserva e receba pagamento.'
      }
    },
    messages: {
      newMessage: 'Nova Mensagem',
      sendMessage: 'Enviar Mensagem',
      typeMessage: 'Digite uma mensagem...',
      attachFile: 'Anexar Arquivo',
      templates: 'Modelos de Mensagens',
      readReceipt: 'Lido',
      typing: 'está digitando...',
      noMessages: 'Nenhuma mensagem ainda. Comece uma conversa!',
      searchMessages: 'Pesquisar mensagens...'
    },
    dashboard: {
      welcome: 'Bem-vindo de volta!',
      recentActivity: 'Atividade Recente',
      upcomingShows: 'Shows Próximos',
      applications: 'Aplicações',
      statistics: 'Estatísticas',
      quickActions: 'Ações Rápidas'
    },
    browse: {
      title: 'Navegar Artistas',
      filterByGenre: 'Filtrar por Gênero',
      filterByLocation: 'Filtrar por Localização',
      filterByDate: 'Filtrar por Data',
      sortBy: 'Ordenar por',
      noResults: 'Nenhum artista encontrado. Tente ajustar seus filtros.',
      showingResults: 'Mostrando {count} resultados'
    },
    applications: {
      apply: 'Aplicar a este show',
      applied: 'Aplicado a este show',
      pending: 'Pendente',
      accepted: 'Aceito',
      rejected: 'Rejeitado',
      withdrawn: 'Retirado',
      viewApplication: 'Ver Aplicação',
      withdrawApplication: 'Retirar Aplicação'
    },
    userTypes: {
      artist: 'Artista',
      promoter: 'Promotor'
    },
    time: {
      today: 'Hoje',
      yesterday: 'Ontem',
      tomorrow: 'Amanhã',
      daysAgo: '{count} dias atrás',
      hoursAgo: '{count} horas atrás',
      minutesAgo: '{count} minutos atrás',
      justNow: 'Agora'
    },
    errors: {
      generic: 'Algo deu errado.',
      networkError: 'Erro de rede. Por favor, verifique sua conexão.',
      notFound: 'Página não encontrada.',
      unauthorized: 'Acesso não autorizado.',
      validation: 'Erro de validação.'
    }
  }
};
export function useTranslation(language: Language) {
  return translations[language];
}
export function getTranslation(language: Language, key: string): string {
  const keys = key.split('.');
  let value: any = translations[language];
  for (const k of keys) {
    value = value?.[k];
  }
  return value || key;
}