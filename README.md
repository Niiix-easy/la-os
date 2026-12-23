# Laços — Plataforma Profissional de Companhia Humana e Experiências Sociais

> **"Ninguém precisa estar sozinho."**

Laços é uma plataforma brasileira de serviços profissionais de companhia humana, conversas, amizade, experiências sociais e representação familiar. Projetada com foco rigoroso em segurança, verificação de identidade, conformidade com a LGPD e suporte a pagamentos com split.

---

## 🏛️ Arquitetura do Sistema

- **Frontend**: React 19, TypeScript, Tailwind CSS (com paleta Terracota `#A65B45`, Pêssego `#E8BFA7`, Creme `#F5EFE6`, Verde Sálvia `#435B50`), PWA instalável.
- **Backend**: Node.js com Express e API REST versionada (`/api/v1/...`).
- **Banco de Dados**: PostgreSQL (com migrations e ORM pronto para Drizzle/Prisma).
- **Cache & Filas**: Redis para sessões, cache de catálogo e gerenciamento de filas de atendimento.
- **Comunicações**: LiveKit com geração de tokens assinados exclusivamente no backend.
- **Armazenamento**: S3/MinIO para documentos de verificação de identidade (maiores de 18 anos).

---

## 🚀 Como Executar Localmente

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Configurar variáveis de ambiente**:
   Copie `.env.example` para `.env` e preencha as chaves desejadas.

3. **Iniciar o ambiente de desenvolvimento**:
   ```bash
   npm run dev
   ```
   O servidor unificado subirá na porta `3000` (com API REST e frontend Vite integrados).

---

## 🔒 Segurança e Governança

- **Verificação de Identidade (KYC)** obrigatória para profissionais antes da ativação.
- **Restrição de Maioridade**: Plataforma exclusiva para maiores de 18 anos.
- **Privacidade LGPD**: Proteção estrita de dados pessoais, sem exposição de endereços ou documentos.
- **Moderação Ativa**: Ferramentas de denúncia, bloqueio e auditoria integradas.
