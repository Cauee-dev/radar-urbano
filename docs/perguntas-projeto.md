# Perguntas do Projeto — Radar Urbano

## 1. Motivação
Um dia antes de o tema do hackathon ser liberado, eu — que sou do interior do RJ (Vassouras) — viajei para **Volta Redonda**. Quando o tema **Segurança Pública** saiu, eu ainda estava lá e senti o problema na pele: mesmo usando GPS para saber onde ficar, eu não conhecia a dinâmica real dos bairros. Não sabia quais ruas ficavam vazias ou mal iluminadas à noite, nem onde evitar caminhar para não correr risco de furto ou assalto. O **Radar Urbano** nasceu dessa experiência real: reduzir a vulnerabilidade de quem vem do interior ou visita uma cidade maior pela primeira vez.

## 2. Impacto Social
A solução atua na **prevenção** e na **acessibilidade à informação**. Em vez de focar apenas na reação após um incidente, o Radar Urbano ajuda estudantes, trabalhadores e visitantes a tomarem decisões mais conscientes antes de sair de casa, destacando também pontos de apoio e telefones oficiais de emergência (**190, 192, 193 e 180**). Por ser uma aplicação web estática e leve, funciona bem em celulares simples e conexões limitadas, sem exigir instalação de aplicativo.

## 3. Como Funciona
O MVP foi construído com **HTML5, CSS3 e JavaScript puro**, utilizando **Leaflet.js** e mapas gratuitos do **OpenStreetMap**, publicado diretamente na hospedagem **HostGator** (`https://cauesilva1797296248931.0860087.meusitehostgator.com.br/`).

**Funcionalidades entregues no MVP:**
- **Transparência obrigatória:** banner visível informando que todos os pontos de risco são **dados fictícios**.
- **Filtros por categoria:** *Todos*, *Pontos de Atenção* ou *Pontos Seguros/Apoio*.
- **Modo Dia / Noite:** altera o visual do mapa e destaca alertas críticos noturnos (iluminação precária e áreas isoladas).
- **Guia "Chegando agora?":** modal com dicas práticas para visitantes e números de emergência em um clique.

**Reflexão técnica — como evoluir para o mundo real e quais riscos existem:**
Ao longo do projeto, levantei os principais desafios que precisariam ser resolvidos antes de lançar o Radar Urbano em produção:
1. **De onde viriam os dados reais?** Em vez do `dados.js` estático, o fluxo passaria por um funil: *coleta → validação → agregação em zonas → exibição*, combinando dados públicos agregados (ISP-RJ/SSP, prefeituras e iluminação pública) com relatos comunitários moderados.
2. **Vulnerabilidades e desinformação:** em um sistema colaborativo aberto, pessoas mal-intencionadas poderiam marcar ruas seguras como perigosas (*spoofing*) ou o contrário. A mitigação exigiria confirmação múltipla, reputação de usuário e moderação.
3. **Viés de subnotificação e efeito manada:** bairros com menos usuários pareceriam artificialmente "mais seguros". O sistema precisaria sinalizar cobertura de dados e evitar concentrar todo o fluxo em uma única via.
4. **Privacidade e segurança da aplicação:** hoje, por ser estático (sem login, banco de dados ou formulários), o MVP tem superfície de ataque mínima (sem risco de SQL Injection ou vazamento de dados pessoais). Em produção, seria obrigatório nunca expor nomes, CPFs ou endereços exatos — apenas raios aproximados — além de aplicar cache local para garantir acesso aos números de emergência mesmo se o mapa cair.

## 4. Pitch (Descritivo Completo com Prints)
> **O problema real:** Você sai de uma cidade pequena do interior e vai para uma cidade maior, como Volta Redonda. Você tem o endereço, tem o GPS, mas não tem o conhecimento local: qual rua é escura demais depois das 20h? Qual ponto de ônibus é seguro? Foi exatamente essa dúvida real, estando em Volta Redonda quando o tema foi liberado, que deu origem ao **Radar Urbano**.

A proposta é simples e direta: oferecer um mapa web leve onde quem está chegando consegue, em poucos segundos, entender o contexto da região antes de dar o primeiro passo na rua.

### Demonstração Visual (Prints da Aplicação)
- **Modo Dia e Visão Geral:** apresenta o mapa interativo de Volta Redonda com o banner de dados fictícios no topo, filtros laterais e pontos de apoio/atenção.
  ![Modo Dia](prints/01-modo-dia.png)

- **Modo Noite:** transforma o mapa para tema escuro e coloca em destaque alertas noturnos (áreas isoladas e baixa iluminação).
  ![Modo Noite](prints/02-modo-noite.png)

- **Detalhe do Marcador:** ao clicar em qualquer ponto, o usuário vê o contexto do alerta ou do ponto seguro e uma recomendação prática.
  ![Marcador Aberto](prints/03-marcador-aberto.png)

- **Guia "Chegando agora?":** reúne orientações rápidas para visitantes e os telefones úteis de emergência (**190, 192, 193 e 180**) sempre à mão.
  ![Guia Chegando Agora](prints/04-chegando-agora.png)

## 5. Bibliografia e Referências
- Leaflet — JavaScript library for mobile-friendly interactive maps: https://leafletjs.com/
- OpenStreetMap — Collaborative free map data: https://www.openstreetmap.org/
- MDN Web Docs — HTML, CSS e JavaScript: https://developer.mozilla.org/
- Repositório oficial do Hackathon de Natal Papo de Dev RJ: https://github.com/thaissacarvalho/hackaton-natal-papo-de-dev