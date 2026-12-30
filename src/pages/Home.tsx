import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, HeartHandshake, LifeBuoy, Mail, MapPin, PiggyBank, Store, Bike } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/Reveal";
import { Phone, Marquee } from "@/components/Media";
import { AccountLink, Faq, InstagramIcon, PlanCompare, SectionHead, WhatsAppIcon } from "@/components/Parts";
import { APPS, FISCAL, SITE, SYSTEMS, mailto, systemByKey, whatsappUrl } from "@/site";

const PRODUCT_COPY: Record<string, { ticks: string[]; shots: [string, string] }> = {
  "mostra-ai": {
    ticks: ["Cardápio e catálogo no QR Code, sem o cliente baixar nada", "Mesas, chamada de garçom e comanda digital", "Agenda de serviços e mapa de lojas"],
    shots: ["/img/mostra-ai/m-inicio.webp", "/img/mostra-ai/m-mesas.webp"],
  },
  dita: {
    ticks: ["Responde no WhatsApp com o seu catálogo e os seus preços", "Monta o pedido e acompanha parcelas e cobranças", "Chama você quando a conversa precisa de uma pessoa"],
    shots: ["/img/dita/m-bot.webp", "/img/dita/m-pedidos.webp"],
  },
  profyla: {
    ticks: ["Importa o currículo em PDF e monta o perfil", "Kanban, entrevistas e testes DISC e Eneagrama", "Site para recrutadores e app para candidatos"],
    shots: ["/img/profyla/m-vagas.webp", "/img/profyla/m-disc.webp"],
  },
  rasttro: {
    ticks: ["Membros, cargos, prospects e mensalidades", "Reuniões, eventos e comboios com check-in por QR", "Carteirinha digital no celular de cada integrante"],
    shots: ["/img/rasttro/m-carteirinha.webp", "/img/rasttro/m-comboio.webp"],
  },
};

/** Ícones ao redor do desenho "Tudo conectado" (cantos de um quadro 460 x 340). */
const LINKED = [
  { src: "/img/icons/mostra-ai.webp", x: 18, y: 8 },
  { src: "/img/icons/dita.webp", x: 366, y: 8 },
  { src: "/img/icons/profyla.webp", x: 18, y: 256 },
  { src: "/img/icons/rasttro.webp", x: 366, y: 256 },
] as const;

const STRIP = [
  { to: "/mostra-ai", theme: "mostra", verb: "Mostre", src: "/img/mostra-ai/m-qr.webp", alt: "MostraAi: QR Code da loja e link para compartilhar", label: "QR Code da loja" },
  { to: "/dita", theme: "dita", verb: "Atenda", src: "/img/dita/m-conversas.webp", alt: "Dita: conversas esperando resposta", label: "Conversas no WhatsApp" },
  { to: "/profyla", theme: "profyla", verb: "Contrate", src: "/img/profyla/m-candidaturas.webp", alt: "Profyla: candidaturas e o que falta fazer", label: "Candidaturas" },
  { to: "/rasttro", theme: "rasttro", verb: "Organize", src: "/img/rasttro/m-inicio.webp", alt: "Rasttro: início com comunicado, evento e mensalidade", label: "Início do clube" },
  { to: "/mostra-ai", theme: "mostra", verb: "Mostre", src: "/img/mostra-ai/m-mesas.webp", alt: "MostraAi: mesas e chamados de garçom", label: "Mesas e chamados" },
  { to: "/dita", theme: "dita", verb: "Atenda", src: "/img/dita/m-parcelas.webp", alt: "Dita: parcelas de um pedido", label: "Parcelas e cobrança" },
  { to: "/profyla", theme: "profyla", verb: "Contrate", src: "/img/profyla/m-testes.webp", alt: "Profyla: testes DISC e Eneagrama", label: "Testes de perfil" },
  { to: "/rasttro", theme: "rasttro", verb: "Organize", src: "/img/rasttro/m-carteirinha.webp", alt: "Rasttro: carteirinha digital com QR Code", label: "Carteirinha digital" },
  { to: "/mostra-ai", theme: "mostra", verb: "Mostre", src: "/img/mostra-ai/m-agenda.webp", alt: "MostraAi: agenda de serviços", label: "Agenda de serviços" },
  { to: "/dita", theme: "dita", verb: "Atenda", src: "/img/dita/m-importar.webp", alt: "Dita: importar a lista de produtos", label: "Importar produtos" },
  { to: "/profyla", theme: "profyla", verb: "Contrate", src: "/img/profyla/m-revisao.webp", alt: "Profyla: revisão do currículo importado", label: "Importar currículo" },
  { to: "/rasttro", theme: "rasttro", verb: "Organize", src: "/img/rasttro/m-comboio.webp", alt: "Rasttro: comboio com ponto de encontro e paradas", label: "Comboio" },
];

