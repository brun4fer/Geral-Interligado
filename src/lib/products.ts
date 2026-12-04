export type ProductIcon = "coding" | "video" | "goal" | "users" | "chart" | "map" | "live" | "document" | "presentation" | "training" | "scouting";

export type ProductStatus = "available" | "configuration" | "planned";

export type Product = {
  id: string;
  title: string;
  description: string;
  url?: string;
  icon: ProductIcon;
  status: ProductStatus;
};

export type EcosystemArea = {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "opponent-team" | "opponent-player" | "our-team" | "our-player" | "practice" | "individual" | "collective" | "scouting";
  accent: string;
  products: Product[];
};

function configuredProduct(product: Omit<Product, "status">): Product {
  return { ...product, status: product.url ? "available" : "configuration" };
}

function actionMapEntryUrl(baseUrl: string, destination: "/teams" | "/players" | "/gps/teams" | "/gps/players" | "/gps/training/teams") {
  const normalizedBaseUrl = baseUrl.replace(/\/+$/, "");
  return `${normalizedBaseUrl}/login?next=${encodeURIComponent(destination)}`;
}

export function getEcosystemAreas(): EcosystemArea[] {
  const tactiDrawUrl = process.env.TACTIDRAW_URL?.trim() || "https://draw-analysis.vercel.app";
  // Public product domains are valid both in production and when the portal is
  // started locally. Environment values still take precedence, including when a
  // future deployment gets a custom domain.
  const gamePlanUrl = process.env.GAMEPLAN_URL?.trim() || "https://ap-gameplan.vercel.app";
  const gameReviewUrl = process.env.GAME_REVIEW_URL?.trim() || "https://ap-game-review.vercel.app";
  const writtenReportUrl = process.env.WRITTEN_REPORT_URL?.trim() || "https://draw-analysis-m24m.vercel.app";
  const liveGameUrl = process.env.LIVE_GAME_URL?.trim() || "https://live-game-lilac.vercel.app";
  // This must remain the public production domain. Vercel deployment URLs can
  // be protected and redirect users to Vercel Authentication instead.
  const liveTrainingUrl = "https://livetraining-brun4fers-projects.vercel.app";
  const opponentPlayersUrl = process.env.OPPONENT_PLAYERS_URL?.trim() || "https://ap-opponent-players.vercel.app";
  const individualWrittenReportUrl = process.env.INDIVIDUAL_WRITTEN_REPORT_URL?.trim() || "https://ap-individual-written-report.vercel.app";
  const opponentPlayerVideoAnalysisUrl = process.env.OPPONENT_PLAYER_VIDEO_ANALYSIS_URL?.trim() || "https://ap-opponent-player-video-analysis.vercel.app";
  const ourPlayerPerformanceReportUrl = process.env.OUR_PLAYER_PERFORMANCE_REPORT_URL?.trim() || "https://ap-our-player-performance-report.vercel.app";
  const ourPlayerVideoAnalysisUrl = process.env.OUR_PLAYER_VIDEO_ANALYSIS_URL?.trim() || "https://ap-our-player-video-analysis.vercel.app";
  const collectiveTrainingVideoAnalysisUrl = process.env.COLLECTIVE_TRAINING_VIDEO_ANALYSIS_URL?.trim() || "https://ap-collective-training-video-analys.vercel.app";
  const individualTrainingVideoAnalysisUrl = process.env.INDIVIDUAL_TRAINING_VIDEO_ANALYSIS_URL?.trim() || "https://ap-individual-training-video-analys.vercel.app";
  const trainingWellnessUrl = process.env.TRAINING_WELLNESS_URL?.trim() || "https://ap-training-wellness.vercel.app";
  const trainingExercisesUrl = process.env.TRAINING_EXERCISES_URL?.trim() || "https://ap-training-exercises.vercel.app";
  const actionMapUrl = process.env.ACTION_MAP_URL?.trim() || "https://football-our-players-yavn.vercel.app";

  const tactiDraw = configuredProduct({
    id: "tactidraw",
    title: "Opponent Video Analysis",
    description: "Análise de vídeo, desenho tático e construção de apresentações.",
    url: `${tactiDrawUrl.replace(/\/+$/, "")}/?area=opponent-teams`,
    icon: "presentation",
  });

  const gamePlan = configuredProduct({
    id: "gameplan",
    title: "GamePlan",
    description: "Planeamento do jogo com apresentações próprias e a mesma biblioteca de vídeos.",
    url: `${gamePlanUrl.replace(/\/+$/, "")}/?area=opponent-teams`,
    icon: "presentation",
  });

  const writtenReport = configuredProduct({
    id: "written-report",
    title: "Written Report",
    description: "Relatório do adversário com dados do jogo, esquemas, desenhos e momentos táticos.",
    url: writtenReportUrl,
    icon: "document",
  });

  return [
    {
      id: "opponent-teams",
      number: "01",
      title: "Opponent teams",
      description: "Preparação coletiva do adversário, do vídeo ao plano de jogo.",
      icon: "opponent-team",
      accent: "#55ddeb",
      products: [
        {
          id: "opponents-video-analysis",
          title: "Coding and Analysing",
          description: "Codificação, consulta e análise dos momentos coletivos do adversário.",
          url: "https://analise-adversario.vercel.app/",
          icon: "coding",
          status: "available",
        },
        writtenReport,
        {
          id: "goals-scored",
          title: "Goals Scored",
          description: "Padrões e contexto dos golos marcados pelo adversário.",
          url: "https://football-analysis1.vercel.app/?area=opponent-teams",
          icon: "goal",
          status: "available",
        },
        tactiDraw,
        gamePlan,
        configuredProduct({
          id: "live-game",
          title: "Live Game",
          description: "Registo, replay e apoio à decisão durante o jogo.",
          url: liveGameUrl,
          icon: "live",
        }),
      ],
    },
    {
      id: "opponent-players",
      number: "02",
      title: "Opponent players",
      description: "Individual profiles of the players our team will face.",
      icon: "opponent-player",
      accent: "#aa8cff",
      products: [
        configuredProduct({
          id: "opponent-player-squad-list",
          title: "Squad List",
          description: "Opponent squad and essential information about each player.",
          url: opponentPlayersUrl,
          icon: "users",
        }),
        configuredProduct({
          id: "opponent-player-written-report",
          title: "Individual Written Report",
          description: "Individual observations, strengths and weaknesses for each player.",
          url: individualWrittenReportUrl,
          icon: "document",
        }),
        configuredProduct({
          id: "opponent-player-video-analysis",
          title: "Opponent Player Video Analysis",
          description: "Clips and video analysis of the opponent players' actions.",
          url: opponentPlayerVideoAnalysisUrl,
          icon: "video",
        }),
        configuredProduct({
          id: "opponent-player-coding-games",
          title: "Coding and Analysis Games",
          description: "Coding and analysis of opponent players across full matches.",
          url: "/sso/launch/coding-analysis-games-opponent",
          icon: "coding",
        }),
        configuredProduct({
          id: "opponent-player-coding-video",
          title: "Coding and Analysis Video",
          description: "Coding and analysis of an opponent player's actions across video clips.",
          url: "/sso/launch/coding-analysis-video",
          icon: "coding",
        }),
      ],
    },
    {
      id: "our-team-performance",
      number: "03",
      title: "Our team performance",
      description: "Collective analysis and match performance review of our team.",
      icon: "our-team",
      accent: "#3ee6a8",
      products: [
        {
          id: "team-analysis",
          title: "Coding and Analysis",
          description: "Moments, submoments, maps and analysis of our team.",
          url: "/sso/launch/analise-equipa",
          icon: "coding",
          status: "available",
        },
        {
          id: "our-team-performance-reports",
          title: "Action Map",
          description: "Collective statistics, action maps and team performance charts.",
          url: actionMapEntryUrl(actionMapUrl, "/teams"),
          icon: "map",
          status: "available",
        },
        {
          id: "our-team-goals-scored",
          title: "Goals Scored",
          description: "Patterns and context behind the goals scored by our team.",
          url: "https://football-analysis1.vercel.app/?area=our-team",
          icon: "goal",
          status: "available",
        },
        {
          id: "our-team-gps",
          title: "GPS",
          description: "Collective physical load calculated from the players' GPS statistics.",
          url: actionMapEntryUrl(actionMapUrl, "/gps/teams"),
          icon: "map",
          status: "available",
        },
        {
          id: "our-goals-suffered",
          title: "Goals Suffered",
          description: "Tactical context and players involved in each goal suffered.",
          url: "https://golossofridos.vercel.app/",
          icon: "goal",
          status: "available",
        },
        configuredProduct({
          id: "our-team-game-review",
          title: "Game Review",
          description: "Complete match review with video, tactical drawings and dedicated presentations.",
          url: gameReviewUrl,
          icon: "presentation",
        }),
      ],
    },
    {
      id: "our-players-performance",
      number: "04",
      title: "Our players performance",
      description: "Individual video, actions and performance indicators for our players.",
      icon: "our-player",
      accent: "#f6b94f",
      products: [
        {
          id: "our-player-coding-analysis",
          title: "Coding and Analysis",
          description: "Coding and reviewing individual actions directly in the video.",
          url: "https://video-analise-jogadores.vercel.app/",
          icon: "coding",
          status: "available",
        },
        {
          id: "our-player-action-map",
          title: "Action Map",
          description: "Statistics, comparisons and individual performance maps.",
          url: actionMapEntryUrl(actionMapUrl, "/players"),
          icon: "map",
          status: "available",
        },
        configuredProduct({
          id: "our-player-performance-report",
          title: "Individual Written Report",
          description: "Individual written report for each of our players.",
          url: ourPlayerPerformanceReportUrl,
          icon: "document",
        }),
        configuredProduct({
          id: "our-player-video-analysis",
          title: "Video Analysis",
          description: "Video analysis of each player's actions and behaviours.",
          url: ourPlayerVideoAnalysisUrl,
          icon: "video",
        }),
        {
          id: "our-player-gps",
          title: "GPS",
          description: "External load, distance, speed and physical performance indicators.",
          url: actionMapEntryUrl(actionMapUrl, "/gps/players"),
          icon: "map",
          status: "available",
        },
      ],
    },
    {
      id: "practice",
      number: "05",
      title: "Training",
      description: "Planning and monitoring of the training process.",
      icon: "practice",
      accent: "#fb7185",
      products: [
        configuredProduct({
          id: "live-training",
          title: "Coding and Analysis (Live Training)",
          description: "Live coding and analysis of training sessions on the pitch.",
          url: liveTrainingUrl,
          icon: "coding",
        }),
        configuredProduct({
          id: "training-exercises",
          title: "Training Exercises",
          description: "Design drills, players, equipment and complete training-session plans.",
          url: trainingExercisesUrl,
          icon: "training",
        }),
        configuredProduct({
          id: "training-individual-video-analysis",
          title: "Individual Video Analysis",
          description: "Video analysis of individual performance during training.",
          url: individualTrainingVideoAnalysisUrl,
          icon: "video",
        }),
        configuredProduct({
          id: "training-collective-video-analysis",
          title: "Collective Video Analysis",
          description: "Video analysis of drills and collective behaviours.",
          url: collectiveTrainingVideoAnalysisUrl,
          icon: "video",
        }),
        {
          id: "training-gps",
          title: "GPS",
          description: "External load and physical indicators recorded during training.",
          url: actionMapEntryUrl(actionMapUrl, "/gps/training/teams"),
          icon: "map",
          status: "available",
        },
        configuredProduct({
          id: "training-wellness-report",
          title: "Wellness Report",
          description: "Wellness, fatigue and availability before and after training.",
          url: trainingWellnessUrl,
          icon: "chart",
        }),
      ],
    },
    {
      id: "individual-tactics",
      number: "06",
      title: "Individual technique",
      description: "Specific technical work by position, role and player.",
      icon: "individual",
      accent: "#facc15",
      products: [
        {
          id: "individual-technical-coding-analysis",
          title: "Coding and Analysis",
          description: "Video coding and technical analysis focused on an individual player.",
          url: "/sso/launch/individual-technical-analysis",
          icon: "coding",
          status: "available",
        },
        {
          ...tactiDraw,
          id: "individual-technical-video-analysis",
          title: "Video Analysis",
          url: `${tactiDrawUrl.replace(/\/+$/, "")}/?area=individual-technique`,
          description: "Video analysis and drawing for individual technical development.",
        },
      ],
    },
    {
      id: "collective-tactics",
      number: "07",
      title: "Collective tactics",
      description: "Collective strategy, principles and preparation for the next match.",
      icon: "collective",
      accent: "#a3ff12",
      products: [
        {
          id: "collective-tactical-coding-analysis",
          title: "Coding and Analysis",
          description: "Coding and analysis of collective principles and behaviours.",
          icon: "coding",
          status: "planned",
        },
        {
          ...gamePlan,
          id: "collective-tactical-studies-reports",
          title: "Studies and Reports",
          url: `${gamePlanUrl.replace(/\/+$/, "")}/?area=collective-tactics`,
          description: "Collective studies and game-plan preparation.",
        },
        {
          ...tactiDraw,
          id: "collective-tactical-video-analysis",
          title: "Video Analysis",
          url: `${tactiDrawUrl.replace(/\/+$/, "")}/?area=collective-tactics`,
          description: "Video analysis and drawing of collective behaviours.",
        },
      ],
    },
    {
      id: "scouting",
      number: "08",
      title: "Scouting",
      description: "Observation, comparison and decision-making on potential players.",
      icon: "scouting",
      accent: "#c4b5fd",
      products: [
        configuredProduct({
          id: "scouting-coding-games",
          title: "Coding and Analysis Games",
          description: "Scouting analysis across full matches and game contexts.",
          url: "/sso/launch/coding-analysis-scouting-games",
          icon: "coding",
        }),
        configuredProduct({
          id: "scouting-coding-video",
          title: "Coding and Analysis Video",
          description: "Individual player observation and coding for recruitment scouting.",
          url: "/sso/launch/coding-analysis-scouting",
          icon: "coding",
        }),
        {
          id: "scouting-player-list",
          title: "Player List",
          description: "Database of observed players, filters and recruitment lists.",
          icon: "scouting",
          status: "planned",
        },
        {
          id: "scouting-shadow-teams",
          title: "Shadow Teams",
          description: "Future squad planning by position and player profile.",
          icon: "users",
          status: "planned",
        },
      ],
    },
  ];
}
