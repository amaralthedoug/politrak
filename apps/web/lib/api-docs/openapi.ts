// OpenAPI 3.1.0 Spec for Politrack API
// Matches interfaces from docs/TYPES.md

export const openapiSpec = {
  openapi: "3.1.0",
  info: {
    title: "Politrack API",
    version: "0.1.0",
    description:
      "API de monitoramento parlamentar brasileiro. Acompanhe votos, gastos, projetos de lei e notícias do Congresso Nacional.",
    contact: {
      name: "Politrack",
      url: "https://politrack.app",
    },
  },
  servers: [
    { url: "http://localhost:3000/api", description: "Development" },
    { url: "https://politrack.app/api", description: "Production" },
  ],
  tags: [
    { name: "Feed", description: "Feed de atividades parlamentares" },
    { name: "Politicians", description: "Dados de parlamentares" },
    { name: "Search", description: "Busca multi-escopo" },
    { name: "Follows", description: "Seguir/deixar de seguir parlamentares" },
    { name: "Reactions", description: "Reações (like/dislike) em posts" },
    { name: "Saved", description: "Itens salvos e pastas" },
    { name: "Notifications", description: "Notificações do usuário" },
  ],
  paths: {
    "/feed": {
      get: {
        tags: ["Feed"],
        summary: "Listar posts do feed",
        description: "Retorna posts paginados por cursor. Tab 'seguindo' requer autenticação.",
        operationId: "getFeed",
        parameters: [
          { name: "tab", in: "query", required: false, schema: { type: "string", enum: ["tudo", "seguindo", "noticias"], default: "tudo" }, description: "Aba do feed" },
          { name: "cursor", in: "query", required: false, schema: { type: "string" }, description: "Cursor para paginação" },
          { name: "limit", in: "query", required: false, schema: { type: "integer", default: 20, minimum: 1, maximum: 50 }, description: "Itens por página" },
        ],
        responses: {
          "200": {
            description: "Lista de posts",
            content: { "application/json": { schema: { $ref: "#/components/schemas/FeedResponse" } } },
          },
        },
      },
    },
    "/feed/trends": {
      get: {
        tags: ["Feed"],
        summary: "Listar tendências (Top 50)",
        description: "Retorna as 50 tendências mais relevantes do Congresso Nacional. Lista fixa, sem scroll infinito.",
        operationId: "getTrends",
        responses: {
          "200": {
            description: "Lista de tendências",
            content: { "application/json": { schema: { type: "object", properties: { trends: { type: "array", items: { $ref: "#/components/schemas/Trend" } } } } } },
          },
        },
      },
    },
    "/search": {
      get: {
        tags: ["Search"],
        summary: "Busca multi-escopo",
        description: "Busca por parlamentares, partidos, votações ou projetos. Escopos separados com filtros por UF, partido e período.",
        operationId: "search",
        parameters: [
          { name: "q", in: "query", required: true, schema: { type: "string", minLength: 2 }, description: "Termo de busca" },
          { name: "scope", in: "query", required: false, schema: { type: "string", enum: ["parlamentares", "partidos", "votacoes", "projetos"], default: "parlamentares" }, description: "Escopo da busca" },
          { name: "uf", in: "query", required: false, schema: { type: "string", minLength: 2, maxLength: 2 }, description: "Filtro por estado (UF)" },
          { name: "party", in: "query", required: false, schema: { type: "string" }, description: "Filtro por partido" },
          { name: "cursor", in: "query", required: false, schema: { type: "string" } },
          { name: "limit", in: "query", required: false, schema: { type: "integer", default: 20 } },
        ],
        responses: {
          "200": {
            description: "Resultados da busca",
            content: { "application/json": { schema: { $ref: "#/components/schemas/SearchResponse" } } },
          },
        },
      },
    },
    "/politicians": {
      get: {
        tags: ["Politicians"],
        summary: "Listar parlamentares",
        description: "Retorna lista paginada de parlamentares com filtros por UF, partido e cargo.",
        operationId: "listPoliticians",
        parameters: [
          { name: "uf", in: "query", required: false, schema: { type: "string" }, description: "Filtro por estado" },
          { name: "party", in: "query", required: false, schema: { type: "string" }, description: "Filtro por partido" },
          { name: "role", in: "query", required: false, schema: { type: "string", enum: ["deputado", "senador"] }, description: "Filtro por cargo" },
          { name: "cursor", in: "query", required: false, schema: { type: "string" } },
          { name: "limit", in: "query", required: false, schema: { type: "integer", default: 20 } },
        ],
        responses: {
          "200": {
            description: "Lista de parlamentares",
            content: { "application/json": { schema: { type: "object", properties: { politicians: { type: "array", items: { $ref: "#/components/schemas/PoliticianCard" } }, nextCursor: { type: "string", nullable: true }, hasMore: { type: "boolean" } } } } },
          },
        },
      },
    },
    "/politicians/{slug}": {
      get: {
        tags: ["Politicians"],
        summary: "Perfil completo do parlamentar",
        description: "Retorna dados completos incluindo estatísticas, posts recentes e status de follow.",
        operationId: "getPoliticianProfile",
        parameters: [
          { name: "slug", in: "path", required: true, schema: { type: "string" }, description: "Slug do parlamentar (ex: nikolas-ferreira-pl-mg)" },
        ],
        responses: {
          "200": {
            description: "Perfil do parlamentar",
            content: { "application/json": { schema: { $ref: "#/components/schemas/PoliticianProfile" } } },
          },
          "404": { description: "Parlamentar não encontrado" },
        },
      },
    },
    "/politicians/{slug}/votes": {
      get: {
        tags: ["Politicians"],
        summary: "Votos do parlamentar",
        operationId: "getPoliticianVotes",
        parameters: [
          { name: "slug", in: "path", required: true, schema: { type: "string" } },
          { name: "cursor", in: "query", required: false, schema: { type: "string" } },
          { name: "limit", in: "query", required: false, schema: { type: "integer", default: 20 } },
        ],
        responses: {
          "200": {
            description: "Lista de votos",
            content: { "application/json": { schema: { $ref: "#/components/schemas/FeedResponse" } } },
          },
          "404": { description: "Parlamentar não encontrado" },
        },
      },
    },
    "/politicians/{slug}/expenses": {
      get: {
        tags: ["Politicians"],
        summary: "Gastos do parlamentar",
        operationId: "getPoliticianExpenses",
        parameters: [
          { name: "slug", in: "path", required: true, schema: { type: "string" } },
          { name: "cursor", in: "query", required: false, schema: { type: "string" } },
          { name: "limit", in: "query", required: false, schema: { type: "integer", default: 20 } },
        ],
        responses: {
          "200": {
            description: "Lista de gastos",
            content: { "application/json": { schema: { $ref: "#/components/schemas/FeedResponse" } } },
          },
          "404": { description: "Parlamentar não encontrado" },
        },
      },
    },
    "/politicians/{slug}/bills": {
      get: {
        tags: ["Politicians"],
        summary: "Projetos de lei do parlamentar",
        operationId: "getPoliticianBills",
        parameters: [
          { name: "slug", in: "path", required: true, schema: { type: "string" } },
          { name: "cursor", in: "query", required: false, schema: { type: "string" } },
          { name: "limit", in: "query", required: false, schema: { type: "integer", default: 20 } },
        ],
        responses: {
          "200": {
            description: "Lista de projetos",
            content: { "application/json": { schema: { $ref: "#/components/schemas/FeedResponse" } } },
          },
          "404": { description: "Parlamentar não encontrado" },
        },
      },
    },
    "/follows": {
      get: {
        tags: ["Follows"],
        summary: "Listar parlamentares seguidos",
        description: "Retorna os parlamentares que o usuário autenticado segue.",
        operationId: "listFollows",
        parameters: [
          { name: "cursor", in: "query", required: false, schema: { type: "string" } },
          { name: "limit", in: "query", required: false, schema: { type: "integer", default: 20 } },
        ],
        responses: {
          "200": {
            description: "Lista de parlamentares seguidos",
            content: { "application/json": { schema: { type: "object", properties: { politicians: { type: "array", items: { $ref: "#/components/schemas/PoliticianCard" } }, followCount: { type: "integer" }, maxFollows: { type: "integer" } } } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
      post: {
        tags: ["Follows"],
        summary: "Seguir/deixar de seguir parlamentar",
        operationId: "toggleFollow",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { type: "object", required: ["politicianId", "action"], properties: { politicianId: { type: "string" }, action: { type: "string", enum: ["follow", "unfollow"] } } } } },
        },
        responses: {
          "200": {
            description: "Resultado da ação",
            content: { "application/json": { schema: { type: "object", properties: { success: { type: "boolean" }, isFollowed: { type: "boolean" } } } } },
          },
          "401": { description: "Não autenticado" },
          "429": { description: "Limite de follows atingido (free tier: 10)" },
        },
      },
    },
    "/reactions": {
      post: {
        tags: ["Reactions"],
        summary: "Reagir a um post",
        description: "Adiciona like, dislike ou remove reação existente.",
        operationId: "toggleReaction",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { type: "object", required: ["postId", "type"], properties: { postId: { type: "string" }, type: { type: "string", enum: ["like", "dislike", "remove"] } } } } },
        },
        responses: {
          "200": {
            description: "Contagem atualizada",
            content: { "application/json": { schema: { type: "object", properties: { success: { type: "boolean" }, likeCount: { type: "integer" }, dislikeCount: { type: "integer" } } } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
    },
    "/saved": {
      get: {
        tags: ["Saved"],
        summary: "Listar posts salvos",
        operationId: "listSaved",
        parameters: [
          { name: "folderId", in: "query", required: false, schema: { type: "string" }, description: "Filtrar por pasta" },
          { name: "cursor", in: "query", required: false, schema: { type: "string" } },
          { name: "limit", in: "query", required: false, schema: { type: "integer", default: 20 } },
        ],
        responses: {
          "200": {
            description: "Posts salvos",
            content: { "application/json": { schema: { $ref: "#/components/schemas/FeedResponse" } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
      post: {
        tags: ["Saved"],
        summary: "Salvar/remover post",
        operationId: "toggleSaved",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { type: "object", required: ["postId", "action"], properties: { postId: { type: "string" }, folderId: { type: "string", nullable: true }, action: { type: "string", enum: ["save", "unsave"] } } } } },
        },
        responses: {
          "200": {
            description: "Resultado",
            content: { "application/json": { schema: { type: "object", properties: { success: { type: "boolean" }, isSaved: { type: "boolean" } } } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
    },
    "/saved/folders": {
      get: {
        tags: ["Saved"],
        summary: "Listar pastas de salvos",
        operationId: "listFolders",
        responses: {
          "200": {
            description: "Lista de pastas",
            content: { "application/json": { schema: { type: "object", properties: { folders: { type: "array", items: { $ref: "#/components/schemas/SavedFolder" } } } } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
      post: {
        tags: ["Saved"],
        summary: "Criar pasta de salvos",
        operationId: "createFolder",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { type: "object", required: ["name"], properties: { name: { type: "string", minLength: 1, maxLength: 50 } } } } },
        },
        responses: {
          "201": {
            description: "Pasta criada",
            content: { "application/json": { schema: { $ref: "#/components/schemas/SavedFolder" } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
    },
    "/notifications": {
      get: {
        tags: ["Notifications"],
        summary: "Listar notificações",
        description: "Retorna notificações do usuário, com suporte a filtro de não-lidas.",
        operationId: "listNotifications",
        parameters: [
          { name: "unreadOnly", in: "query", required: false, schema: { type: "boolean", default: false } },
          { name: "cursor", in: "query", required: false, schema: { type: "string" } },
          { name: "limit", in: "query", required: false, schema: { type: "integer", default: 20 } },
        ],
        responses: {
          "200": {
            description: "Lista de notificações",
            content: { "application/json": { schema: { type: "object", properties: { notifications: { type: "array", items: { $ref: "#/components/schemas/Notification" } }, unreadCount: { type: "integer" }, nextCursor: { type: "string", nullable: true }, hasMore: { type: "boolean" } } } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
    },
    "/notifications/read-all": {
      post: {
        tags: ["Notifications"],
        summary: "Marcar todas notificações como lidas",
        operationId: "markAllRead",
        responses: {
          "200": {
            description: "Resultado",
            content: { "application/json": { schema: { type: "object", properties: { success: { type: "boolean" } } } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
    },
    "/notifications/preferences": {
      get: {
        tags: ["Notifications"],
        summary: "Obter preferências de notificação",
        operationId: "getNotificationPreferences",
        responses: {
          "200": {
            description: "Preferências",
            content: { "application/json": { schema: { $ref: "#/components/schemas/NotificationPreferences" } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
      put: {
        tags: ["Notifications"],
        summary: "Atualizar preferências de notificação",
        operationId: "updateNotificationPreferences",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/NotificationPreferences" } } },
        },
        responses: {
          "200": {
            description: "Preferências atualizadas",
            content: { "application/json": { schema: { $ref: "#/components/schemas/NotificationPreferences" } } },
          },
          "401": { description: "Não autenticado" },
        },
      },
    },
  },
  components: {
    schemas: {
      PoliticianCard: {
        type: "object",
        required: ["id", "name", "slug", "stateUf", "role", "isFollowed"],
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string", examples: ["Nikolas Ferreira"] },
          slug: { type: "string", examples: ["nikolas-ferreira-pl-mg"] },
          party: { type: "string", nullable: true, examples: ["PL"] },
          stateUf: { type: "string", minLength: 2, maxLength: 2, examples: ["MG"] },
          photoUrl: { type: "string", nullable: true, format: "uri" },
          role: { type: "string", enum: ["deputado", "senador"] },
          isFollowed: { type: "boolean" },
        },
      },
      PoliticianProfile: {
        type: "object",
        allOf: [
          { $ref: "#/components/schemas/PoliticianCard" },
          {
            type: "object",
            properties: {
              externalId: { type: "string" },
              source: { type: "string", enum: ["camara", "senado"] },
              legislature: { type: "string", nullable: true },
              status: { type: "string", enum: ["active", "inactive", "away"] },
              metadata: { type: "object" },
              followerCount: { type: "integer" },
              stats: { $ref: "#/components/schemas/PoliticianStats" },
              recentPosts: { type: "array", items: { $ref: "#/components/schemas/Post" } },
              createdAt: { type: "string", format: "date-time" },
              updatedAt: { type: "string", format: "date-time" },
            },
          },
        ],
      },
      PoliticianStats: {
        type: "object",
        properties: {
          totalVotes: { type: "integer" },
          totalExpenses: { type: "integer", description: "Em centavos (BRL)" },
          totalBills: { type: "integer" },
          attendanceRate: { type: "number", minimum: 0, maximum: 100 },
          lastActivity: { type: "string", format: "date-time", nullable: true },
        },
      },
      Post: {
        type: "object",
        required: ["id", "politicianId", "type", "title"],
        properties: {
          id: { type: "string", format: "uuid" },
          politicianId: { type: "string" },
          politician: { $ref: "#/components/schemas/PoliticianCard" },
          type: { type: "string", enum: ["voto", "gasto", "projeto", "noticia"] },
          title: { type: "string" },
          summary: { type: "string", nullable: true },
          factData: { oneOf: [
            { $ref: "#/components/schemas/VotoFact" },
            { $ref: "#/components/schemas/GastoFact" },
            { $ref: "#/components/schemas/ProjetoFact" },
            { $ref: "#/components/schemas/NoticiaFact" },
          ]},
          sourceUrl: { type: "string", nullable: true, format: "uri" },
          sourceName: { type: "string", nullable: true },
          engagementScore: { type: "number" },
          likeCount: { type: "integer" },
          dislikeCount: { type: "integer" },
          publishedAt: { type: "string", format: "date-time" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      VotoFact: {
        type: "object",
        required: ["type", "proposicaoId", "voto", "resultado"],
        properties: {
          type: { type: "string", const: "voto" },
          proposicaoId: { type: "string" },
          proposicaoTitulo: { type: "string" },
          voto: { type: "string", enum: ["sim", "nao", "abstencao", "obstrucao", "ausente"] },
          resultado: { type: "string", enum: ["aprovado", "rejeitado", "em_andamento"] },
          totalSim: { type: "integer" },
          totalNao: { type: "integer" },
          totalAbstencao: { type: "integer" },
        },
      },
      GastoFact: {
        type: "object",
        required: ["type", "categoria", "valor"],
        properties: {
          type: { type: "string", const: "gasto" },
          categoria: { type: "string" },
          valor: { type: "integer", description: "Em centavos (BRL)" },
          fornecedor: { type: "string", nullable: true },
          documento: { type: "string", nullable: true },
          dataDocumento: { type: "string", format: "date" },
        },
      },
      ProjetoFact: {
        type: "object",
        required: ["type", "proposicaoId", "siglaTipo", "numero", "ano"],
        properties: {
          type: { type: "string", const: "projeto" },
          proposicaoId: { type: "string" },
          siglaTipo: { type: "string", examples: ["PL", "PEC", "PLP"] },
          numero: { type: "integer" },
          ano: { type: "integer" },
          ementa: { type: "string" },
          situacao: { type: "string" },
          dataApresentacao: { type: "string", format: "date" },
        },
      },
      NoticiaFact: {
        type: "object",
        required: ["type", "fonte", "url"],
        properties: {
          type: { type: "string", const: "noticia" },
          fonte: { type: "string" },
          url: { type: "string", format: "uri" },
          imageUrl: { type: "string", nullable: true, format: "uri" },
          resumo: { type: "string" },
        },
      },
      FeedResponse: {
        type: "object",
        properties: {
          posts: { type: "array", items: { $ref: "#/components/schemas/Post" } },
          nextCursor: { type: "string", nullable: true },
          hasMore: { type: "boolean" },
        },
      },
      Trend: {
        type: "object",
        properties: {
          id: { type: "string" },
          topic: { type: "string" },
          category: { type: "string", enum: ["voto", "gasto", "projeto", "noticia"], nullable: true },
          score: { type: "number" },
          postCount: { type: "integer" },
          relatedPostIds: { type: "array", items: { type: "string" } },
          calculatedAt: { type: "string", format: "date-time" },
        },
      },
      Notification: {
        type: "object",
        properties: {
          id: { type: "string" },
          userId: { type: "string" },
          type: { type: "string", enum: ["voto", "gasto", "projeto", "processo", "sistema"] },
          title: { type: "string" },
          body: { type: "string", nullable: true },
          data: { type: "object", properties: { postIds: { type: "array", items: { type: "string" } }, politicianIds: { type: "array", items: { type: "string" } }, url: { type: "string" } } },
          isAggregated: { type: "boolean" },
          aggregatedCount: { type: "integer" },
          readAt: { type: "string", format: "date-time", nullable: true },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      NotificationPreferences: {
        type: "object",
        properties: {
          userId: { type: "string" },
          gastos: { type: "boolean" },
          votos: { type: "boolean" },
          projetos: { type: "boolean" },
          processos: { type: "boolean" },
          sistema: { type: "boolean" },
        },
      },
      SavedFolder: {
        type: "object",
        properties: {
          id: { type: "string" },
          userId: { type: "string" },
          name: { type: "string" },
          itemCount: { type: "integer" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      SearchResponse: {
        type: "object",
        properties: {
          scope: { type: "string", enum: ["parlamentares", "partidos", "votacoes", "projetos"] },
          items: { type: "array", items: {} },
          nextCursor: { type: "string", nullable: true },
          hasMore: { type: "boolean" },
        },
      },
      PartyCard: {
        type: "object",
        properties: {
          sigla: { type: "string" },
          name: { type: "string" },
          memberCount: { type: "integer" },
          governmentPosition: { type: "string", enum: ["base", "oposicao", "independente"] },
        },
      },
    },
  },
};
