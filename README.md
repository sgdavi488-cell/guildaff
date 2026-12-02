# PREDATORS — Competitive Division

Plataforma estática para gerenciamento de uma guilda competitiva de Free Fire.

## Executar
Abra `index.html` em um servidor estático local ou publique a raiz do repositório no GitHub Pages. Como usa módulos ES, prefira a extensão Live Server no VS Code.

## Acesso demonstrativo
- Usuário: `admin`
- Senha: `guildaff2026`

Edite `assets/js/config.js` para alterar as credenciais demonstrativas. **A autenticação é somente uma barreira de interface:** credenciais e dados no navegador não são seguros e não devem proteger informações sensíveis.

## Recursos
- Dashboard público, membros, filtros, ranking, regras, agenda e recrutamento.
- Painel administrativo para membros, pontuação com justificativa, regras, eventos, candidaturas, comunicados e configurações.
- Persistência em localStorage, importação/exportação JSON e restauração dos dados demonstrativos.
- Sem backend, APIs pagas ou dependências JavaScript externas.

## Estrutura
```
index.html
assets/css/styles.css
assets/js/{app,auth,config,data,storage}.js
```

## Limitações desta versão
O localStorage pertence ao navegador e dispositivo atuais. Os dados não são sincronizados entre visitantes, não são compartilhados com outros administradores e podem ser apagados pelo usuário. A inscrição de recrutamento também fica somente no navegador de quem enviou. Para operação real multiusuário, será necessário backend com autenticação e banco de dados.

## Publicar no GitHub Pages
No repositório, acesse **Settings → Pages**, escolha **Deploy from a branch**, selecione a branch principal e a pasta **/(root)**. Salve e aguarde a publicação.
