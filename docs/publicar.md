# Publicar o site

O site é estático (`npm run build` gera a pasta `out/`). Na hospedagem (Cloudflare Pages):

- Comando de build: `npm run build`
- Pasta de saída: `out`

## Variáveis de ambiente (painel da hospedagem)

| Variável | O que é | Exemplo |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Endereço final do site, usado no sitemap, no robots e nos links canônicos | `https://www.limainnovations.com` |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Chave do web3forms.com. Sem ela, o formulário só abre o e-mail do visitante | `xxxxxxxx-xxxx-...` |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | ID da tag do Google Ads. Sem ele, nenhum script do Google é carregado | `AW-123456789` |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | Rótulo da conversão "formulário de orçamento enviado" | `AbCdEfGh123` |
| `NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL` | Rótulo da conversão "toque no telefone" | `XyZ987abc` |

O ID e os rótulos ficam no Google Ads, em **Metas > Conversões**. Crie duas ações de conversão manuais ("Enviar formulário de lead" e "Ligação por clique no site"). Em "Configurar a tag", o trecho `send_to: 'AW-123456789/AbCdEfGh123'` mostra o ID (antes da barra) e o rótulo (depois da barra).

Depois de mudar qualquer variável, publique de novo, porque elas são gravadas no build.

## Depois de publicar

1. Google Search Console: adicionar o domínio e enviar `https://SEU-DOMINIO/sitemap.xml`
2. Google Business Profile: colocar o endereço do site no perfil
