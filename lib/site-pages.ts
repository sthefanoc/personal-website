import type { Locale } from './i18n/routing';

type Section = [heading: string, paragraph: string];
type Copy = {
  resume: [title: string, summary: string, print: string];
  engineering: [title: string, ...sections: Section[]];
  privacy: [title: string, ...sections: Section[]];
  changelog: [title: string, ...sections: Section[]];
};

export const sitePages: Record<Locale, Copy> = {
  en: {
    resume: [
      'Résumé',
      'Full-stack developer in São Paulo, Brazil. I build interfaces with React and TypeScript and backends with Django. Before joining Unwrapit, I built self-checkout software at E-Deploy and co-founded a growth consultancy.',
      'Print or save as PDF',
    ],
    engineering: [
      'Engineering',
      [
        'From Markdown to a page',
        'Articles live alongside the code. The server parses Markdown, sanitizes the HTML and highlights code before sending the page. Readers can copy a snippet without copying line numbers.',
      ],
      [
        'Why keep content in Git?',
        'A change to an article and its renderer can share one review and one rollback. The trade-off is that publishing requires a deployment.',
      ],
    ],
    changelog: [
      'Changelog',
      [
        'Local publishing',
        'Posts and projects moved into typed files. Translations share a key so a language switch can follow a different slug.',
      ],
      [
        'Reading and sharing',
        'Added engineering notes and a printable résumé with a plain-text download.',
      ],
    ],
    privacy: [
      'Privacy',
      [
        'Preferences and visits',
        'A cookie remembers your language for up to a year. Your browser stores the theme locally. On Vercel production deployments, Vercel Analytics measures visits.',
      ],
      [
        'Messages and subscriptions',
        'Resend delivers your name, email, subject and message so I can reply. Upstash holds a pending newsletter address and language for up to 24 hours. After confirmation, Resend stores both for delivery.',
      ],
      [
        'Abuse prevention and your rights',
        'Cloudflare Turnstile checks submissions. Upstash limits requests using the connection IP on supported hosts. Email me to request access, correction, deletion or to unsubscribe.',
      ],
    ],
  },
  pt: {
    resume: [
      'Currículo',
      'Desenvolvedor full stack em São Paulo, Brasil. Crio interfaces com React e TypeScript e serviços com Django. Antes da Unwrapit, desenvolvi software de autoatendimento na E-Deploy e cofundei uma consultoria de crescimento.',
      'Imprimir ou salvar em PDF',
    ],
    engineering: [
      'Engenharia',
      [
        'Do Markdown à página',
        'Os artigos ficam junto do código. O servidor interpreta Markdown, sanitiza o HTML e destaca o código antes de enviar a página. É possível copiar um trecho sem os números das linhas.',
      ],
      [
        'Por que usar Git?',
        'Um artigo e o código que o exibe podem ser revisados e revertidos juntos. Em troca, publicar exige uma nova implantação.',
      ],
    ],
    changelog: [
      'Histórico de mudanças',
      [
        'Publicação local',
        'Artigos e projetos passaram para arquivos tipados. Uma chave compartilhada permite trocar de idioma mesmo quando os endereços são diferentes.',
      ],
      [
        'Leitura e compartilhamento',
        'Adicionei notas de engenharia e um currículo para imprimir ou baixar em texto simples.',
      ],
    ],
    privacy: [
      'Privacidade',
      [
        'Preferências e visitas',
        'Um cookie guarda seu idioma por até um ano. O navegador armazena o tema localmente. Na Vercel em produção, o Vercel Analytics mede visitas.',
      ],
      [
        'Mensagens e inscrições',
        'O Resend entrega nome, email, assunto e mensagem para que eu possa responder. O Upstash guarda o email e o idioma da inscrição por até 24 horas. Após a confirmação, o Resend armazena ambos para o envio.',
      ],
      [
        'Segurança e direitos',
        'O Cloudflare Turnstile verifica envios. Em plataformas compatíveis, o Upstash limita solicitações pelo IP da conexão. Para solicitar acesso, correção, exclusão ou cancelamento da inscrição, envie um email.',
      ],
    ],
  },
  es: {
    resume: [
      'Currículum',
      'Desarrollador full stack en São Paulo, Brasil. Creo interfaces con React y TypeScript y servicios con Django. Antes de incorporarme a Unwrapit, desarrollé software de autopago en E-Deploy y cofundé una consultora de crecimiento.',
      'Imprimir o guardar en PDF',
    ],
    engineering: [
      'Ingeniería',
      [
        'De Markdown a la página',
        'Los artículos se guardan junto al código. El servidor procesa Markdown, sanea el HTML y resalta el código antes de enviar la página. Puedes copiar fragmentos sin números de línea.',
      ],
      [
        '¿Por qué usar Git?',
        'Un artículo y el código que lo muestra pueden revisarse y revertirse juntos. A cambio, publicar requiere un despliegue.',
      ],
    ],
    changelog: [
      'Registro de cambios',
      [
        'Publicación local',
        'Los artículos y proyectos ahora usan archivos tipados. Las traducciones comparten una clave para cambiar de idioma aunque las rutas difieran.',
      ],
      [
        'Lectura y difusión',
        'Añadí notas de ingeniería y un currículum para imprimir o descargar en texto plano.',
      ],
    ],
    privacy: [
      'Privacidad',
      [
        'Preferencias y visitas',
        'Una cookie recuerda tu idioma hasta un año. El navegador guarda el tema localmente. En producción en Vercel, Vercel Analytics mide las visitas.',
      ],
      [
        'Mensajes y suscripciones',
        'Resend entrega nombre, correo, asunto y mensaje para que pueda responder. Upstash guarda el correo y el idioma de la solicitud hasta 24 horas. Tras la confirmación, Resend almacena ambos para los envíos.',
      ],
      [
        'Seguridad y derechos',
        'Cloudflare Turnstile verifica los envíos. En plataformas compatibles, Upstash limita solicitudes por IP de conexión. Escríbeme para solicitar acceso, corrección, eliminación o cancelar la suscripción.',
      ],
    ],
  },
  fr: {
    resume: [
      'CV',
      'Développeur full stack à São Paulo, au Brésil. Je crée des interfaces avec React et TypeScript et des services avec Django. Avant de rejoindre Unwrapit, j’ai développé des logiciels de caisse en libre-service chez E-Deploy et cofondé un cabinet de conseil en croissance.',
      'Imprimer ou enregistrer en PDF',
    ],
    engineering: [
      'Ingénierie',
      [
        'Du Markdown à la page',
        'Les articles accompagnent le code. Le serveur traite le Markdown, assainit le HTML et colore le code avant d’envoyer la page. Vous pouvez copier un extrait sans les numéros de ligne.',
      ],
      [
        'Pourquoi Git ?',
        'Un article et son code de rendu peuvent être relus et restaurés ensemble. En contrepartie, publier exige un déploiement.',
      ],
    ],
    changelog: [
      'Journal des modifications',
      [
        'Publication locale',
        'Les articles et projets utilisent des fichiers typés. Une clé commune permet de changer de langue même lorsque les adresses diffèrent.',
      ],
      [
        'Lecture et partage',
        'J’ai ajouté des notes techniques et un CV à imprimer ou à télécharger en texte brut.',
      ],
    ],
    privacy: [
      'Confidentialité',
      [
        'Préférences et visites',
        'Un cookie mémorise votre langue pendant un an au maximum. Le navigateur conserve le thème localement. En production sur Vercel, Vercel Analytics mesure les visites.',
      ],
      [
        'Messages et abonnements',
        'Resend transmet votre nom, adresse, objet et message pour me permettre de répondre. Upstash conserve l’adresse et la langue pendant 24 heures au maximum. Après confirmation, Resend les enregistre pour les envois.',
      ],
      [
        'Sécurité et droits',
        'Cloudflare Turnstile vérifie les envois. Sur les plateformes compatibles, Upstash limite les requêtes selon l’adresse IP de connexion. Écrivez-moi pour demander un accès, une correction, une suppression ou vous désabonner.',
      ],
    ],
  },
};
export const siteSlugs = Object.keys(sitePages.en);
export function isSitePage(page: string): page is keyof Copy {
  return siteSlugs.includes(page);
}
