# Vivaz+ Care Preview

Protótipo web navegável para apresentação acadêmica do Tech Challenge fase 4. A proposta é demonstrar a Vivaz+ como uma solução de moradia assistida modular para pessoas 60+, combinando senior living, cuidado humanizado, tecnologia invisível, IA preditiva e dashboard familiar.

## Como abrir

1. Abra o arquivo `index.html` no navegador.
2. Navegue pela landing page ou use o botão **Simular agora**.

O projeto usa React e Tailwind CSS via CDN, então não precisa instalar dependências ou rodar backend. É necessário estar conectado à internet para carregar essas bibliotecas.

## Como publicar na Vercel

Este projeto é um site estático. Para publicar:

1. Acesse https://vercel.com.
2. Crie uma conta ou entre com sua conta do GitHub, Google ou e-mail.
3. Na tela inicial da Vercel, clique em **Add New...**.
4. Escolha **Project**.
5. Se você tiver o projeto no GitHub, importe o repositório.
6. Se não tiver GitHub, use a opção de upload/manual pela Vercel CLI ou coloque primeiro os arquivos em um repositório.
7. Na configuração do projeto, deixe:
   - **Framework Preset**: Other
   - **Build Command**: vazio
   - **Output Directory**: vazio ou `.`
8. Clique em **Deploy**.
9. Ao final, a Vercel vai gerar um link parecido com:

```text
https://vivaz-care-preview.vercel.app
```

Esse é o link que você pode compartilhar com professores e avaliadores.

Arquivos importantes para o deploy:

- `index.html`
- `styles.css`
- `src/app.js`
- `assets/placeholders/`
- `vercel.json`

## Seções da landing premium

- Hero premium com posicionamento da Vivaz+ como ecossistema de bem-viver.
- Seção de problema/dilema das famílias.
- Seção **A solução Vivaz+** com moradia, comunidade, tecnologia e família informada.
- Seção **Experiência da moradia** com storytelling do residente.
- Galeria **Conheça a unidade piloto Vivaz+**.
- Seção **Como funciona** em 4 passos.
- Seção **IA a serviço do cuidado, não da vigilância**.
- Prévia do dashboard familiar.
- CTA final emocional para simulação ou métricas.

## Funcionalidades preservadas

- Simulador de perfil do residente.
- Recomendação simulada por IA.
- Dashboard familiar com indicadores mockados.
- Formulário de interesse e validação.
- Métricas simuladas do experimento.

## Onde trocar imagens

Os placeholders ficam em `assets/placeholders/`:

- `hero-modular-living.png`
- `modular-private-home.png`
- `wellbeing-community.png`
- `invisible-technology.png`
- `family-dashboard.png`
- `private-suite.png`
- `autonomous-resident.png`
- `discreet-detail.png`

Para substituir por imagens reais, altere os caminhos no objeto `visualAssets` em `src/app.js`. A estrutura foi pensada para aceitar fotos, renders arquitetônicos ou imagens produzidas no Canva.

## Hipóteses que o protótipo ajuda a validar

- Se familiares cuidadores entendem a proposta de moradia assistida modular.
- Se a ideia de monitoramento não invasivo aumenta confiança.
- Se o dashboard familiar é percebido como útil e tranquilizador.
- Se a proposta respeita privacidade e autonomia do residente.
- Se há intenção de conhecer uma unidade piloto.

## Métricas observáveis

- Visitantes.
- Usuários que iniciam e concluem a simulação.
- Leads interessados.
- Taxa visitante → lead.
- Taxa de conclusão do simulador.
- CAC estimado.
- Nota média de confiança.
- Nota média de utilidade do dashboard.
- Feedbacks qualitativos sobre privacidade, preço e confiança.

## Observação

Os dados são simulados para fins de pitch, validação qualitativa e demonstração acadêmica. A landing foi desenhada para comunicar não apenas o sistema, mas a experiência de viver ou ter um familiar vivendo na Vivaz+.
