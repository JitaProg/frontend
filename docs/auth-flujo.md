# Flux d'autenticació: frontend i servidor

## Abast i límits

Aquesta guia descriu el comportament visible del client a `Register.jsx`, `Login.jsx` i el gestor de sessió `AuthContext.jsx`/`refreshLock.js`. No és una especificació completa de l'API ni audita la implementació del servidor. Els estats HTTP i els codis que no es mapegen explícitament al client es consideren no auditats; no s'hi dedueix el comportament intern del servidor.

Els exemples següents són esquemàtics: no contenen correus, contrasenyes, tokens ni altres valors reals.

## Arquitectura

- Els formularis de registre i inici de sessió són pàgines React separades.
- El registre envia una petició `POST` al mateix origen. La sessió web la gestiona `AuthContext`, que publica l'estat del mòdul `refreshLock`.
- Les peticions de sessió utilitzen `credentials: 'same-origin'`, `mode: 'same-origin'` i la capçalera `X-Agrobotiga-Auth: web`.
- El token d'accés es manté a memòria. `localStorage` només desa un marcador d'estat/epoch/generació per coordinar pestanyes; l'exclusió mútua s'implementa amb Web Locks. El marcador no és el token d'accés.

## Registre

```mermaid
flowchart TD
  A[Formulari de registre] --> B{Validació local}
  B -- invàlida --> C[Mostra error; no envia]
  B -- vàlida --> D[POST /api/users/register]
  D --> E{Resposta}
  E -- 201 i confirmació vàlida --> F[Navega a /login amb registered]
  F --> G[Mostra confirmació de compte creat]
  E -- 409 --> H[Correcció: compte amb aquest correu ja existeix]
  E -- 422 --> I[Correcció: revisa camps]
  E -- altra resposta o xarxa --> J[Missatge genèric / connexió]
```

1. Nom, cognoms, correu, contrasenya, confirmació i acceptació de condicions són obligatoris al formulari. El telèfon és opcional.
2. Abans d'enviar, el client comprova que la contrasenya té almenys 8 caràcters, que coincideix amb la confirmació i que, si s'ha indicat telèfon, en treure'n els espais tingui exactament 9 dígits.
3. Envia `POST /api/users/register` amb `Content-Type: application/json` i aquest esquema (el camp `telefon` només s'inclou si no és buit):

   ```json
   {
     "nom": "<nom>",
     "cognoms": "<cognoms>",
     "email": "<correu>",
     "password": "<contrasenya>",
     "telefon": "<opcional>"
   }
   ```

4. El client tracta `201` com a registre confirmat només si el cos indica `success: true` i `data._id` té format d'identificador de 24 dígits hexadecimals. Aleshores navega a `/login` amb l'estat de navegació `registered: true`; la pantalla d'inici de sessió mostra l'avís de compte creat.
5. `409` mostra que ja existeix un compte amb aquest correu; `422` demana revisar nom, cognoms, correu, contrasenya i telèfon si s'ha indicat. Altres estats no confirmats mostren un missatge genèric. Un error de xarxa mostra un avís de connexió.
6. Si el component es desmunta, s'aborta l'espera del client. **Això no desfà ni anul·la un registre que el servidor ja hagi rebut.**

## Inici de sessió

```mermaid
flowchart TD
  A[Formulari: correu i contrasenya] --> B[Esborra contrasenya del formulari i envia login]
  B --> C[POST /api/users/session/{generation}/login]
  C --> D{Resposta i codi reconegut}
  D -- 200 amb usuari i accessToken vàlids --> E[Token a memòria; usuari a l'estat]
  E --> F[Navega a /]
  D -- 401 INVALID_CREDENTIALS --> G[Credencials incorrectes]
  D -- 403 ACCOUNT_DISABLED --> H[Compte desactivat]
  D -- 400 VALIDATION_ERROR --> I[Revisa correu i contrasenya]
  D -- altres / resposta ambigua --> J[Estat interromput o no confirmat]
```

1. El formulari valida que correu i contrasenya no siguin buits. En iniciar l'enviament, amaga la contrasenya i la buida del formulari; evita enviaments simultanis.
2. `login` envia un `POST` al patró `/api/users/session/{generation}/login` amb el cos JSON `{"email":"<correu>","password":"<contrasenya>"}`. La generació és un identificador creat pel client, no un valor que s'hagi d'introduir manualment.
3. El transport és del mateix origen i inclou `X-Agrobotiga-Auth: web`. El client considera vàlida la resposta si és satisfactòria i conté `data.user` amb `_id` i `nom` de tipus cadena, així com `data.accessToken` no buit i `data.expiresIn` numèric no negatiu. Amb èxit, manté el token d'accés a memòria i navega a `/`.
4. La implementació de client està preparada per rebre una cookie de refresh de sessió web; els atributs de cookie `HttpOnly` i `SameSite=Strict` no es verifiquen des del codi frontend revisat i aquí no es documenten com a confirmats.
5. Codis públics mapejats pel client:
   - `401 INVALID_CREDENTIALS`: el correu o la contrasenya no són correctes.
   - `403 ACCOUNT_DISABLED`: el compte està desactivat.
   - `400 VALIDATION_ERROR`: revisa el correu i la contrasenya.
   - També es mapegen `403 WEB_AUTH_FORBIDDEN` i `400 AMBIGUOUS_SESSION_COOKIE` a missatges específics.
6. Altres combinacions de codi i estat no tenen un mapping públic complet verificat: el client les tracta com una sessió interrompuda/no confirmada en lloc d'inferir-ne la causa. La taula global d'errors del servidor no s'ha auditat.

## Restauració, refresh i tancament de sessió

```mermaid
flowchart TD
  A[Inici o canvi d'estat entre pestanyes] --> B[Comprova marcador local i Web Lock]
  B --> C[POST session/{generation}/refresh]
  C --> D[Token d'accés a memòria]
  D --> E[GET /api/users/me amb Bearer]
  E --> F[Perfil confirmat: sessió autenticada]
  F -. quan cal .-> C
  G[Acció de tancament] --> H[POST session/{generation}/logout]
  H --> I{Resposta confirmada?}
  I -- sí --> J[Estat local sign-out]
  I -- no / resposta perduda --> K[No confirma el tancament; ofereix recuperació]
```

En carregar o detectar canvis, el client pot intentar restaurar la sessió amb `refresh` i després consultar `/api/users/me` amb el token d'accés. El token renovat es conserva en memòria. Un Web Lock exclusiu serialitza les operacions de sessió entre pestanyes; `localStorage` comunica el marcador no sensible. Si el refresh o el perfil no es poden confirmar, la interfície pot oferir tornar a provar la recuperació. El tancament de sessió només es marca com a confirmat quan la resposta és correcta; si no es confirma, el client presenta un estat de tancament no confirmat/recuperació.

El flux exacte de cookies i totes les respostes possibles de refresh/logout no s'han auditat contra el servidor. El diagrama només resumeix el comportament del client confirmat al gestor de sessió.

## Imprimir o desar com a PDF

Obre `auth-flujo.html` en un navegador i tria **Imprimeix → Desa com a PDF**. El document HTML és autònom, no carrega scripts, fonts ni imatges externes i incorpora estils d'impressió.
