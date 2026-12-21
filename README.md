# 🚨 Radar Urbano — Segurança Pública para Quem Está Chegando

> **Hackathon de Natal Papo de Dev RJ** | Tema: **Segurança Pública**  
> ⚠️ **Aviso:** Protótipo de demonstração. Todos os pontos de risco exibidos no mapa são **DADOS FICTÍCIOS** para fins educacionais e de hackathon. Nenhum dado pessoal ou ocorrência real é utilizado.

🔗 **Aplicação publicada:** [https://cauesilva1797296248931.0860087.meusitehostgator.com.br/](https://cauesilva1797296248931.0860087.meusitehostgator.com.br/)

---

## 🎯 O Problema
Pessoas vindas de cidades do interior ou visitantes que chegam a uma cidade maior (como **Volta Redonda - RJ**, usada como cenário de demonstração) muitas vezes não conhecem a dinâmica urbana local: quais ruas têm iluminação precária, quais áreas ficam isoladas à noite ou onde existem pontos seguros e de apoio próximos.

## 💡 A Solução
O **Radar Urbano** é uma aplicação web leve, responsiva e intuitiva que apresenta um mapa interativo focado na prevenção e orientação rápida de pedestres e visitantes, permitindo:
- Visualizar **pontos de atenção** (iluminação precária, áreas isoladas, risco de alagamento, etc.) e **pontos seguros/apoio** (delegacias, hospitais, áreas comerciais movimentadas).
- Alternar entre os modos **Dia** e **Noite**, destacando visualmente os alertas noturnos.
- Consultar o guia rápido **"Chegando agora?"** com dicas práticas de segurança e telefones úteis de emergência (**190, 192, 193 e 180**).

## 🛠️ Tecnologias Utilizadas
- **HTML5, CSS3 e JavaScript (Vanilla JS)**
- **Leaflet.js** + **OpenStreetMap** (mapa interativo gratuito, sem dependência de chave de API)
- **HostGator** (hospedagem estática)

## 🚀 Como Executar Localmente
1. Clone este repositório: `git clone [https://github.com/Cauee-dev/radar-urbano.git](https://github.com/Cauee-dev/radar-urbano.git)`
2. Abra a pasta no VS Code e execute o arquivo `index.html` no navegador (ou utilize a extensão *Live Server*).

## 🔒 Próximos Passos e Arquitetura Real
Numa evolução em produção, o fluxo de dados deixaria de ser estático (`dados.js`) e passaria por um funil de **coleta → validação → agregação em zonas → exibição**, integrando dados públicos agregados (ISP-RJ/SSP, iluminação pública) e relatos comunitários moderados contra desinformação, viés de subnotificação e exposição de dados pessoais.

---
Desenvolvido por **Cauê Silva** · [GitHub](https://github.com/Cauee-dev)