const PAINS = [
  { q: "Estou perdendo pedidos no WhatsApp", a: "O Dita responde na hora, monta o pedido e chama você quando precisa.", theme: "dita" },
  { q: "A cobrança vive no caderninho", a: "Parcelas com vencimento, lembrete antes de vencer e cobrança do que atrasou.", theme: "dita" },
  { q: "Meu cardápio e meus preços estão sempre desatualizados", a: "Cardápio ou catálogo no QR Code, que você atualiza pelo celular.", theme: "mostra" },
  { q: "Queria organizar mesas, agenda e atendimento", a: "Mesas com chamada de garçom, comanda digital e agenda de serviços.", theme: "mostra" },
  { q: "Sei que preciso me organizar, mas não sei por onde começar", a: "A gente começa pela conversa: entende a sua rotina e encontra o caminho junto com você.", theme: "profyla" },
  { q: "Já tentei um sistema e travei no meio do caminho", a: "Você não enfrenta a tecnologia sozinho: implantamos, ensinamos e seguimos do seu lado depois.", theme: "rasttro" },
];

const CITIES = ["Goiânia", "Aparecida de Goiânia", "Senador Canedo", "Trindade"];

const FAQ = [
  { q: "Preciso pagar para começar?", a: "Não. Você cria a sua conta grátis, cadastra o seu negócio e já usa o Dita, o MostraAi, o Profyla e o Rasttro, cada um com os seus limites. Só paga se quiser alguém do seu lado, com o Suporte Essencial ou o Suporte Assistido." },
  { q: "Qual a diferença entre o Suporte Essencial e o Suporte Assistido?", a: "Os dois liberam as mesmas funções em todos os apps e aumentam os limites. O que muda é o atendimento: no Essencial, você tira dúvidas pelo WhatsApp em horário comercial, por ordem de chegada. No Assistido, o atendimento humano é prioritário e a gente ajusta configurações, ajuda em vendas, pedidos e estoque e acompanha o seu dia a dia de perto. O Essencial custa a partir de R$ 29,90/mês e o Assistido, a partir de R$ 59,90/mês." },
  { q: "Uma conta serve para todos os apps?", a: "Serve. Você entra no Dita, no MostraAi, no Profyla e no Rasttro com o mesmo e-mail e a mesma senha, e o que você cadastra uma vez (a sua empresa, a sua equipe, os seus produtos) aparece nos apps que usar." },
  { q: "Uso a minha própria IA no Dita?", a: "No gratuito, sim: o atendente do Dita usa uma IA que você mesmo conecta. Nos planos de suporte, ele passa a usar a IA da M.A. Axis, que resolve mais conversas sozinha." },
  { q: "Preciso entender de tecnologia para contratar?", a: "Não. Você me conta o que quer melhorar no negócio, e eu cuido da parte técnica: escolha da solução, configuração, cadastro e treinamento." },
  { q: "Quanto custa?", a: "Começar é grátis, com limites. O Suporte Essencial custa a partir de R$ 29,90/mês e o Suporte Assistido, a partir de R$ 59,90/mês. Personalizações e soluções sob medida recebem um orçamento antes, sem compromisso." },
  { q: "Vocês emitem nota fiscal pelos apps?", a: "Está chegando. O Maaxis Fiscal vai emitir NFC-e, NF-e e NFS-e direto do Dita e do MostraAi. Se isso é importante para você, fale com a gente: estamos escolhendo os primeiros negócios para começar." },
  { q: "O que está incluído no acompanhamento?", a: "Na contratação combinamos o que entra: configuração inicial, cadastro dos produtos, treinamento e suporte pelo WhatsApp. Ajustes maiores e desenvolvimento sob medida são orçados à parte, sem surpresa." },
  { q: "Vocês atendem a minha cidade?", a: "Atendo presencialmente em Goiânia, Aparecida de Goiânia, Senador Canedo e Trindade. Nas demais cidades o atendimento é remoto, por WhatsApp ou videochamada. Os sistemas funcionam pela internet, no celular e no computador." },
  { q: "Meu comércio é pequeno. Vale a pena?", a: "Vale. As soluções foram feitas para o pequeno negócio: começam simples, com o que você mais precisa, e crescem junto com você." },
  { q: "Preciso trocar meu número de WhatsApp?", a: "Não. O Dita conecta como o WhatsApp Web e o seu celular continua funcionando normalmente." },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export function Home() {
  return (
    <main id="conteudo">
      <Seo route="/" />

      {/* ---------- herói ---------- */}
      <section className="hero" id="inicio">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">Goiânia, Aparecida, Senador Canedo e Trindade</span>
            <h1 className="hero-title" style={{ marginTop: 22 }}>
              Você cuida do seu negócio. <span className="grad-text">A gente cuida da tecnologia.</span>
            </h1>
            <p className="hero-words hero-words--tagline" aria-hidden="true">
              <span className="w1">Mostre.</span> <span className="w2">Atenda.</span> <span className="w3">Contrate.</span> <span className="w4">Organize.</span>
            </p>
            <p className="hero__sub">
              A M.A. Axis não começa pelo software: começa pela conversa. Entendemos a sua rotina, escolhemos com você as ferramentas certas para organizar pedidos, clientes, vendas e atendimento, implantamos e seguimos do seu lado. Comece grátis e, quando quiser alguém por perto, conte com o nosso suporte.
            </p>
            <div className="btn-row">
              <AccountLink intent="criar_conta" className="btn btn--primary">Criar conta grátis <ArrowRight size={18} /></AccountLink>
              <a className="btn btn--ghost" href={whatsappUrl("Olá! Quero organizar o meu negócio com a Maaxis. Podemos conversar?")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Conversar pelo WhatsApp</a>
            </div>
            <div className="chips hero__meta">
              <a className="chip chip--accent" href="#gratis">Grátis para começar</a>
              <a className="chip chip--accent" href="#conectado">Tudo conectado</a>
              <a className="chip chip--accent" href="#como-ajudamos">Implantação e suporte de perto</a>
            </div>
          </div>
          <div className="fan" aria-label="Telas dos quatro sistemas">
            <Phone src="/img/mostra-ai/m-inicio.webp" alt="MostraAi: início da loja com QR Code" priority />
            <Phone src="/img/dita/m-bot.webp" alt="Dita: o assistente respondendo um cliente no WhatsApp" priority />
            <Phone src="/img/profyla/m-vagas.webp" alt="Profyla: vagas abertas" priority />
            <Phone src="/img/rasttro/m-carteirinha.webp" alt="Rasttro: carteirinha digital com QR Code" priority />
          </div>
        </div>
      </section>

      {/* ---------- o problema, nas palavras do comerciante ---------- */}
      <section className="section section--alt" id="problemas">
        <div className="container">
          <SectionHead eyebrow="Isso soa familiar?" title="Você não precisa saber qual sistema contratar. Só o que quer melhorar." center>
            Você entende do seu negócio. A Maaxis traduz o problema do dia a dia em uma solução que funciona na sua rotina.
          </SectionHead>
          <div className="pains">
            {PAINS.map((p, i) => (
              <Reveal key={p.q} className="pain" delay={(i % 3) * 70} data-theme={p.theme}>
                <p className="pain__q">“{p.q}”</p>
                <p className="pain__a">{p.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- sistemas ---------- */}
      <section className="section" id="sistemas">
        <div className="container">
          <SectionHead eyebrow="As ferramentas" title={<>Ferramentas próprias, <span className="grad-text">a serviço do seu negócio</span></>}>
            Os sistemas são o meio, não o fim: escolhemos com você o que faz sentido, adaptamos e implantamos. Cada um tem página própria, com o que faz, as telas reais e como começar.
          </SectionHead>
          <div className="grid-2">
            {SYSTEMS.map((s, i) => {
              const c = PRODUCT_COPY[s.key]!;
              return (
                <Reveal key={s.key} delay={(i % 2) * 90}>
                  <Link to={s.route} className="pcard" data-theme={s.theme} aria-label={`Conhecer o ${s.name}`}>
                    <div className="pcard__top">
                      <img src={s.icon} alt="" width={56} height={56} loading="lazy" />
                      <div>
                        <div className="pcard__verb">{s.verb}</div>
                        <h3>{s.name}</h3>
                      </div>
                    </div>
                    <div className="pcard__body">
                      <p>{s.oneLiner}</p>
                      <ul className="ticks">{c.ticks.map((t) => (<li key={t}>{t}</li>))}</ul>
                    </div>
                    <span className="pcard__cta">Conhecer o {s.name} <ArrowRight size={18} /></span>
                    <div className="pcard__shots" aria-hidden="true">
                      {c.shots.map((src) => (
                        <figure className="phone" key={src}><div className="phone__body"><img src={src} alt="" width={640} height={1422} loading="lazy" /></div></figure>
                      ))}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="soon" data-theme="mostra">
            <img src={FISCAL.icon} alt="" width={64} height={64} loading="lazy" />
            <div>
              <span className="chip chip--accent">Em breve</span>
              <h3>{FISCAL.name}</h3>
              <p>{FISCAL.oneLiner}</p>
            </div>
            <a className="btn btn--ghost btn--sm" href={whatsappUrl("Olá! Quero saber quando o Maaxis Fiscal (nota fiscal pelos apps) chegar.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Quero ser avisado</a>
          </Reveal>
        </div>
      </section>

      {/* ---------- grátis para começar, suporte para crescer ---------- */}
      <section className="section section--alt" id="gratis">
        <div className="container">
          <SectionHead eyebrow="Como começar" title={<>Grátis para começar, <span className="grad-text">suporte para crescer</span></>} center>
            Crie a sua conta e use os apps de graça, com limites. Quando o negócio pedir mais, escolha o nível de acompanhamento: os dois liberam tudo nos apps, e a diferença é o quanto a gente fica perto de você.
          </SectionHead>
          <PlanCompare />
        </div>
      </section>

      {/* ---------- tudo conectado ---------- */}
      <section className="section" id="conectado">
        <div className="container">
          <div className="linked">
            <div>
              <SectionHead eyebrow="Tudo conectado" title={<>Cadastre uma vez, <span className="grad-text">aparece em tudo</span></>}>
                Uma conta só entra em todos os apps. O que você cadastra em um já está nos outros, sem digitar de novo.
              </SectionHead>
              <div className="linked__list">
                <Reveal className="linked__ex"><h3>O produto aparece no atendente</h3><p>Cadastrou um prato ou um produto no cardápio do MostraAi? O atendente do Dita no WhatsApp já sabe o nome e o preço.</p></Reveal>
                <Reveal className="linked__ex" delay={80}><h3>A empresa já está nos outros apps</h3><p>Os dados do seu negócio (nome, logo e WhatsApp) são cadastrados uma vez. Ao ligar outro app, ela já está lá.</p></Reveal>
                <Reveal className="linked__ex" delay={160}><h3>Uma senha, uma equipe</h3><p>Convide uma pessoa uma vez, escolha o que ela pode fazer, e ela entra em todos os apps com a mesma conta.</p></Reveal>
              </div>
            </div>
            <Reveal className="linked__art" delay={100}>
              <svg viewBox="0 0 460 340" role="img" aria-label="Os apps Dita, MostraAi, Profyla e Rasttro ligados a uma conta Maaxis só, o Maaxis Core">
                <defs>
                  {LINKED.map((a, i) => (<clipPath key={a.src} id={`lk-${i}`}><rect x={a.x} y={a.y} width="76" height="76" rx="18" /></clipPath>))}
                </defs>
                {LINKED.map((a) => (<line key={a.src} className="linked__line" x1="230" y1="160" x2={a.x + 38} y2={a.y + 38} />))}
                {LINKED.map((a, i) => (<image key={a.src} href={a.src} x={a.x} y={a.y} width="76" height="76" clipPath={`url(#lk-${i})`} />))}
                <defs><clipPath id="lk-core"><rect x="186" y="116" width="88" height="88" rx="22" /></clipPath></defs>
                <rect x="182" y="112" width="96" height="96" rx="26" fill="var(--surface)" stroke="currentColor" strokeWidth="2" />
                <image href={SITE.account.icon} x="186" y="116" width="88" height="88" clipPath="url(#lk-core)" />
                <text x="230" y="250" textAnchor="middle" fill="var(--muted)" fontSize="16" fontWeight="600">Sua conta Maaxis</text>
              </svg>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- para quem é ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Para quem é" title="Qual sistema é o seu?" center>
            Comece pelo que você faz. Se precisar de mais de um, eles funcionam separados e juntos.
          </SectionHead>
          <div className="who">
            <Reveal className="who__item" data-theme="mostra">
              <span className="icon-bubble"><Store size={24} /></span>
              <h3>Tenho um comércio ou presto serviços</h3>
              <p>Mostre o cardápio ou o catálogo no QR Code, organize mesas e agenda e venda direto pelo WhatsApp. O Dita atende os clientes por você.</p>
              <div className="who__links">
                <Link to="/mostra-ai"><img src={systemByKey("mostra-ai").icon} alt="" width={26} height={26} /> MostraAi</Link>
                <Link to="/dita"><img src={systemByKey("dita").icon} alt="" width={26} height={26} /> Dita</Link>
              </div>
            </Reveal>
            <Reveal className="who__item" data-theme="profyla" delay={90}>
              <span className="icon-bubble"><BriefcaseBusiness size={24} /></span>
              <h3>Contrato ou procuro emprego</h3>
              <p>Empresas e recrutadores conduzem o processo seletivo em um só lugar. Candidatos montam o perfil em minutos e acompanham cada etapa pelo celular.</p>
              <div className="who__links">
                <Link to="/profyla"><img src={systemByKey("profyla").icon} alt="" width={26} height={26} /> Profyla</Link>
              </div>
            </Reveal>
            <Reveal className="who__item" data-theme="rasttro" delay={180}>
              <span className="icon-bubble"><Bike size={24} /></span>
              <h3>Tenho um motoclube</h3>
              <p>Membros, mensalidades, reuniões, eventos e comboios organizados, com a carteirinha digital no celular de cada integrante.</p>
              <div className="who__links">
                <Link to="/rasttro"><img src={systemByKey("rasttro").icon} alt="" width={26} height={26} /> Rasttro</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- como ajudamos: diagnóstico, escolha, implantação, acompanhamento ---------- */}
      <section className="section" id="como-ajudamos">
        <div className="container">
          <SectionHead eyebrow="Como trabalhamos" title={<>Não é só um sistema. <span className="grad-text">É alguém do seu lado.</span></>}>
            Sistema que ninguém consegue usar não resolve nada. O nosso trabalho é fazer a tecnologia funcionar na sua rotina: da primeira conversa ao acompanhamento do dia a dia.
          </SectionHead>
          <div className="steps">
            <Reveal className="step"><h3>Entendo o seu negócio</h3><p>Vou até o seu comércio ou conversamos pelo WhatsApp. Você conta a rotina, e eu vejo onde o tempo e o dinheiro escapam.</p></Reveal>
            <Reveal className="step" delay={80}><h3>Indico a solução certa</h3><p>Sem termos técnicos: mostro o que resolve o seu problema, com um orçamento do tamanho do negócio.</p></Reveal>
            <Reveal className="step" delay={160}><h3>Implanto e ensino</h3><p>Configuro, cadastro os seus produtos, conecto o WhatsApp e treino você e a sua equipe.</p></Reveal>
            <Reveal className="step" delay={240}><h3>Acompanho de perto</h3><p>Depois de começar, sigo do seu lado para dúvidas e ajustes, com suporte direto comigo.</p></Reveal>
          </div>
        </div>
      </section>

      {/* ---------- sob medida, preço de comércio ---------- */}
      <section className="section" id="sob-medida" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHead eyebrow="Sob medida" title={<>Do jeito do seu negócio, com um preço que <span className="grad-text">cabe no seu bolso</span></>}>
            Comércio pequeno não precisa de sistema caro nem complicado. Eu parto das soluções prontas e ajusto à sua rotina, ou crio algo só seu, sempre com um orçamento do tamanho do seu negócio.
          </SectionHead>
          <div className="grid-3">
            <Reveal className="card feat">
              <span className="icon-bubble"><PiggyBank size={24} /></span>
              <h3>Personalizado sem pesar no bolso</h3>
              <p>Ajustes nos sistemas, integrações com o que você já usa ou uma solução nova. O orçamento é combinado com você e sem compromisso.</p>
            </Reveal>
            <Reveal className="card feat" delay={90}>
              <span className="icon-bubble"><HeartHandshake size={24} /></span>
              <h3>Acompanhamento de perto</h3>
              <p>Eu mesmo configuro, cadastro seus produtos e ensino você e a sua equipe. Sem central de atendimento: você fala direto comigo pelo WhatsApp.</p>
            </Reveal>
            <Reveal className="card feat" delay={180}>
              <span className="icon-bubble"><LifeBuoy size={24} /></span>
              <h3>Suporte que continua</h3>
              <p>Depois que você começa, eu sigo do seu lado para dúvidas, ajustes e novas ideias. O sistema cresce junto com o seu negócio.</p>
            </Reveal>
          </div>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <a className="btn btn--primary" href={whatsappUrl("Olá! Quero uma solução do jeito do meu negócio. Pode me passar um orçamento?")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Pedir um orçamento sem compromisso</a>
            <Link className="btn btn--ghost" to="/contato">Ver como contratar <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* ---------- região atendida ---------- */}
      <section className="section section--alt" id="regiao">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div className="frow__text">
              <span className="eyebrow">Atendimento perto de você</span>
              <h2 style={{ fontSize: "clamp(30px,4vw,48px)" }}>Goiânia e região, com visita ao seu comércio</h2>
              <p style={{ color: "var(--muted)", fontSize: 18 }}>
                Grandes empresas de software atendem de longe. A Maaxis vai até você: observa como o seu negócio funciona, implanta a solução no lugar certo e continua por perto, pelo WhatsApp. Fora dessas cidades, o atendimento é remoto, por WhatsApp ou videochamada.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={whatsappUrl("Olá! Quero agendar uma visita da Maaxis no meu comércio.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Agendar uma visita</a>
              </div>
            </div>
            <ul className="cities" aria-label="Cidades atendidas">
              {CITIES.map((c, i) => (
                <Reveal as="li" key={c} className="city" delay={i * 70}><MapPin size={22} /> {c}</Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- veja por dentro ---------- */}
      <section className="section" aria-labelledby="por-dentro">
        <div className="container">
          <SectionHead eyebrow="Veja por dentro" title={<span id="por-dentro">Telas reais, de verdade</span>}>
            Estas são as telas dos apps, com dados de demonstração. Toque em uma para ver o sistema inteiro.
          </SectionHead>
        </div>
        <Marquee label="Telas dos apps">
          {STRIP.map((s, i) => (
            <Link key={i} to={s.to} data-theme={s.theme} className="phone mshot" aria-label={`${s.verb}: ${s.label}`}>
              <div className="phone__body"><img src={s.src} alt={s.alt} width={640} height={1422} loading="lazy" decoding="async" /></div>
              <small><b>{s.verb}</b>{s.label}</small>
            </Link>
          ))}
        </Marquee>
      </section>

      {/* ---------- números ---------- */}
      <section className="section section--tight">
        <div className="container">
          <div className="facts">
            <Reveal className="fact"><b>4</b><span>sistemas completos, cada um com painel na web e app</span></Reveal>
            <Reveal className="fact" delay={80}><b>{APPS.length}</b><span>apps Android no Google Play</span></Reveal>
            <Reveal className="fact" delay={160}><b>PT-BR</b><span>do cadastro ao suporte, tudo em português</span></Reveal>
            <Reveal className="fact" delay={240}><b>LGPD</b><span>política de privacidade pública em cada sistema</span></Reveal>
          </div>
        </div>
      </section>

      {/* ---------- apps ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Apps" title="Todos no Google Play">Escolha o app do seu papel e instale. A sua conta Maaxis vale nos apps e nos painéis na web.</SectionHead>
          <div className="app-list">
            {APPS.map((a) => (
              <a key={a.id} className="app-row" data-theme={systemByKey(a.system).theme} href={a.play} target="_blank" rel="noopener noreferrer">
                <img src={a.icon} alt="" width={62} height={62} loading="lazy" />
                <div>
                  <strong>{a.name}</strong>
                  <span>{a.audience}</span>
                </div>
                <ArrowUpRight size={20} style={{ marginLeft: "auto", color: "var(--accent)", flex: "none" }} />
              </a>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link className="btn btn--ghost" to="/apps">Ver todos os apps <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* ---------- impressão 3D ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="three-d">
            <div className="three-d__text">
              <span className="eyebrow" style={{ color: "#ffc417" }}>Impressão 3D</span>
              <h2>Criamos o seu Funko Pop</h2>
              <p>Além do software, a M.A. Axis faz objetos personalizados em impressão 3D. O primeiro produto é o Funko Pop sob encomenda: transforme quem você ama em um colecionável exclusivo.</p>
              <a className="btn btn--ghost" href={SITE.forja.url} target="_blank" rel="noopener noreferrer"><InstagramIcon /> Pedir pelo {SITE.forja.handle}</a>
            </div>
            <div className="three-d__img">
              <img src="/img/3d/funko-pop.webp" alt="Bonecos Funko Pop personalizados feitos em impressão 3D" width={1080} height={600} loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- perguntas frequentes ---------- */}
      <section className="section section--alt" id="perguntas">
        <div className="container">
          <SectionHead eyebrow="Perguntas frequentes" title="O que o comerciante costuma perguntar" center />
          <Faq items={FAQ.map((f) => ({ q: f.q, a: f.a }))} />
          <script type="application/ld+json">{JSON.stringify(FAQ_LD)}</script>
        </div>
      </section>

      {/* ---------- contato ---------- */}
      <section className="section" id="comece" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta-band">
            <div>
              <h2>Vamos começar o seu negócio por aqui?</h2>
              <p>Crie a conta grátis e comece sozinho, ou conte como funciona o seu negócio e a gente mostra o caminho. Dúvidas, suporte e demonstração: é só chamar.</p>
            </div>
            <div className="cta-band__actions">
              <AccountLink intent="criar_conta" className="btn btn--primary">Criar conta grátis <ArrowRight size={18} /></AccountLink>
              <a className="btn btn--ghost" href={whatsappUrl("Olá! Quero falar com o atendimento da M.A. Axis.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp {SITE.whatsapp.label}</a>
              <a className="btn btn--ghost" href={mailto("Quero conhecer os sistemas da M.A. Axis")}><Mail size={18} /> {SITE.email}</a>
              <a className="btn btn--ghost" href={SITE.instagram.url} target="_blank" rel="noopener noreferrer"><InstagramIcon /> {SITE.instagram.handle}</a>
              <Link className="btn btn--ghost" to="/apps">Ver os apps no Google Play</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
