# Guia de Deploy Permanente - Álbum Farmacêutico

Para tornar seu site permanente, siga estes passos simples usando a **Vercel** (que é gratuita para este tipo de projeto):

## 1. Criar conta na Vercel
Acesse [vercel.com](https://vercel.com) e crie uma conta (recomendo usar sua conta do GitHub).

## 2. Criar um Banco de Dados (TiDB Cloud)
Como o site precisa salvar o estoque, você precisa de um banco de dados MySQL gratuito:
1. Acesse [tidbcloud.com](https://tidbcloud.com) e crie um cluster "Serverless" (Gratuito).
2. Obtenha a sua `DATABASE_URL` (algo como `mysql://user:password@host:port/dbname?ssl={"rejectUnauthorized":true}`).

## 3. Realizar o Deploy
1. Instale a Vercel CLI no seu computador ou conecte seu repositório GitHub à Vercel.
2. Nas configurações do projeto na Vercel, adicione a seguinte Variável de Ambiente:
   - `DATABASE_URL`: (Cole a URL que você obteve no passo 2)

## 4. Finalização
Após o deploy, a Vercel te dará um link permanente (ex: `album-farmaceutico.vercel.app`).

---

**Dica:** Se você quiser um domínio próprio (ex: `www.farmaciaubs.com.br`), você pode configurar facilmente dentro do painel da Vercel na aba "Domains".
