# Laços — Documentação de Arquitetura & Implantação em VPS

## 1. Visão Geral da Arquitetura
Laços adota uma arquitetura desacoplada e modular baseada em microsserviços lógicos (API Gateway, Serviço de Autenticação, Serviço de Matchmaking/Reservas, Serviço de Comunicação LiveKit e Serviço Financeiro).

```
[ Cliente Web / PWA / Apps Nativos ]
             │ (HTTPS / WebSocket)
             ▼
     [ API Gateway / Express ]
      ├── /api/v1/auth
      ├── /api/v1/professionals
      ├── /api/v1/bookings
      └── /api/v1/livekit/token
             │
      ┌──────┴──────┐
      ▼             ▼
[ PostgreSQL ]   [ Redis (Cache & Filas) ]
```

## 2. Modelo de Dados (PostgreSQL / Entidades Principais)
- **users**: ID, nome, e-mail, hash de senha, tipo (client, professional, internal, support, admin), verificado, criado em.
- **professionals**: ID, user_id, departamento, biografia, preco_hora, avaliacao, status_verificacao.
- **services**: ID, profissional_id, titulo, descricao, preco.
- **bookings**: ID, cliente_id, profissional_id, data, horario, status (pendente, confirmado, concluido, cancelado), valor_total.
- **transactions**: ID, reserva_id, valor, comissao_plataforma, repasse_profissional, status_gateway.
- **reports**: ID, autor_id, alvo_id, motivo, status.

## 3. Implantação em VPS Linux (Docker / Nginx)
Para implantar em um servidor VPS (Ubuntu Server / Debian):

1. **Provisionar Servidor**: Instalar Docker e Docker Compose.
2. **Clonar Repositório**: `git clone https://github.com/seu-usuario/lacos-marketplace.git`
3. **Configurar `.env`**: Ajustar variáveis de conexão com PostgreSQL, Redis e LiveKit.
4. **Executar Docker Compose**:
   ```bash
   docker-compose up -d --build
   ```
5. **Configurar Nginx com Let's Encrypt**:
   Aponte o domínio para o IP do VPS e configure o proxy reverso para a porta `3000`.
