export const PROFILE = {
  name: "Ednardo Sousa Cantanhede Filho",
  role: "desenvolvedor front-end no programa trilhas",
  github: "https://github.com/peetosanslz-blip",
  linkedin: "https://www.linkedin.com/in/ednardo-filho-721a43413",
  avatar: "/images/foto-ednardo.jpg",
  avatarAlt: "Foto de Ednardo Sousa Cantanhede Filho",
};

export const ABOUT_TEXT =
  "Sou um desenvolvedor front-end apaixonado por criar experiências digitais envolventes e acessíveis. Com uma sólida formação em design e programação, dedico-me a transformar ideias em interfaces intuitivas e funcionais que encantam os usuários.";

export const ABOUT_TRILHAS =
  "Durante o Programa Trilhas, aprofundei minha base em HTML semântico, CSS responsivo e JavaScript, aprendi a validar formulários, organizar meu código com Git e GitHub e a trabalhar em dupla em projetos reais. Este portfólio reúne esses aprendizados e segue crescendo a cada novo projeto.";

export const SKILLS = [
  { group: "linguagens", items: ["HTML5", "CSS3", "JavaScript"] },
  { group: "front-end", items: ["React", "Tailwind CSS", "Responsividade", "Acessibilidade"] },
  { group: "ferramentas", items: ["Git", "GitHub", "Figma", "VS Code"] },
  { group: "práticas", items: ["Validação de formulários", "Lógica de programação", "Trabalho em dupla"] },
];

export const PROJECTS = [
  {
    id: "formulario-responsivo",
    index: "01",
    title: "Formulário Responsivo",
    cat: "desafio 2 — trilhas",
    desc: "Formulário de inscrição do Programa Trilhas desenvolvido em dupla, com layout responsivo e validação de nome, data de nascimento, CPF, e-mail e telefone em JavaScript.",
    tags: ["HTML", "CSS", "JavaScript", "Git"],
    img: "/images/capa-formulario.jpg",
    link: "https://github.com/peetosanslz-blip/formulario-responsivo",
    featured: true,
  },
  {
    id: "portfolio-trilhas",
    index: "02",
    title: "Portfólio Trilhas",
    cat: "desafio 1 — trilhas",
    desc: "Este portfólio: páginas de início, sobre e projetos, construído a partir do design no Figma e atualizado com o que aprendi ao longo do programa.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    img: "/images/capa-portfolio.jpg",
    link: "https://github.com/peetosanslz-blip/portfolio-trilhas",
  },
  {
    id: "portfolio-de-edicacao",
    index: "03",
    title: "Portfólio de Edição",
    cat: "projeto pessoal",
    desc: "Portfólio de edição de vídeo, MMV e motion design — corte no beat, tipografia cinética e impacto visual.",
    tags: ["HTML", "CSS", "Netlify"],
    img: "/images/capa-edzin.png",
    link: "https://edzinxyz.netlify.app/",
  },
];
